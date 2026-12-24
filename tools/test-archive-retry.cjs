'use strict';

// Run against the actual static entry point: node tools/test-archive-retry.cjs
// Requires Playwright and a Chromium browser (CHROMIUM_PATH can override it).
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const server = http.createServer((req, res) => {
  // Match the GitHub Pages project subpath.
  const url = new URL(req.url, 'http://localhost');
  const filename = path.join(root, url.pathname.replace(/^\/zimai\//, '') || 'index.html');
  const contentType = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
  const stream = fs.createReadStream(filename);
  stream.on('error', () => { res.statusCode = 404; res.end(); });
  stream.on('open', () => {
    res.setHeader('Content-Type', contentType[path.extname(filename)] ?? 'application/octet-stream');
    stream.pipe(res);
  });
});

async function main() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/zimai/`;
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
  try {
    async function scenario(name, failedPaths, run) {
      const page = await browser.newPage();
      const blocked = new Set(failedPaths);
      const counts = new Map();
      await page.route('**/*', (route) => {
        const resource = new URL(route.request().url()).pathname.replace(/^\/zimai\//, '');
        counts.set(resource, (counts.get(resource) || 0) + 1);
        return blocked.delete(resource) ? route.abort() : route.continue();
      });
      try {
        await run(page, counts);
        console.log(`PASS ${name}`);
      } finally {
        await page.close();
      }
    }
    const retry = (page) => page.getByRole('button', { name: '重试', exact: true });
    const heading = (page, name) => page.getByRole('heading', { name, exact: true });
    await scenario('catalog search recovers and uses the full index', ['archive/index.js'], async (page, counts) => {
      await page.goto(base + '#/catalog?q=㐁');
      await retry(page).waitFor();
      assert.equal(await page.locator('#catalog-query').inputValue(), '㐁');
      await retry(page).click();
      await page.locator('.catalog-results a').filter({ hasText: '㐁' }).first().waitFor();
      assert.equal(await page.locator('#catalog-query').inputValue(), '㐁');
      assert.equal(counts.get('archive/index.js'), 2);
      assert.equal(await retry(page).count(), 0);
    });
    await scenario('deep link failure is not a missing entry; shard failure also retries',
      ['archive/index.js', 'archive/shards/c005.js'], async (page, counts) => {
        await page.goto(base + '#/entry/u518a');
        await heading(page, '古汉字材料暂时无法载入').waitFor();
        await retry(page).click();
        await heading(page, '字形材料暂时无法载入').waitFor();
        await retry(page).click();
        await heading(page, '冊').waitFor();
        assert.equal(new URL(page.url()).hash, '#/entry/u518a');
        assert.equal(counts.get('archive/shards/c005.js'), 2);
        await page.goto(base + '#/entry/u10ffff');
        await heading(page, '找不到这个字条').waitFor();
      });
    await scenario('unidentified route retries instead of displaying empty data',
      ['archive/index.js'], async (page) => {
        await page.goto(base + '#/unidentified');
        await heading(page, '古汉字材料暂时无法载入').waitFor();
        await retry(page).click();
        await heading(page, '未归字甲骨材料').waitFor();
      });
    await scenario('failed typography resources retry on navigation; index stays cached',
      ['archive/typography/index.js', 'archive/typography/fonts.css'], async (page, counts) => {
        await page.goto(base + '#/catalog?q=㐁');
        await page.locator('.catalog-results a').filter({ hasText: '㐁' }).first().waitFor();
        await page.goto(base + '#/entry/u518a');
        await heading(page, '冊').waitFor();
        assert.equal(counts.get('archive/index.js'), 1);
        assert.equal(counts.get('archive/typography/index.js'), 2);
        assert.equal(counts.get('archive/typography/fonts.css'), 2);
        assert.equal(await page.locator('link[data-archive-fonts]').count(), 1);
        assert.ok(await page.evaluate(() => window.ZimaiArchive.representatives('冊').length));
      });
  } finally {
    await browser.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
