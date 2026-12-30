'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c020.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const id='distinct-appearance',head='異',e=w.ANCIENT_ENTRIES.find(x=>x.id===id),{records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-yi30-sources.json'),'utf8'));
assert.ok(e);assert.equal(e.title,head);assert.equal(e.frames.length,5);assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');assert.deepEqual([...e.meanings[0].searchMatch.terms],['异']);
assert.ok(!e.aliases.includes('异'));assert.ok(!e.relations.some(r=>r.label==='异'));
for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key],a=w.ZimaiArchiveShards.c020[head].find(x=>x[0]===r.witnessId);
 assert.equal(r.character,head);assert.equal(a[1],i);assert.equal(g.image,r.image);assert.equal(g.url,a[6]);assert.equal(r.slot,w.ZimaiWitnessFonts[head][r.witnessId]);assert.equal(r.sha256,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'));
 assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.equal(records[id+'-oracle'].witnessId,'oracle-41_ED68');assert.equal(records[id+'-bronze'].witnessId,'bronze-31_ED94');assert.equal(records[id+'-clerical'].witnessId,'clerical-91_EFAA');assert.equal(e.frames.at(-1).display,'吾欲獨異於人');assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS 異 exact source H27349, 虢叔旅鐘, 說文 & 老子甲132; original 异 distinguished');
