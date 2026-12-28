'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
const courses=[['oldOwl','旧',72],['clearMeal','彻',60],['turnBanner','旋',70],['twistedCord','率',95],['steamingRice','曾',73]];
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 const arch=h=>'u'+h.codePointAt(0).toString(16);
 for(const [id,title,radical] of courses){
   const e=w.ANCIENT_ENTRIES.find(e=>e.id===id);assert.equal(e?.title,title);assert.equal(e.frames.length,5);
   assert.equal(search.query({q:title})[0]?.entry.id,id,title+' curated exact search');
   assert.equal(search.query({q:title,radical:String(radical)})[0]?.entry.id,id,title+' curated radical filter');
   const head=({'旧':'舊','彻':'徹'})[title]||title;const a=catalog.byId.get(arch(head));assert.ok(a,head+' existing archive route');assert.equal(a.curatedId,id,head+' curated association');
   assert.notEqual(a.id,id,head+' archive route remains independent');
 }
 for(const [alias,id] of [['舊','oldOwl'],['徹','clearMeal']]){assert.equal(search.query({q:alias})[0]?.entry.id,id);assert.equal(catalog.byId.get(arch(alias))?.curatedId,id);}
 console.log('PASS',courses.length,'curated exact/radical routes; variant and multi-head 复 routes remain distinct');
})().catch(e=>{console.error(e);process.exitCode=1});
