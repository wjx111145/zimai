'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 for(const h of ['干','乾','幹']){
  const hit=search.query({q:h}); const exact=hit[0]?.entry;
  console.log(h, exact?.id, exact?.title, hit.slice(0,5).map(r=>r.entry.id));
  if(h==='幹')assert.ok(!exact||exact.title===h);else assert.equal(exact?.title,h);
  if(h==='干'){assert.equal(exact.id,'gan-riverbank');assert.equal(catalog.byId.get('u5e72')?.curatedId,'gan-riverbank');}
  else assert.notEqual(exact?.id,'gan-riverbank');
 }
 console.log('PASS 干/乾/幹 exact heads preserved and no false redirects');
})().catch(e=>{console.error(e);process.exitCode=1});
