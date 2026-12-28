'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 const hits=search.query({q:'听'});
 assert.equal(hits[0].entry.id,'u542c','historical exact head remains first');
 assert.ok(hits.some(h=>h.entry.id==='listenVoices'),'modern simplified character also retrieves 聽 curated lesson');
 assert.equal(search.query({q:'聽'})[0].entry.id,'listenVoices');
 assert.equal(catalog.byId.get('u542c')?.curatedId,undefined,'historical route stays independent');
 for(const [id,title,trad] of [['grandchildLine','孙','孫'],['inspectPottery','视','視']])for(const q of [title,trad])assert.equal(search.query({q})[0].entry.id,id);
 console.log('PASS modern 听/聽 search preserves independent historical head and returns new lesson');
})().catch(e=>{console.error(e);process.exitCode=1});
