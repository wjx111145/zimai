'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http');
const {chromium}=require(process.env.ZIMAI_PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..');
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png'};
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!p.startsWith(root+path.sep))return res.writeHead(403).end();fs.stat(p,(err,st)=>{if(err||!st.isFile())return res.writeHead(404).end();res.writeHead(200,{'Content-Type':MIME[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(res);});});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
   const page=await browser.newPage({viewport});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   for(const [query,index] of [['frame=0',0],['frame=1',1],['frame=2',2],['frame=3',3],['frame=4',4],['frame=5',5],['chapter=sunset',0],['chapter=oracle',1],['chapter=san-pan',2],['chapter=seal',3],['chapter=clerical',4],['chapter=caiwei',5],['example=shuowen-dusk',3],['example=heji-29807',1],['example=caiwei-year',5],['example=caiwei-grief',5],['example=san-pan',2]]){
    await page.goto(base+'/#/entry/mo?'+query,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(i=>document.querySelector('#frame-range')?.value===String(i),index,{timeout:5000});
    assert.equal(await page.locator('.frame-tabs [data-frame-index]').count(),6,query+' original chapters unchanged');
    assert.equal(await page.locator('#player-stage canvas.meaning-canvas').count(),1,query+' single native Canvas');
    assert.equal(await page.locator('.frame-tabs [aria-pressed=true]').getAttribute('data-frame-index'),String(index));
   }
   assert.deepEqual(errors,[]);await page.close();console.log('PASS mo 17 legacy chapter/example links at',viewport.width);
  }
 }finally{await browser.close();await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
