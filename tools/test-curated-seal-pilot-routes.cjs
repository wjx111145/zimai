'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[["fish","鱼",["魚"],195],["river","川",[],47],["garment","衣",[],145],["utility-knife","刀",[],18],["slip-book","册",["冊"],13]];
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
 for(const q of ['鱼','魚','川','河川','川上','鱼尾']){
 const expected=['川','河川','川上'].includes(q)?'river':'fish';assert.equal(search.query({q})[0]?.entry.id,expected,q+' retained entry alias');
 }
 for(const q of ['渔','漁'])assert.equal(search.query({q})[0]?.entry.id,'fishing-net',q+' separate exact head');
 for(const id of ['fish','river']){
 const e=w.ANCIENT_ENTRIES.find(e=>e.id===id);
 assert.deepEqual(Array.from(e.legacyFrameIds),['glyph-'+id+'-oracle','glyph-'+id+'-bronze','example-ancient-example']);
 assert.equal(e.frames.findIndex(f=>f.id===e.legacyFrameIds[2]),4);
 assert.equal(e.examples[0].id,'ancient-example');
 }
 console.log('PASS five routes, retained aliases and prior chapter IDs');
})().catch(e=>{console.error(e);process.exitCode=1});
