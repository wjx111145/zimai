'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c024.js','archive/witness-fonts.js','evidence-catalog.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
const id='formal-respect',e=w.ANCIENT_ENTRIES.find(x=>x.id===id);
assert.ok(e,'義 must have a complete authored course');
assert.equal(e.title,'義');assert.equal(e.frames.length,5);
assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-yi01-sources.json'),'utf8'));
for(const [i,[script,wid]] of [['oracle','oracle-43_EFD5'],['bronze','bronze-33_F45D'],['seal','seal-27_7FA9'],['clerical','clerical-94_E054']].entries()){
 const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key],a=w.ZimaiArchiveShards.c024['義'].find(x=>x[0]===wid);
 assert.equal(r.witnessId,wid);assert.equal(a[1],i);assert.equal(g.url,a[6]);assert.equal(g.image,r.image);
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'),r.sha256);
 assert.equal(r.slot,w.ZimaiWitnessFonts['義'][wid]);assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.equal(e.frames.at(-1).display,'絕仁棄義');assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS exact named 義 witnesses and six chapters');
