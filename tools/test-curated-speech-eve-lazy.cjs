'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..');
const ids=['inquire','sageListen','hearSound','learnRods','teachRods','selfName','reportNews','doorQuestion','nodAssent','rulingLord'];
(async()=>{
 for(const id of ids){
  const window={},requests=[];
  const document={currentScript:null,createElement:()=>({remove(){}}),head:{append(script){
    requests.push(script.src);document.currentScript={src:pathToFileURL(path.join(root,script.src)).href};
    vm.runInContext(fs.readFileSync(path.join(root,script.src),'utf8'),ctx,{filename:script.src});script.onload();
  }}};
  const ctx=vm.createContext({window,document,URL});
  vm.runInContext(fs.readFileSync(path.join(root,'meaning-scene-catalog.js'),'utf8'),ctx);
  assert.equal(window.ANCIENT_MEANING_SCENES,undefined,id+' starts with scenes unloaded');
  const cfg=window.AncientMeaningCatalog.get(id); assert.equal(cfg.bundle,'meaning-scenes-body.js',id);
  const scene=await window.AncientMeaningCatalog.load(id);
  assert.equal(scene,window.ANCIENT_MEANING_SCENES[id]);assert.equal(typeof scene.draw,'function');assert.equal(typeof scene.drawSubject,'function');
  assert.deepEqual(requests,['meaning-scene-player.js','meaning-scenes-body.js']);
  await window.AncientMeaningCatalog.load(id);assert.equal(requests.length,2,'reuse actual lazy loader');
 }
 console.log('PASS',ids.length,'isolated cold-start lazy loads, actual scene bundle and caching');
})().catch(err=>{console.error(err);process.exitCode=1});
