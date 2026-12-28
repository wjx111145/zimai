'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[
 ["music-strings","乐",["樂"],4],
 ["offerings-variety","品",[],30],["blessing-offering","福",[],113],["ritual-ghost","鬼",[],194],
 ["distant-gaze","望",[],74],["household-steward","宰",[],40],["pouring-wine","酒",[],164],["spring-rite","祠",[],113],
 ["jade-rites","礼",["禮"],113],["lid-union","会",["會"],9],["household-peace","寧",[],40],["abundant-tone","豐",[],151],
 ["basin-water","盂",[],108],["shang-star","商",[],30]
];
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 for(const [id,title,trad,radical] of rows){
  const e=w.ANCIENT_ENTRIES.find(e=>e.id===id);
  assert.ok(e&&e.frames.length===5,id);
  assert.equal(w.ANCIENT_RADICALS[id]?.[1],radical,id);
  for(const q of [title,...trad]){
   assert.equal(search.query({q})[0]?.entry.id,id,q+' exact curated search priority');
   assert.equal(search.query({q,radical:String(radical)})[0]?.entry.id,id,q+' radical filter');
  }
  const head=trad[0]||title,archiveId='u'+head.codePointAt(0).toString(16);
  const archive=catalog.byId.get(archiveId);
  assert.ok(archive,head+' archive head');
  assert.equal(archive.curatedId,id,head+' preserves historical material association');
  assert.ok(!w.ANCIENT_ENTRIES.some(e=>e.id===archiveId),'archive route remains independent');
 }
 console.log('PASS',rows.length,'new exact curated lookups, radical filters and archive routes');
})().catch(e=>{console.error(e);process.exitCode=1});
