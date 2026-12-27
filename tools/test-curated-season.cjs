'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','meaning-scenes-nature.js','evidence-catalog.js','archive/shards/c009.js','archive/shards/c016.js','archive/shards/c022.js','archive/witness-fonts.js'])load(name);
for(const [id,title,char,chunk,ids] of [["yearcycle", "岁", "歲", "c016", ["oracle-41_E807", "bronze-31_E73B", "seal-27_6B72", "clerical-91_E87A"]], ["youngest", "季", "季", "c009", ["oracle-1039", "bronze-34_E8EE", "seal-27_5B63", "clerical-94_ECDF"]], ["autumn", "秋", "秌", "c022", ["oracle-43_F1FB", "bronze-34_EE9D", "seal-27_79CB", "clerical-92_F09D"]]]) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id); assert.equal(entries.length,1,id);
 const e=entries[0]; assert.equal(e.title,title); assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5); assert.equal(e.examples[0].frame,4);assert.equal(e.examples[0].id,'ancient-example');
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][char].find(r=>r[0]===ids[i]);
 assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);
 assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));if(r[7])assert.equal(g.image,r[7]);else assert.equal(g.witnessId,r[0]);
 if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames[4].visual,'text');

}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS three new curated nature entries with verified witness rows, scenes and examples');
// Exact archive ownership: 秌 is an evidenced historical variant, not a traditional
// ownership merge. 秋 opens its curated course, 秌 retains its own archive route,
// and unrelated 鞦 is never substituted.
const routeContext=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{
  createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src))) routeLoad(tag.src);tag.onload();}}
}});
const routeLoad=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),routeContext,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js'])routeLoad(f);
(async()=>{
  const w=routeContext.window,compiled=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
  const autumn=w.ANCIENT_ENTRIES.find(e=>e.id==='autumn');
  assert.deepEqual(Array.from(autumn.relations,r=>[r.type,r.label]),[['异体','秌']]);
  assert.equal(compiled.byId.get('u79cb').curatedId,'autumn');
  assert.equal(compiled.byId.get('u79cc').curatedId,undefined);
  assert.deepEqual(Array.from(compiled.grouped.get('autumn'),r=>r.id),['u79cb']);
  const search=w.AncientCatalogSearch.create(compiled.searchable,w.ANCIENT_GLYPHS,{...compiled.radicalMap,...w.ANCIENT_RADICALS});
  assert.equal(search.query({q:'秋'})[0]?.entry.id,'autumn');
  const variant=search.query({q:'秌'});
  assert.equal(variant[0]?.entry.id,'u79cc');
  assert.ok(variant.some(h=>h.entry.id==='autumn'&&h.match.note==='异体 · 秌'));
  assert.ok(!search.query({q:'鞦'}).some(h=>['autumn','u79cc','u79cb'].includes(h.entry.id)));
  for(const [period,i] of [['oracle',0],['bronze',1]]){
    const g=w.ANCIENT_GLYPHS['autumn-'+period];
    const exact=window.ZimaiArchiveShards.c022['秋'].find(r=>r[0]===g.witnessId);
    assert.ok(exact&&exact[1]===i,'shared earliest 秋/秌 archive witness');
  }
  console.log('PASS exact 秋 course / 秌 archive routes and shared earliest witness IDs; no 鞦 substitution');
})().catch(error=>{console.error(error);process.exitCode=1});
