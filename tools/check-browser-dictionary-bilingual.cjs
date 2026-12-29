'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),vm=require('node:vm');
const {chromium}=require(process.env.ZIMAI_PLAYWRIGHT_MODULE||'playwright'),root=path.resolve(__dirname,'..');
const w={},ctx=vm.createContext({window:w});const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);
load('archive/dictionary-bilingual/index.js');for(const chunk of new Set(Object.values(w.ZimaiDictionaryBilingualIndex).map(r=>r[1])))load('archive/dictionary-bilingual/'+chunk+'.js');
const headers={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.pdf':'application/pdf'};
const server=http.createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname),f=path.resolve(root,'.'+(p==='/'?'/index.html':p));if(!f.startsWith(root+'/'))return res.writeHead(403).end();fs.stat(f,(e,s)=>{if(e||!s.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':headers[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)})});
(async()=>{const b=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']});await new Promise(r=>server.listen(0,'127.0.0.1',r));let base='http://127.0.0.1:'+server.address().port;try{
 const results=await Promise.all([{width:1366,height:900},{width:390,height:844}].map(async viewport=>{
 const c=await b.newContext({viewport});let page=await c.newPage(),errors=[],failures=[],count=0;
 page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')failures.push(r.url())});
 for(const [head,[heads,chunk]] of Object.entries(w.ZimaiDictionaryBilingualIndex)){
 const id=head.codePointAt(0).toString(16),data=w.ZimaiDictionaryBilingualRows[chunk][head];
 await page.goto(base+'/#/catalog?q='+encodeURIComponent(head),{waitUntil:'domcontentloaded'});
 const link=page.locator('a[href="#/dictionary/'+id+'"]');await link.waitFor({state:'visible',timeout:15000});await link.click();
 await page.locator('#dictionary-heading').waitFor({state:'visible'});assert.equal(await page.locator('#dictionary-heading').textContent(),head);
 const mainList=page.locator('.archive-definitions > .archive-definition-list > li');
 assert.equal(await mainList.count(),data.glosses.length);
 for(const [i,[reading,gloss]] of data.glosses.entries()){
  const li=mainList.nth(i);assert.equal(await li.locator('h3').textContent(),head+' · '+reading);
  assert.equal(await li.locator('p.archive-modern-text').textContent(),gloss);
 }
 await page.getByText('辞典原文（全部音读与字形记录）',{exact:true}).click();
 const sourceList=page.locator('details .archive-definition-list > li');
 assert.equal(await sourceList.count(),data.sourceRows.length);
 for(const [i,line] of data.sourceRows.entries())assert.equal(await sourceList.nth(i).locator('p').textContent(),line);
 assert.equal(await page.locator('canvas.meaning-canvas').count(),0);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth),head+' no horizontal overflow');
 if(process.env.ZIMAI_BILINGUAL_SCREENSHOTS && head==='着')await page.screenshot({path:process.env.ZIMAI_BILINGUAL_SCREENSHOTS+'/bilingual-'+viewport.width+'.png',fullPage:true});
 assert.equal(await page.locator('a[href="archive/dictionary-bilingual/source-extract.txt"]').count(),1);
 assert.equal(await page.locator('a[href="https://creativecommons.org/licenses/by-sa/4.0/"]').count(),1);
 count++;
 }
 await page.goto(base+'/#/catalog?q='+encodeURIComponent('乓')+'&period='+encodeURIComponent('甲骨文'),{waitUntil:'domcontentloaded'});
 await page.locator('.catalog-results').waitFor({state:'attached'});
 assert.equal(await page.locator('a[href="#/dictionary/4e53"]').count(),0);
 assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);await c.close();return {viewport:viewport.width,count};
 }));console.log('PASS actual dictionary search and source pages',JSON.stringify(results));
 }finally{await b.close();server.close();}})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
