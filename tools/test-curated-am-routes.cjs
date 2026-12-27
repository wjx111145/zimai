'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[["east", "东", ["東"], 75], ["south", "南", [], 24], ["north", "北", [], 21], ["receive", "受", [], 29], ["sideBySide", "比", [], 81], ["tiptoe", "企", [], 9], ["fishing-net", "渔", ["漁"], 85], ["discard", "弃", ["棄"], 55], ["fodder", "刍", ["芻"], 140], ["pear-tree", "杜", [], 75], ["wolfberry", "杞", [], 75], ["fine-silk", "糸", [], 120], ["silk", "丝", ["絲"], 120], ["strength", "力", [], 19], ["divination", "贞", ["貞"], 154], ["show", "示", [], 113], ["summer", "夏", [], 35], ["shade", "阴", ["陰"], 170], ["sunny", "阳", ["陽"], 170], ["household", "家", [], 40], ["beast", "兽", ["獸"], 94], ["livestock", "畜", [], 102], ["drive-horse", "驱", ["驅"], 187], ["single-bird", "隻", [], 172], ["command", "令", [], 9], ["protect", "保", [], 9], ["reverse", "反", [], 29], ["jujube", "枣", ["棗"], 75], ["parasol-tree", "桐", [], 75], ["arrow", "矢", [], 111], ["ancient-ge", "戈", [], 62], ["spoon", "匕", [], 21], ["axe", "斧", [], 69], ["minister", "臣", [], 131], ["take", "取", [], 29], ["prostrate", "伏", [], 9], ["sacrifice", "祭", [], 113], ["separate", "解", [], 148], ["beauty", "美", [], 123], ["present-offering", "献", ["獻"], 94]];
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
