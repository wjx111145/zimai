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
 for(const q of ['害']) assert.equal(search.query({q})[0]?.entry.id,'covered-vessel-hai');
 assert.notEqual(search.query({q:'割'})[0]?.entry.id,'covered-vessel-hai');
 assert.equal(compiled.byId.get('u5bb3').curatedId,'covered-vessel-hai');
 assert.notEqual(compiled.byId.get('u5272')?.curatedId,'covered-vessel-hai');
 console.log('PASS 害 and distinct 割 exact curated routes');
})().catch(e=>{console.error(e);process.exitCode=1;});
