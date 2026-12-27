'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[["crossLegs", "交", [], 8], ["flank", "夹", ["夾"], 37], ["sprint", "奔", [], 37], ["three", "三", [], 1], ["outside", "外", [], 36], ["wild", "野", [], 166], ["dream", "梦", ["夢"], 36], ["piglet", "豚", [], 152], ["pursue", "逐", [], 162], ["teeth", "齿", ["齒"], 211], ["blood", "血", [], 143], ["silkworm-shu", "蜀", [], 142], ["burning-woods", "焚", [], 86], ["cai-carve", "蔡", [], 140], ["clan", "氏", [], 83], ["reply", "对", ["對"], 41], ["round-rim", "员", ["員"], 30], ["offering", "将", ["將"], 41], ["toll", "政", [], 66], ["extend", "延", [], 54], ["peril", "危", [], 26], ["allTogether", "皆", [], 106], ["crowned", "皇", [], 106], ["high", "高", [], 189], ["eaves", "宇", [], 40], ["land", "陆", ["陸"], 170], ["descend", "降", [], 170], ["distant", "远", ["遠"], 162], ["song-house", "宋", [], 40], ["rope-making", "索", [], 120], ["transformFigure", "化", [], 21], ["nurture", "育", [], 130], ["catchUp", "及", [], 29], ["fowl", "禽", [], 114], ["sacrifice-animal", "牲", [], 93], ["wing", "翼", [], 124], ["leopard", "豹", [], 153], ["classic", "典", [], 12], ["drum", "鼓", [], 207], ["boundary", "封", [], 41], ["yearcycle", "岁", ["歲"], 77], ["youngest", "季", [], 39], ["autumn", "秋", [], 115], ["observe-tree", "相", [], 109], ["mugwort", "蒿", [], 140], ["escape-rabbit", "逸", [], 162], ["observe", "观", ["觀"], 147], ["supportLift", "承", [], 64], ["blowAir", "吹", [], 30], ["crossroads", "行", [], 144], ["one", "一", [], 1], ["eight", "八", [], 12], ["ten", "十", [], 24], ["nine", "九", [], 5], ["sack-one-mouth", "橐", [], 75], ["gui-vessel", "簋", [], 118], ["gathering-birds", "集", [], 172]];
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
