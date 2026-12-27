'use strict';
// Each detail page loads only the bundle declared for its opening, unlike
// whole-collection raster tests. Verify dependency isolation in fresh VM globals.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),catalog={};
vm.runInNewContext(fs.readFileSync(path.join(root,'meaning-scene-catalog.js'),'utf8'),{window:catalog});
const bundles=new Map(),seen=new Set();let morphs=0;
for(const [id,record] of catalog.AncientMeaningCatalog.entries()){
 assert.ok(!seen.has(id),id+' unique declaration');seen.add(id);
 if(!bundles.has(record.bundle)){
   const window={};vm.runInNewContext(fs.readFileSync(path.join(root,record.bundle),'utf8'),{window},{filename:record.bundle});
   bundles.set(record.bundle,window.ANCIENT_MEANING_SCENES);
 }
 const scene=bundles.get(record.bundle)?.[id];
 assert.equal(typeof scene?.draw,'function',id+' must exist in its declared lazy bundle '+record.bundle);
 if(record.glyph){assert.equal(typeof scene.drawSubject,'function',id+' morph subject');morphs++;}
}
console.log('PASS',seen.size,'isolated lazy-openings and',morphs,'actual morph subjects in',bundles.size,'bundles');
