'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm');
const {chromium}=require(process.env.ZIMAI_PLAYWRIGHT_MODULE||'playwright'),root=path.resolve(__dirname,'..');
const w={},ctx=vm.createContext({window:w});const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
load('archive/dictionary-classical/index.js');for(const chunk of new Set(Object.values(w.ZimaiDictionaryClassicalIndex).map(r=>r[1])))load('archive/dictionary-classical/'+chunk+'.js');
const headers={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname),f=path.resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+'/'))return res.writeHead(403).end();fs.stat(f,(e,s)=>{if(e||!s.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':headers[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)})});
(async()=>{const b=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});await new Promise(r=>server.listen(0,'127.0.0.1',r));let base='http://127.0.0.1:'+server.address().port;try{
 const results=await Promise.all([{width:1366,height:900},{width:390,height:844}].map(async viewport=>{
 const c=await b.newContext({viewport});let page=await c.newPage(),errors=[],failures=[],count=0;
 page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')failures.push(r.url())});
 for(const [head,[heads,chunk]] of Object.entries(w.ZimaiDictionaryClassicalIndex)){
 const id=head.codePointAt(0).toString(16),data=w.ZimaiDictionaryClassicalRows[chunk][head];
 await page.goto(base+'/#/catalog?q='+encodeURIComponent(head),{waitUntil:'domcontentloaded'});
 const link=page.locator('a[href="#/dictionary/'+id+'"]');await link.waitFor({state:'visible',timeout:15000});
 if(head==='卤'){
  assert.equal(await page.locator('.catalog-results a.entry-card').first().getAttribute('href'),'#/entry/u5364');
  await page.locator('a[href="#/entry/u5364"]').first().click();
  const related=page.locator('a[href="#/dictionary/5364"]');await related.waitFor({state:'visible'});await related.click();
 }else await link.click();
 await page.locator('#dictionary-heading').waitFor({state:'visible'});assert.equal(await page.locator('#dictionary-heading').textContent(),head);
 const mainList=page.locator('.archive-definitions > .archive-definition-list:not(.dictionary-classical-sources) > li');
 assert.equal(await mainList.count(),data.glosses.length);
 for(const [i,[reading,kind,gloss]] of data.glosses.entries()){
  const li=mainList.nth(i);assert.equal(await li.locator('h3').textContent(),head+' · '+reading+' · '+kind);
  assert.equal(await li.locator('p.archive-modern-text').textContent(),gloss);
 }
 const sourceList=page.locator('.dictionary-classical-sources > li');
 assert.equal(await sourceList.count(),data.sources.length);
 for(const [i,[label,url,quote,kind]] of data.sources.entries()){
  const li=sourceList.nth(i);assert.equal(await li.locator('a').getAttribute('href'),url);
  assert.equal(await li.locator('a').textContent(),label);
  if(quote)assert.equal(await li.locator('p.archive-modern-text').textContent(),quote);
 }
 assert.equal(await page.locator('canvas.meaning-canvas').count(),0);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth),head+' no horizontal overflow');
 assert.equal(await page.locator('a[href="archive/dictionary-classical/SOURCES.md"]').count(),1);
 count++;
 }
 await page.goto(base+'/#/catalog?q='+encodeURIComponent('斌')+'&period='+encodeURIComponent('甲骨文'),{waitUntil:'domcontentloaded'});
 await page.locator('.catalog-results').waitFor({state:'attached'});
 assert.equal(await page.locator('a[href="#/dictionary/658c"]').count(),0);
 await page.goto(base+'/#/catalog?q='+encodeURIComponent('卤')+'&period='+encodeURIComponent('甲骨文'),{waitUntil:'domcontentloaded'});await page.locator('.catalog-results').waitFor({state:'attached'});assert.equal(await page.locator('a[href="#/dictionary/5364"]').count(),0);
 assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);await c.close();return {viewport:viewport.width,count};
 }));console.log('PASS actual dictionary search and source pages',JSON.stringify(results));
 }finally{await b.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
