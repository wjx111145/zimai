'use strict';

// Run the actual GitHub Pages-style entry point in Chromium. The first gloss
// resource is interrupted once, and fixture glosses are served only in this test.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const filename = path.join(root, new URL(req.url, 'http://localhost').pathname.replace(/^\/zimai\//u, '') || 'index.html');
  const stream = fs.createReadStream(filename);
  stream.on('error', () => { res.statusCode = 404; res.end(); });
  stream.on('open', () => {
    res.setHeader('Content-Type', types[path.extname(filename)] ?? 'application/octet-stream');
    stream.pipe(res);
  });
});

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/zimai/`;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage();
    const manifest = 'archive/historical-glosses/index.js';
    const shard = 'archive/historical-glosses/c000.js';
    const source = { kind: 'shuowen', text: '稠髮也。', label: '《说文解字》', section: '卷九 · 彡部', url: 'https://www.shuowen.org/view/5685' };
    const gloss = '测试专用白话，不属于正式资料。';
    const payloads = {
      [manifest]: 'window.ZimaiHistoricalGlossIndex = {chunks:["c000"]};',
      [shard]: 'window.ZimaiHistoricalGlossShards ??= Object.create(null); window.ZimaiHistoricalGlossShards.c000 = ' + JSON.stringify({ '㐱': [{ text: gloss, source }] }) + ';'
    };
    const counts = new Map();
    await page.route('**/archive/historical-glosses/*.js', route => {
      const file = new URL(route.request().url()).pathname.replace(/^\/zimai\//u, '');
      counts.set(file, (counts.get(file) ?? 0) + 1);
      if (file === manifest && counts.get(file) === 1) return route.abort();
      assert.ok(file in payloads, 'unlisted shard requested');
      return route.fulfill({ contentType: 'text/javascript', body: payloads[file] });
    });
    const heading = text => page.getByRole('heading', { name: text, exact: true });
    await page.goto(base + '#/entry/u3431');
    await heading('㐱').waitFor();
    await page.getByText('古义白话释读暂时无法载入', { exact: false }).waitFor();
    assert.equal(await page.getByText('白话释义待补', { exact: true }).count(), 0);
    assert.equal(await page.getByText(source.text, { exact: true }).count(), 1);

    await page.goto(base + '#/entry/u343a');
    await heading('㐺').waitFor();
    await page.getByText('白话释义待补', { exact: true }).waitFor();
    await page.goto(base + '#/entry/u3431');
    await heading('古义白话释读').waitFor();
    const section = page.locator('.archive-historical-gloss');
    assert.equal(await section.getByText(gloss, { exact: true }).count(), 1);
    assert.equal(await section.getByRole('link', { name: '据《说文解字》' }).getAttribute('href'), source.url);
    assert.equal(await page.getByText(source.text, { exact: true }).count(), 1);
    assert.equal(await page.getByText('白话释义待补', { exact: true }).count(), 0);
    assert.equal(await heading('现代释义').count(), 0);
    assert.equal(counts.get(manifest), 2);
    assert.equal(counts.get(shard), 1);

    await page.goto(base + '#/entry/u3401');
    await heading('㐁').waitFor();
    await heading('现代释义').waitFor();
    assert.equal(await heading('古义白话释读').count(), 0);
    assert.equal(counts.get(shard), 1);
    console.log('PASS Chromium deep links: failure, pending, retry, source credit, ancient and modern separation with cached shards');
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
