'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 for(const [id,title,radical] of [['stop','止',77],['again','又',29],['spring','泉',85],['earth','土',32],['stone','石',112],['bamboo','竹',118],['wheat','麥',199],['tongue','舌',135],['cloud','云',7],['evening','夕',36],['snow','雪',173],['coming','來',9],['picking','采',165],['holding','秉',115]]){
  const archiveId='u'+title.codePointAt(0).toString(16);
  assert.equal(catalog.byId.get(archiveId).curatedId,id);
  assert.ok(!w.ANCIENT_ENTRIES.some(e=>e.id===archiveId),'archive ID must remain reserved for historical materials');
  assert.equal(w.ANCIENT_RADICALS[id]?.[1],radical);
  assert.equal(search.query({q:title,radical:String(radical)})[0]?.entry.id,id);
  assert.ok(catalog.grouped.get(id)?.some(e=>e.id===archiveId));
 }
 assert.equal(search.query({q:'来'})[0]?.entry.id,'coming');
 console.log('PASS curated named routes preserve independent archive routes and radical filters');
})().catch(e=>{console.error(e);process.exitCode=1});
