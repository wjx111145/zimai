'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm=require('node:vm');
const root=path.resolve(__dirname,'..'), context=vm.createContext({window:{addEventListener(){}}, URLSearchParams, document:{querySelector:()=>({addEventListener(){}}),getElementById:()=>({addEventListener(){}}),createElement:()=>({}), head:{append(tag){if(tag.src && fs.existsSync(path.join(root,tag.src))) load(tag.src); tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','catalog-search.js','archive-catalog.js','archive/index.js'])load(f);
const w=context.window;
if(fs.existsSync(path.join(root,'archive/common-search-aliases.js')))load('archive/common-search-aliases.js');
(async()=>{
 const published=[...(w.ZimaiCommonSearchAliases??[])];
 const reviewedSelf = '风办劝双厉电仪尔头动权过压迁乔伤壮刘戏欢寿报两时旷乱应庐穷补际环势图侠庙郑浅实参挟荣点尝虾蚁响毡选独峦弯娄窃袄逊娇热晒罢称笔恋斋递涛剧难职萝逻矫躯衅盖断惧祷弹随隐琼趋惩蛮属屡摊楼碍辞粮数滨滩誉稳箩篓';
 const bySimplified = new Map(published);
 for (const h of reviewedSelf) assert.ok(bySimplified.has(h), 'reviewed self-listed standardized counterpart: '+h);
 for (const h of '仅扑优庄灯块声芦还园体佣犹怀构怜适胆蚕烛腊霉') assert.ok(!bySimplified.has(h), 'distinct ancient or unresolved self-listed head: '+h);

 // Simulate stale aliases that collide with existing exact and curated entries.
 if(w.ZimaiCommonSearchAliases)w.ZimaiCommonSearchAliases=[...published,['门','億'],['车','億'],['干','億']];
 const compiled=await w.ZimaiArchive.load(w.ANCIENT_ENTRIES);
 const radicals={...compiled.radicalMap,...w.ANCIENT_RADICALS};
 const search=w.AncientCatalogSearch.create(compiled.searchable,w.ANCIENT_GLYPHS,radicals);
 for(const [q,id] of [['来','coming'],['麦','wheat'],['龟','turtle'],['龙','dragon'],['凤','phoenix'],['鸡','chicken'],['见','seeing'],['鸣','chirping'],['献','present-offering'],['对','reply'],['岁','yearcycle'],['远','distant'],['梦','dream'],['宾','welcome-guest'],['宝','stored-treasure'],['乐','music-strings'],['亚','cross-chamber'],['孙','grandchildLine'],['视','inspectPottery'],['礼','jade-rites'],['会','lid-union'],['劳','sewByLamplight'],['归','brideArrival'],['渊','deep-pool']]) assert.equal(search.query({q})[0]?.entry.id,id);
 for (const [q,t,id] of [["单","單","single-clan"],["区","區","canonical-hidden-vessels"],["长","長","variant-longhair"],["帅","帥","lead-by-hand"],["执","執","variant-officialholding"],["页","頁","sealextra-pagehead"],["阶","階","stone-stairs"],["责","責","variant-levy"],["丧","喪","variant-mourning"],["画","畫","variant-drawpattern"],["罗","羅","open-birdnet"],["艰","艱","variant-difficulty"],["绅","紳","variant-girdle"],["昼","晝","variant-daylight"],["聋","聾","exact-hearing"],["联","聯","variant-ear-cord"],["边","邊","river-edge-walk"],["义","義","formal-respect"]]) { assert.equal(bySimplified.has(q),false);assert.equal(search.query({q})[0]?.entry.id,id);assert.equal(search.query({q:t})[0]?.entry.id,id); }
 assert.equal(search.query({q:'并'})[0]?.entry.id,'u5e76','exact historical 并 remains first');
 assert.ok(search.query({q:'并'}).some(h=>h.entry.id==='two-standing'&&h.match.note?.includes('现代简化字')),'modern 并 can reach distinct 並 course');
 const before=w.AncientCatalogSearch.create(compiled.searchable.map(e=>({...e,lookupAliases:[]})),w.ANCIENT_GLYPHS,radicals);
 let previous=0, modern=0, ancient=0;
 const hits=search.query({q:'亿'});
 assert.equal(hits[0]?.entry.title,'億','simplified-only query reaches its actual traditional archive record');
 assert.equal(hits[0].entry.id,'u5104');
 assert.match(hits[0].match.note,/亿.*億/);
 assert.equal(hits[0].match.archiveId,undefined,'do not substitute another route');
 assert.equal(search.query({q:'億'})[0].entry.id,'u5104');
 assert.equal(search.query({q:'億'})[0].match.note,undefined);
 for(const [q,id] of [['门','gate'],['车','cart'],['干','gan-riverbank']])assert.equal(search.query({q})[0].entry.id,id);
 assert.equal(compiled.byId.get('u5e72').curatedId,'gan-riverbank','new exact 干 lesson keeps its original archive route');
 assert.notEqual(search.query({q:'乾'})[0]?.entry.id,'gan-riverbank');
 assert.notEqual(search.query({q:'幹'})[0]?.entry.id,'gan-riverbank');
 assert.equal(search.query({q:'发'}).some(h=>h.match.note?.startsWith('规范字')),false);
 assert.equal(search.query({q:'亿亿'}).some(h=>h.entry.id==='u5104'),false);
 assert.equal(search.query({q:'亿！'}).some(h=>h.match.note?.startsWith('规范字')),false);
 assert.equal(search.query({q:'亿',radical:'1'}).some(h=>h.entry.id==='u5104'),false);
 assert.equal(compiled.byId.get('u5104').lookupAliases.length,1);
 assert.equal(search.query({q:'亿',radical:String(radicals.u5104[1])})[0].entry.id,'u5104');
 vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8').replace(/\nrenderRoute\(\);\s*$/,'\n'),context);
 context.testHit=hits[0];
 const card=vm.runInContext('entryCard(testHit.entry,testHit.match,true)',context);
 assert.match(card,/href="#\/entry\/u5104"/);
 assert.match(card,/规范字 · 亿 → 億/);
 const rows=published;
 assert.ok(rows.length>500);
 const directHeads=new Set(w.ZimaiArchiveIndex.rows.map(r=>r[0])), keySet=new Set(), targetSet=new Set();
 for(const [q,t] of rows){
   assert.ok(!keySet.has(q)&&!targetSet.has(t)&&!directHeads.has(q)&&directHeads.has(t));
   keySet.add(q);targetSet.add(t);
   const result=search.query({q})[0];
   if(before.query({q})[0]?.entry.title===t)previous++;
   assert.equal(result.entry.title,t,q);
   assert.equal(result.entry.id,'u'+t.codePointAt(0).toString(16));
   assert.match(result.match.note,/规范字/);
   assert.equal(compiled.byId.get(result.entry.id).title,t);
   const d=await w.ZimaiArchive.definitions(result.entry);
   if(d.modern.some(r=>r.text?.trim()))modern++;
   else { assert.equal(d.historicalGlossStatus,'present',q); ancient++; }
 }
 // A future exact archive head or curated alias must outrank and disable the automatic correspondence.
 // Render real card markup to verify its hyperlink and visible matched form.
 assert.equal(previous,0,'all generated aliases add a new first-ranked actual target');
 console.log('PASS',modern,'modern and',ancient,'independent historical explanations; total',rows.length,'new first-ranked search targets, zero prior first-ranked target matches; actual archive route card; exact/curated/ambiguous exclusions');
})().catch(error=>{console.error(error);process.exitCode=1});
