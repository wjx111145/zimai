'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
const courses=[['brokenVessel','败',66],['smoothHair','顺',181],['hostGuest','御',60],['terraceTemple','就',43],['dispatchLetter','遣',162]];
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 const arch=h=>'u'+h.codePointAt(0).toString(16);
 for(const [id,title,radical] of courses){
   const e=w.ANCIENT_ENTRIES.find(e=>e.id===id);assert.equal(e?.title,title);assert.equal(e.frames.length,5);
   assert.equal(search.query({q:title})[0]?.entry.id,id,title+' curated exact search');
   assert.equal(search.query({q:title,radical:String(radical)})[0]?.entry.id,id,title+' curated radical filter');
   const head=({'败':'敗','顺':'順'})[title]||title;const a=catalog.byId.get(arch(head));assert.ok(a,head+' existing archive route');assert.equal(a.curatedId,id,head+' curated association');
   assert.notEqual(a.id,id,head+' archive route remains independent');
 }
 for(const [alias,id] of [['敗','brokenVessel'],['順','smoothHair']]){assert.equal(search.query({q:alias})[0]?.entry.id,id);assert.equal(catalog.byId.get(arch(alias))?.curatedId,id);}
 console.log('PASS',courses.length,'curated exact/radical routes; variant and multi-head 复 routes remain distinct');
})().catch(e=>{console.error(e);process.exitCode=1});
