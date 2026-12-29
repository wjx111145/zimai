'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[['branch-chou-date','丑','丑',1],['branch-hai-date','亥','亥',8],['branch-xu-date','戌','戌',62],['stem-wu-date','戊','戊',62]];
(async()=>{const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
for(const [n,title,trad,radical] of rows){const id=n,e=w.ANCIENT_ENTRIES.find(e=>e.id===id);assert.ok(e&&e.frames.length===5,id);assert.equal(w.ANCIENT_RADICALS[id]?.[1],radical,id);
for(const q of new Set([title,trad])){assert.equal(search.query({q})[0]?.entry.id,id,q);assert.equal(search.query({q,radical:String(radical)})[0]?.entry.id,id,q+' radical');}
const archive=catalog.byId.get('u'+trad.codePointAt(0).toString(16));assert.ok(archive);assert.equal(archive.curatedId,id);}
assert.notEqual(search.query({q:'醜'})[0]?.entry.id,'branch-chou-date','醜 remains distinct');console.log('PASS four calendar entries reach their exact curated and archive routes; preserve 醜');})().catch(e=>{console.error(e);process.exitCode=1});
