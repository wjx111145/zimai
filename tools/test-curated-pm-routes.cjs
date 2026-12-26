'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),ctx=vm.createContext({window:{addEventListener(){}},URLSearchParams,document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}),head:{append(tag){if(tag.src&&fs.existsSync(path.join(root,tag.src)))load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js','archive/common-search-aliases.js'])load(f);
const w=ctx.window;
(async()=>{
 const catalog=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const search=w.AncientCatalogSearch.create(catalog.searchable,w.ANCIENT_GLYPHS,{...catalog.radicalMap,...w.ANCIENT_RADICALS});
 for(const [id,title,radical] of [['stop','止',77],['again','又',29],['spring','泉',85],['earth','土',32],['stone','石',112],['bamboo','竹',118],['wheat','麥',199],['tongue','舌',135],['cloud','云',7],['evening','夕',36],['snow','雪',173],['coming','來',9],['picking','采',165],['holding','秉',115],["vermilion","朱",75],["bundle","束",75],["cypress","柏",75],["millet","黍",202],["dawn","旦",72],["stars","星",72],["heaven","天",37],["stream","河",85],["islet","州",47],["lasting","永",85],["work","工",48],["food-vessel","豆",151],["wine-vessel","爵",87],["cloth","巾",50],["jade","玉",96],["broom","帚",50],["brow","眉",109],["body","身",158],["step","步",77],["woman","女",38],["child","子",39],["mother","母",80],["father","父",88],["friend","友",29],["rest","休",9],["brightness","明",72],["timebranch","辰",161],["not-yet","未",75],["chu","楚",75],["qin","秦",115],["rabbit","兔",10],["tiger","虎",141],["pig","豕",152],["bug","虫",142],["dragon","龍",212],["phoenix","鳳",196],["chicken","雞",172],["it","它",40],["elderBrother","兄",10],["youngerBrother","弟",57],["old","老",125],["seeing","見",147],["speech","言",149],["winter","冬",15],["single-door","戶",63],["dipper","斗",68],["wine-jar","酉",164],["clay-jar","缶",121],["split-wood","析",75],["ruo","若",140],["sparrow","雀",172],["chirping","鳴",196]]){
  const archiveId='u'+title.codePointAt(0).toString(16);
  assert.equal(catalog.byId.get(archiveId).curatedId,id);
  assert.ok(!w.ANCIENT_ENTRIES.some(e=>e.id===archiveId),'archive ID must remain reserved for historical materials');
  assert.equal(w.ANCIENT_RADICALS[id]?.[1],radical);
  assert.equal(search.query({q:title,radical:String(radical)})[0]?.entry.id,id);
  assert.ok(catalog.grouped.get(id)?.some(e=>e.id===archiveId));
 }
 assert.equal(search.query({q:'来'})[0]?.entry.id,'coming');
 for(const [q,id] of [["朱","vermilion"],["束","bundle"],["柏","cypress"],["黍","millet"],["旦","dawn"],["星","stars"],["天","heaven"],["河","stream"],["州","islet"],["永","lasting"],["工","work"],["豆","food-vessel"],["爵","wine-vessel"],["巾","cloth"],["玉","jade"],["帚","broom"],["眉","brow"],["身","body"],["步","step"],["女","woman"],["子","child"],["母","mother"],["父","father"],["友","friend"],["休","rest"],["明","brightness"],["辰","timebranch"],["未","not-yet"],["楚","chu"],["秦","qin"],["兔","rabbit"],["虎","tiger"],["豕","pig"],["虫","bug"],["龙","dragon"],["凤","phoenix"],["鸡","chicken"],["它","it"],["兄","elderBrother"],["弟","youngerBrother"],["老","old"],["见","seeing"],["言","speech"],["冬","winter"],["户","single-door"],["斗","dipper"],["酉","wine-jar"],["缶","clay-jar"],["析","split-wood"],["若","ruo"],["雀","sparrow"],["鸣","chirping"]]) assert.equal(search.query({q})[0]?.entry.id,id,q);
 console.log('PASS curated named routes preserve independent archive routes and radical filters');
})().catch(e=>{console.error(e);process.exitCode=1});
