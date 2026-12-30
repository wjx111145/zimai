'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 for(const [id,simple,trad,radical] of [['household-peace','宁','寧',40],['abundant-tone','丰','豐',151]]){
  const archiveId='u'+simple.codePointAt(0).toString(16),tradArchiveId='u'+trad.codePointAt(0).toString(16);
  const e=w.ANCIENT_ENTRIES.find(e=>e.id===id);
  assert.ok(e&&e.title===trad);
  assert.equal(w.ANCIENT_RADICALS[id]?.[1],radical);
  assert.ok(e.meanings[0].searchMatch.terms.includes(simple));
  const simplified=search.query({q:simple});
  assert.equal(simplified[0]?.entry.id,simple==='丰'?'boundary-plant':archiveId,simple+' separate exact ancient head preserved by curated course if available');
  if(simple==='丰')assert.equal(catalog.byId.get(archiveId)?.curatedId,'boundary-plant');
  const hit=simplified.find(r=>r.entry.id===id);
  assert.ok(hit,simple+' modern cross-reference discoverable');
  assert.ok(JSON.stringify(hit).includes(trad),simple+' cross-reference distinct');
  assert.equal(search.query({q:trad})[0]?.entry.id,id,trad+' curated exact head');
  assert.equal(catalog.byId.get(tradArchiveId)?.curatedId,id);
  assert.ok(!catalog.byId.get(archiveId)?.curatedId||catalog.byId.get(archiveId)?.curatedId!==id);
 }
 console.log('PASS 宁/寧、丰/豐 separate exact archive heads and explicit discoverable curated cross-references');
})().catch(e=>{console.error(e);process.exitCode=1});
