'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
for(const [q,id,radical] of [['薦','ritual-recommend',140],['陶','dig-earth-caves',170]]){
 assert.equal(w.ANCIENT_RADICALS[id][1],radical);
 assert.equal(search.query({q})[0]?.entry.id,id);
 assert.equal(search.query({q,radical:String(radical)})[0]?.entry.id,id);
 assert.equal(catalog.byId.get('u'+q.codePointAt(0).toString(16)).curatedId,id);
}
const h=search.query({q:'荐'});assert.equal(h[0].entry.id,'u8350');assert.ok(h.some(x=>x.entry.id==='ritual-recommend'));
assert.equal(catalog.byId.get('u8350').title,'荐');assert.notEqual(catalog.byId.get('u8350').curatedId,'ritual-recommend');
console.log('PASS exact 薦 and 陶 routes, both radical filters, modern 荐 also leads to 薦 while independent ancient 荐 remains exact-first');
})().catch(e=>{console.error(e);process.exitCode=1});
