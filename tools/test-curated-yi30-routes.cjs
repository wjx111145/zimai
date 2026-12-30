'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm=require('node:vm');
const root=path.resolve(__dirname,'..'), context=vm.createContext({window:{addEventListener(){}}, URLSearchParams, document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}), head:{append(tag){if(tag.src && fs.existsSync(path.join(root,tag.src))) load(tag.src); tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js'])load(f);
const w=context.window;load('archive/common-search-aliases.js');
(async()=>{
 const compiled=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(compiled.searchable,w.ANCIENT_GLYPHS,{...compiled.radicalMap,...w.ANCIENT_RADICALS});
 const x=search.query({q:'异'}); assert.equal(x[0]?.entry.id,'u5f02');assert.ok(x.some(r=>r.entry.id==='distinct-appearance'));
 assert.equal(search.query({q:'異'})[0]?.entry.id,'distinct-appearance');
 assert.equal(compiled.byId.get('u7570').curatedId,'distinct-appearance');
 assert.ok(compiled.byId.has('u5f02'));assert.equal(compiled.byId.get('u5f02').curatedId,undefined);
 console.log('PASS precise old 异 archive first, new 異 complete lesson separately discoverable from 异 and first on 異');
})().catch(e=>{console.error(e);process.exitCode=1;});
