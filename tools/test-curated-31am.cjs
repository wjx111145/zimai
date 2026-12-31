'use strict';
const assert=require('node:assert/strict'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c010.js','archive/shards/c035.js','archive/shards/c033.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const cases=[
 ['silk-unroll','帛','c010',['oracle-42_F45A','bronze-32_F6DB','seal-27_5E1B','clerical-92_F53B'],'犧牲玉帛'],
 ['hollow-tripod','鬲','c035',['oracle-41_EDC7','bronze-31_EE11','seal-27_9B32','clerical-91_F034'],'其尊鬲'],
];
for(const [id,head,shard,ids,example] of cases){
 const e=w.ANCIENT_ENTRIES.find(x=>x.id===id);
 assert.ok(e,id+' missing');assert.equal(e.title,head);assert.equal(e.frames.length,5);
 const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-31am-sources.json'),'utf8'));
 assert.equal(w.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+script,g=w.ANCIENT_GLYPHS[key],r=records[key],a=w.ZimaiArchiveShards[shard][head].find(x=>x[0]===ids[i]);
  assert.equal(r.character,head);assert.equal(r.witnessId,ids[i]);assert.equal(a[1],i);assert.equal(g.image,r.image);assert.equal(g.url,a[6]);assert.equal(r.slot,w.ZimaiWitnessFonts[head][ids[i]]);assert.equal(r.sha256,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'));assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames.at(-1).display,example);assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
}
console.log('PASS exact archival witnesses, and two complete distinct source-linked lessons.');
