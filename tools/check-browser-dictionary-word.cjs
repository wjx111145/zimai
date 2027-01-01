'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm');
const {chromium}=require(process.env.ZIMAI_PLAYWRIGHT_MODULE||'playwright'),root=path.resolve(__dirname,'..');
const w={},ctx=vm.createContext({window:w});const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
load('archive/dictionary-word/index.js');for(const chunk of new Set(Object.values(w.ZimaiDictionaryWordIndex).map(r=>r[1])))load('archive/dictionary-word/'+chunk+'.js');
const headers={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json'};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname),f=path.resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+'/'))return res.writeHead(403).end();fs.stat(f,(e,s)=>{if(e||!s.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':headers[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)})});
(async()=>{const b=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
try{const cases=await Promise.all([{width:1366,height:900},{width:390,height:844}].map(async viewport=>{
 const c=await b.newContext({viewport});const p=await c.newPage(),errors=[],failures=[];let heads=0,words=0;
 p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')failures.push(r.url())});
 for(const [h,[names,chunk]] of Object.entries(w.ZimaiDictionaryWordIndex)){
  const id=h.codePointAt(0).toString(16),data=w.ZimaiDictionaryWordRows[chunk][h],href='#/dictionary/'+id;
  await p.goto(base+'/#/catalog?q='+encodeURIComponent(h),{waitUntil:'domcontentloaded'});
  const card=p.locator('a[href="'+href+'"]');await card.waitFor({state:'visible',timeout:15000});assert.ok((await card.textContent()).includes('见词义'));
  await card.click();await p.locator('#dictionary-heading').waitFor({state:'visible'});assert.equal(await p.locator('#dictionary-heading').textContent(),h);
  const list=p.locator('.word-reference-list > li');assert.equal(await list.count(),data.words.length);
  for(const [i,row] of data.words.entries()){const li=list.nth(i);assert.equal(await li.locator('h3').textContent(),row.word+' · '+row.reading);assert.equal(await li.locator('p.archive-modern-text').textContent(),row.gloss);assert.equal(await li.locator('a').first().getAttribute('href'),row.url)}
  if(data.regional){const rr=p.locator('.word-regional-list > li');assert.equal(await rr.count(),data.regional.length);assert.ok((await rr.textContent()).includes('粤语 · be1'));assert.equal(await rr.locator('a').first().getAttribute('href'),data.regional[0].sources[0].url)}
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),h+' no horizontal overflow');
  assert.equal(await p.locator('canvas.meaning-canvas').count(),0);heads++;
 }
 for(const [word,h] of Object.entries(w.ZimaiDictionaryWordQueries)){
  await p.goto(base+'/#/catalog?q='+encodeURIComponent(word),{waitUntil:'domcontentloaded'});const card=p.locator('a[href="#/dictionary/'+h.codePointAt(0).toString(16)+'"]');
  await card.waitFor({state:'visible',timeout:15000});await card.click();await p.locator('#dictionary-heading').waitFor({state:'visible'});assert.equal(await p.locator('#dictionary-heading').textContent(),h);words++;
 }
 await p.goto(base+'/#/catalog?q=茉&period=甲骨文',{waitUntil:'domcontentloaded'});await p.locator('.catalog-results').waitFor({state:'attached'});assert.equal(await p.locator('a[href="#/dictionary/8309"]').count(),0);
 await p.goto(base+'/#/catalog?q=徊',{waitUntil:'domcontentloaded'});await p.locator('a[href="#/dictionary/5f8a"]').waitFor({state:'visible'});assert.ok((await p.locator('a[href="#/dictionary/5f8a"]').textContent()).includes('古今字义'));
 assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);await c.close();return {viewport:viewport.width,heads,words};
}));console.log('PASS browser word references:',JSON.stringify(cases))}finally{await b.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
