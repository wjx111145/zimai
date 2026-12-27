'use strict';
// Exercise the production lazy catalog's actual load() with local script bytes.
// This asserts script dependency and registration, not real browser playback.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},loaded=[];
let context;
const document={createElement(){return {remove(){}}},head:{append(script){try{loaded.push(script.src);document.currentScript={src:new URL(script.src,"https://example.test/").href};vm.runInContext(fs.readFileSync(path.join(root,script.src),'utf8'),context,{filename:script.src});queueMicrotask(()=>script.onload())}catch(err){queueMicrotask(()=>script.onerror(err))}}}};
context=vm.createContext({window,document,URL});
vm.runInContext(fs.readFileSync(path.join(root,'meaning-scene-catalog.js'),'utf8'),context);
(async()=>{
 assert.equal(window.ANCIENT_MEANING_SCENES,undefined);
 for(const id of ['palmDown','cutDivide','farmMan','leftHand','leaveCave','sweepingWoman','filialSupport','digStake','youngChild','followWalk','playTogether','rememberFather']){
  const scene=await window.AncientMeaningCatalog.load(id);
  assert.equal(typeof scene.draw,'function',id);
  assert.equal(typeof scene.drawSubject,'function',id);
  assert.equal(scene,window.ANCIENT_MEANING_SCENES[id]);
 }
 assert.deepEqual(loaded,['meaning-scene-player.js','meaning-scenes-body.js']);
 assert.ok(window.AncientMeaningPlayer);
 console.log('PASS actual lazy catalog loads player and body bundle exactly once; 12 registrations resolve');
})().catch(error=>{console.error(error);process.exit(1)});
