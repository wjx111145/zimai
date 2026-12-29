'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[['dun-vessel','敦','敦',66],['difficulty','艰','艱',138],['display-goods','肆','肆',129]];
(async()=>{const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
for(const [n,title,trad,radical] of rows){const id='variant-'+n,e=w.ANCIENT_ENTRIES.find(e=>e.id===id);assert.ok(e&&e.frames.length===5,id);assert.equal(w.ANCIENT_RADICALS[id]?.[1],radical,id);
for(const q of new Set([title,trad])){assert.equal(search.query({q})[0]?.entry.id,id,q);assert.equal(search.query({q,radical:String(radical)})[0]?.entry.id,id,q+' radical');}
const archive=catalog.byId.get('u'+trad.codePointAt(0).toString(16));assert.ok(archive);assert.equal(archive.curatedId,id);}
console.log('PASS three new real first-ranked search and archive links');})().catch(e=>{console.error(e);process.exitCode=1});
