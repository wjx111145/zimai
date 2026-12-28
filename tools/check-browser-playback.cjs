const {chromium}=require(process.env.ZIMAI_PLAYWRIGHT_MODULE||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
const root=path.resolve(__dirname,'..');
const contentTypes={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json'};
const server=http.createServer((req,res)=>{
 let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname)}catch{res.writeHead(400).end();return;}
 const local=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!local.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 fs.stat(local,(error,stat)=>{if(error||!stat.isFile()){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':contentTypes[path.extname(local)]||'application/octet-stream'});fs.createReadStream(local).pipe(res)});
});
await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
const base=process.env.ZIMAI_TEST_URL||'http://127.0.0.1:'+server.address().port;
const ids=process.argv.slice(2); if(!ids.length) ids.push('winter','heaven','water','receive','crossLegs','gathering-birds');
const out=[];
for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
 const ctx=await browser.newContext({viewport,deviceScaleFactor:1,reducedMotion:'no-preference'});
 for (let offset=0;offset<ids.length;offset+=6) await Promise.all(ids.slice(offset,offset+6).map(async id=>{
  const page=await ctx.newPage(),errors=[],failed=[],samples=[]; page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>failed.push(r.url()+': '+r.failure()?.errorText));
  await page.goto(base+'/#/entry/'+id,{waitUntil:'domcontentloaded'});
  const player=page.locator('#entry-player');await player.waitFor({timeout:30000});await player.scrollIntoViewIfNeeded();
  const canvas=page.locator('canvas.meaning-canvas');await canvas.waitFor({state:'attached'});
  const phaseFn=()=>{const p=document.querySelector('canvas.meaning-canvas'),r=document.querySelector('#frame-range');return {phase:p?.dataset.phase||null,frame:Number(r?.value),pos:document.querySelector('.frame-position')?.textContent,phaseLabel:[...document.querySelectorAll('#player-copy .frame-phase')].filter(e=>e.getBoundingClientRect().width>0&&e.closest('[aria-hidden="true"]')===null).map(e=>e.textContent),active:[...document.querySelectorAll('#entry-player [data-frame-index]')].filter(e=>e.getAttribute('aria-pressed')==='true'||e.getAttribute('aria-selected')==='true'||e.classList.contains('active')).map(e=>e.textContent.trim())}};
  const start=Date.now(),seen=new Set();let data=null;
  for(let i=0;i<220;i++){data=await page.evaluate(phaseFn);if(data.phase&&!seen.has(data.phase)){seen.add(data.phase);samples.push({ms:Date.now()-start,...data});if(process.env.CAPTURE_QA==='1')await page.screenshot({path:'/tmp/eve-browser-'+id+'-'+viewport.width+'-'+data.phase+'.png'});}
   if(data.frame>=1){samples.push({ms:Date.now()-start,...data});break;}await page.waitForTimeout(70);}
  assert.deepEqual([...seen],['scene','transform','glyph'],JSON.stringify({id,viewport,samples,errors}));
  assert.ok(data.frame>=1,JSON.stringify({id,viewport,samples,errors}));
  await page.waitForTimeout(600);
  const currentMedia=await page.evaluate(()=>{const layer=document.querySelector('#player-stage .motion-layer.is-current'),imgs=[...layer?.querySelectorAll('img.glyph-picture')||[]];return {images:imgs.map(i=>({src:i.getAttribute('src'),decoded:i.complete&&i.naturalWidth>0&&i.getBoundingClientRect().width>0})),active:[...document.querySelectorAll('.frame-tabs [aria-pressed=true]')].map(e=>Number(e.dataset.frameIndex))};});
  assert.deepEqual(currentMedia.active,[1],JSON.stringify({id,viewport,currentMedia}));
  assert.ok(currentMedia.images.length&&currentMedia.images.every(i=>i.decoded&&i.src),JSON.stringify({id,viewport,currentMedia}));
  const source=await page.evaluate(()=>[...document.querySelectorAll('#player-stage .stage-caption a')].find(a=>!a.closest('[aria-hidden="true"]'))?.getAttribute('href'));
  assert.ok(source&&/^https?:/.test(source),JSON.stringify({id,viewport,source,data}));
  assert.equal(errors.length,0,JSON.stringify({id,viewport,errors}));
  const failures=failed.filter(s=>!s.includes('ERR_ABORTED'));assert.deepEqual(failures,[],JSON.stringify({id,viewport,failures}));
  out.push({id,viewport,samples,source,currentMedia,errors,failed:failures});
  console.log('PASS',id,viewport.width,JSON.stringify(samples));
  if(process.env.CAPTURE_QA==='1')await page.screenshot({path:'/tmp/eve-browser-'+id+'-'+viewport.width+'-witness.png'});
  await page.close();
 }));await ctx.close();
}
await browser.close();await new Promise(resolve=>server.close(resolve));fs.writeFileSync(process.env.ZIMAI_BROWSER_QA_OUTPUT||'/tmp/eve-browser-qa.json',JSON.stringify(out,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
