'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm');
const {chromium}=require(process.env.ZIMAI_PLAYWRIGHT_MODULE||'playwright'),root=path.resolve(__dirname,'..');
const w={},ctx=vm.createContext({window:w});const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
load('archive/dictionary-learner/index.js');for(const chunk of new Set(Object.values(w.ZimaiDictionaryLearnerIndex).map(r=>r[1])))load('archive/dictionary-learner/'+chunk+'.js');
const headers={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname),f=path.resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+'/'))return res.writeHead(403).end();fs.stat(f,(e,s)=>{if(e||!s.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':headers[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)})});
(async()=>{const b=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});await new Promise(r=>server.listen(0,'127.0.0.1',r));let base='http://127.0.0.1:'+server.address().port;try{
 const results=await Promise.all([{width:1366,height:900},{width:390,height:844}].map(async viewport=>{
 const c=await b.newContext({viewport});let page=await c.newPage(),errors=[],failures=[],count=0;
 page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')failures.push(r.url())});
 for(const [head,[heads,chunk]] of Object.entries(w.ZimaiDictionaryLearnerIndex)){
 const id=head.codePointAt(0).toString(16),rows=w.ZimaiDictionaryLearnerRows[chunk][head];
 await page.goto(base+'/#/catalog?q='+encodeURIComponent(head),{waitUntil:'domcontentloaded'});
 const link=page.locator('a[href="#/dictionary/'+id+'"]');await link.waitFor({state:'visible',timeout:15000});await link.click();
 await page.locator('#dictionary-heading').waitFor({state:'visible'});assert.equal(await page.locator('#dictionary-heading').textContent(),head);
 assert.equal(await page.locator('.archive-definition-list>li').count(),rows.length);
 for(const [i,r] of rows.entries()){
  const li=page.locator('.archive-definition-list>li').nth(i);assert.ok((await li.locator('h3').textContent()).includes(r[0]));
  assert.equal(await li.locator('p.archive-modern-text').textContent(),r[13].replace(/_x000D_/g,''));
  assert.ok((await li.textContent()).includes(r[1]));assert.equal(await li.locator('details dd').count(),15);
 }
 assert.equal(await page.locator('canvas.meaning-canvas').count(),0);
 assert.equal(await page.locator('a[href="archive/dictionary-learner/MOE-usage.pdf"]').count(),1);
 count++;
 }
 assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);await c.close();return {viewport:viewport.width,count};
 }));console.log('PASS actual dictionary search and source pages',JSON.stringify(results));
 }finally{await b.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
