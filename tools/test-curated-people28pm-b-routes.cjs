'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 for(const [simple,trad,id,arch] of [['后','後','paceBehind','u540e'],['丽','麗','pairedAntlers','u4e3d']]){
  const hits=search.query({q:simple});assert.equal(hits[0].entry.id,arch);assert.ok(hits.some(h=>h.entry.id===id));
  assert.equal(search.query({q:trad})[0].entry.id,id);
 }
 for(const [id,words] of [['orderedSlips',['仑','侖']],['luxuryDisplay',['夸']],['earthenHeight',['尧','堯']],['relayCarriage',['传','傳']]])for(const word of words)assert.equal(search.query({q:word})[0].entry.id,id);
 console.log('PASS PM people group precise curated and historical routes');
})().catch(e=>{console.error(e);process.exitCode=1});
