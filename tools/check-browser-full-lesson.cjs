'use strict';
// Full ordinary autoplay acceptance in real Chromium. No seeking or artificial clock.
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), http = require('node:http'), vm = require('node:vm');
const { chromium } = require(process.env.ZIMAI_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const w = {}, c = vm.createContext({window:w});
for (const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js']) {
  vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),c,{filename:name});
}
const ids = process.argv.slice(2);
if (!ids.length) ids.push('granary-storage');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json'};
const server=http.createServer((req,res)=>{
  let pathname; try { pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname); } catch { res.writeHead(400).end();return; }
  const local=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if (!local.startsWith(root+path.sep)) {res.writeHead(403).end();return;}
  fs.stat(local,(error,stat)=>{if(error||!stat.isFile()){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':types[path.extname(local)]||'application/octet-stream'});fs.createReadStream(local).pipe(res);});
});
const output=[];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.ZIMAI_CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 try {
  for(const viewport of [{width:1366,height:900},{width:390,height:844}]){
   const context=await browser.newContext({viewport,deviceScaleFactor:1,reducedMotion:'no-preference'});
   try {
    for(const id of ids){
     const entry=w.ANCIENT_ENTRIES.find(e=>e.id===id);
     assert.ok(entry&&w.AncientMeaningCatalog.get(id),id+' authored scene');
     const frames=entry.frames;
     const openingInFrames=frames[0]?.visual==='meaning-scene';
     const lastIndex=frames.length-Number(openingInFrames);
     const selected=frames.filter(f=>f.glyph).map(f=>w.ANCIENT_GLYPHS[f.glyph]?.period);
     assert.deepEqual([...new Set(selected)],['甲骨文','金文','小篆','隶书'],id+' actual four-stage sequence');
     assert.ok(frames.at(-1)?.citations?.length,id+' final cited example');
     const page=await context.newPage(), errors=[], failures=[], samples=[];
     page.on('pageerror', e=>errors.push(String(e)));
     page.on('requestfailed', r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')failures.push(r.url()+': '+r.failure()?.errorText);});
     await page.goto(base+'/#/entry/'+id,{waitUntil:'domcontentloaded'});
     await page.locator('#entry-player').scrollIntoViewIfNeeded({timeout:30000});
     const start=Date.now(), seen=new Set();
     const state=()=>{const el=document.querySelector('#player-stage .motion-layer.is-current');const r=document.querySelector('#frame-range');return {index:Number(r?.value),phase:document.querySelector('canvas.meaning-canvas')?.dataset.phase||null,links:[...el?.querySelectorAll('a[href]')||[]].map(a=>a.getAttribute('href')),images:[...el?.querySelectorAll('img.glyph-picture')||[]].map(i=>({asset:i.dataset.stageImage,src:i.getAttribute('src'),ready:i.complete&&i.naturalWidth>0&&i.getBoundingClientRect().width>0})),excerpts:[...el?.querySelectorAll('[data-excerpt]')||[]].map(a=>a.dataset.excerpt),active:[...document.querySelectorAll('.frame-tabs [aria-pressed=true]')].map(x=>Number(x.dataset.frameIndex)),title:document.querySelector('#player-copy .motion-layer.is-current h2')?.textContent};};
     let previous=-1;
     for(let i=0;i<900;i++){
      let s=await page.evaluate(state);
      if(s.index===0&&s.phase)seen.add(s.phase);
      if(s.index!==previous){
       assert.equal(s.index,previous+1,JSON.stringify({id,viewport,previous,s}));
       assert.deepEqual(s.active,[s.index],id+' active chapter');
       if(s.index>0){
        const frame=frames[s.index-1+Number(openingInFrames)];
        const wanted=[frame.compareWith,frame.glyph].filter(Boolean).map(k=>w.ANCIENT_GLYPHS[k]);
        if(wanted.length){
         await page.waitForFunction(expect=>{const current=document.querySelector('#player-stage .motion-layer.is-current');const imgs=[...current?.querySelectorAll('img.glyph-picture')||[]];return Number(document.querySelector('#frame-range')?.value)===expect.index&&imgs.length===expect.count&&imgs.every(i=>i.complete&&i.naturalWidth>0&&i.getBoundingClientRect().width>0);},{index:s.index,count:wanted.length},{timeout:3500});
         s=await page.evaluate(state);
         for(const g of wanted){
          assert.ok(s.images.some(img=>img.asset===g.image&&img.src===g.image&&img.ready),id+' visible exact source image '+g.image);
          assert.ok(s.links.includes(g.url),id+' exact source URL '+g.url);
         }
        }else if(frame.citations){
         for(const cit of frame.citations){const ref=entry.sources.find(r=>r.id===cit.sourceId);assert.ok(ref?.url&&s.links.includes(ref.url),id+' exact example citation');}
         const expected=String(frame.display||entry.title).split('\n');assert.deepEqual(s.excerpts,expected,id+' displayed example');
        }
       }
       samples.push({ms:Date.now()-start,...s});previous=s.index;
       if(s.index===lastIndex)break;
      }
      await page.waitForTimeout(90);
     }
     assert.equal(previous,lastIndex,id+' automatically reaches final chapter');
     assert.deepEqual([...seen],['scene','transform','glyph'],id+' complete opening');
     assert.deepEqual(errors,[],id+' page exceptions');assert.deepEqual(failures,[],id+' failed requests');
     output.push({id,viewport,samples,errors,failures}); console.log('PASS full autoplay',id,viewport.width,samples.map(s=>s.index+':'+s.title).join(' → '));
     await page.close();
    }
   } finally {await context.close();}
  }
 } finally {await browser.close();await new Promise(resolve=>server.close(resolve));}
 fs.writeFileSync(process.env.ZIMAI_FULL_QA_OUTPUT||'/tmp/zimai-full-qa.json',JSON.stringify(output,null,2));
})().catch(e=>{console.error(e);process.exitCode=1;server.close();});
