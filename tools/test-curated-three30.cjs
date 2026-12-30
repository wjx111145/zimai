'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c021.js','archive/shards/c007.js','archive/shards/c031.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-three30-sources.json'),'utf8'));
for(const [id,ch,head,chunk] of [['shield-display','盾','盾','c021'],['single-clan','单','單','c007'],['court-govern','辟','辟','c031']]){
 const e=w.ANCIENT_ENTRIES.find(x=>x.id===id);assert.ok(e);assert.equal(e.title,ch);assert.equal(e.frames.length,5);assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 if(ch!==head)assert.ok(e.relations.some(r=>r.type==='繁体'&&r.label===head));
 for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key],a=w.ZimaiArchiveShards[chunk][head].find(x=>x[0]===r.witnessId);
  assert.equal(r.character,head);assert.equal(a[1],i);assert.equal(g.image,r.image);assert.equal(g.url,a[6]);assert.equal(r.slot,w.ZimaiWitnessFonts[head][r.witnessId]);assert.equal(r.sha256,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'));
  assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
}
assert.equal(records['shield-display-oracle'].witnessId,'oracle-42_EFAA');assert.equal(records['single-clan-oracle'].witnessId,'oracle-41_E70F');assert.equal(records['court-govern-oracle'].witnessId,'oracle-43_E131');
console.log('PASS 12 exact pinned glyph sources, three independent four-stage courses and traditional head mapping');
