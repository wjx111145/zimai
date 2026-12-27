'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window,rows=[["granary-storage", "仓", ["倉"], 9], ["vessel-honoring", "尊", [], 41], ["ritual-setting", "奠", [], 37], ["palmDown", "爪", [], 87], ["cutDivide", "分", [], 18], ["farmMan", "男", [], 102], ["inquire", "讯", ["訊"], 149], ["sageListen", "聖", [], 128], ["hearSound", "闻", ["聞"], 128], ["ford-river", "涉", [], 85], ["ancestral-hall", "宗", [], 40], ["dwelling-room", "室", [], 40], ["settled-kneel", "安", [], 40], ["initial-cloth", "初", [], 18], ["overflow", "益", [], 108], ["close-vessel", "合", [], 30], ["filled-ladle", "升", [], 24], ["ritual-prayer", "祝", [], 113], ["ascend-offer", "登", [], 105], ["welcome-guest", "宾", ["賓"], 154], ["burial", "葬", [], 140], ["leftHand", "左", [], 48], ["leaveCave", "出", [], 17], ["sweepingWoman", "妇", ["婦"], 38], ["lightning-stroke", "申", [], 102], ["cracking-shell", "卜", [], 25], ["body-pattern", "文", [], 67], ["straight-gaze", "直", [], 109], ["learnRods", "学", ["學"], 39], ["teachRods", "教", [], 66], ["selfName", "名", [], 30], ["reportNews", "告", [], 30], ["wind-center", "中", [], 2], ["walled-settlement", "邑", [], 163], ["double-flame", "炎", [], 86], ["new-residence", "宅", [], 40], ["waist-braid", "带", ["帶"], 50], ["stored-treasure", "宝", ["寶"], 40], ["raise-pillar", "建", [], 54], ["filialSupport", "孝", [], 39], ["digStake", "叔", [], 29], ["youngChild", "幼", [], 52], ["annual-rite", "祀", [], 113], ["ancestor-table", "祖", [], 113], ["marriage", "娶", [], 38], ["count-hundred", "百", [], 106], ["few-grains", "少", [], 42], ["many-meat", "多", [], 36], ["six-sheep", "六", [], 12], ["market-stalls", "市", [], 50], ["handled-bucket", "用", [], 101], ["sealing-press", "印", [], 26], ["doorQuestion", "问", ["問"], 30], ["nodAssent", "允", [], 10], ["rulingLord", "君", [], 30], ["ritual-pyre", "帝", [], 50], ["border-state", "邦", [], 163], ["clan-banner", "族", [], 70], ["followWalk", "从", ["從"], 9], ["playTogether", "好", [], 38], ["rememberFather", "考", [], 125], ["field-frontier", "疆", [], 32], ["lamplit-silk", "幽", [], 52], ["jade-immersion", "沈", [], 85], ["indigo-hue", "青", [], 174]];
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
 console.log('PASS',rows.length,'evening exact curated lookups, radical filters and archive routes');
})().catch(e=>{console.error(e);process.exitCode=1});
