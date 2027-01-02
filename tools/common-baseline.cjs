'use strict';
const fs=require('fs'), path=require('path'), vm=require('vm'), assert=require('assert/strict'), crypto=require('crypto');
if (!process.argv[2]) throw Error('usage: node tools/common-baseline.cjs SOURCE_DIRECTORY');
const sources=process.argv[2];
const read=n=>fs.readFileSync(path.join(sources,n+'.txt'),'utf8');
const parse=t=>[...t.matchAll(/^(\d{4})[\t ]+(\p{Script=Han})[^\r\n]*$/gmu)].filter(x=>+x[1]<=3500);
const a=parse(read('a')), b=parse(read('b')).slice(0,3500);
assert.equal(a.length,3500);assert.deepEqual(a.map(x=>x.slice(1,3)),b.map(x=>x.slice(1,3)));
const level=a.map(x=>x[2]);assert.equal(new Set(level).size,3500);
const mapping=new Map();const retained=new Set();let last='';
for(const line of read('mapping').split(/\r?\n/)){
 const [num,char,trad,variant]=line.split('\t');if(/^\d{4}$/.test(num)) last=char;
 if(!last||(!/^\d{4}$/.test(num)&&num!=='〃'))continue;
 if(trad?.includes('～'))retained.add(last);
 const r=mapping.get(last)||new Set();for(const t of (trad||'').matchAll(/\p{Script=Han}/gu))r.add(t[0]);mapping.set(last,r);
}
const context=vm.createContext({window:{}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(__dirname,'..',f),'utf8'),context,{filename:f});
for(const f of ['archive/index.js','archive/definitions.js','archive/supplemental-definitions.js','archive/reviewed-supplemental-definitions.js','archive/historical-glosses/index.js','entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','catalog-search.js','radicals.js'])load(f);
const w=context.window; const heads=new Map(w.ZimaiArchiveIndex.rows.map(x=>[x[0],x]));
for(const f of fs.readdirSync(path.join(__dirname,'../archive/modern-definitions')).filter(x=>/^c\d+\.js$/.test(x)))load('archive/modern-definitions/'+f);
for(const f of w.ZimaiHistoricalGlossIndex.chunks)load('archive/historical-glosses/'+f+'.js');
const modern=new Set(Object.entries(w.ZimaiModernDefinitions).filter(([h,rows])=>rows.some(r=>r.text?.trim())).map(([h])=>h));
const gloss=new Set(Object.values(w.ZimaiHistoricalGlossShards).flatMap(s=>Object.entries(s).filter(([h,rows])=>rows.some(r=>r.text?.trim())).map(([h])=>h)));
const curated=w.ANCIENT_ENTRIES.filter(e=>e.kind!=='material');
const searchable=new Map();for(const e of curated){for(const h of [e.title,...e.relations.filter(r=>r.type==='繁体').map(r=>r.label),...e.aliases.filter(h=>/^\p{Script=Han}$/u.test(h))]){if(!searchable.has(h))searchable.set(h,new Set());searchable.get(h).add(e);}}
const candidate=h=>(w.ZimaiArchiveDefinitions[h]||[]).some(r=>!r.section.includes('重文'))||(w.ZimaiReviewedSupplementalDefinitions[h]||w.ZimaiArchiveSupplementalDefinitions[h]||[]).some(r=>!r[2].startsWith('字书互见'));
const raw=level.map(h=>{
 const alt=[...(mapping.get(h)||[])];const direct=searchable.get(h)||new Set();
 const safeAlt=alt.length===1&&!retained.has(h)?alt.filter(t=>heads.has(t)||searchable.has(t)):[];
 const lookup=[h,...safeAlt];
 const ecs=lookup.flatMap(c=>[...(searchable.get(c)||[])]);
 // Direct title or explicit 繁体 relation, or standard one-to-one counterpart. Do not count generic alias.
 const matched=ecs.filter(e=>lookup.includes(e.title)||e.relations.some(r=>r.type==='繁体'&&lookup.includes(r.label))|| (direct.has(e)&&alt.includes(e.title)));
 const curatedMeaning=matched.some(e=>e.shortGloss?.trim()&&e.meanings?.some(m=>m.gloss?.trim()));
 const relationHeads=matched.flatMap(e=>[e.title,...e.relations.filter(r=>r.type==='繁体').map(r=>r.label)]).filter(t=>lookup.includes(t));
 const mapped=[...new Set([...lookup,...relationHeads])];
 const exact=heads.has(h), modernExact=modern.has(h), glossExact=gloss.has(h);
 const modernMapped=mapped.some(t=>modern.has(t)), glossMapped=mapped.some(t=>gloss.has(t));
 const directEntries=[...new Set(matched.filter(e=>direct.has(e)))];
 const directLinkedHeads=[...new Set([h,...directEntries.flatMap(e=>[e.title,...e.relations.filter(r=>r.type==='繁体').map(r=>r.label)])])].filter(t=>mapped.includes(t));
 const directModern=directLinkedHeads.some(t=>modern.has(t)),directGloss=directLinkedHeads.some(t=>gloss.has(t)),directExplanation=directEntries.some(e=>e.shortGloss?.trim()&&e.meanings?.some(m=>m.gloss?.trim()));
 return {h,exact,modernExact,glossExact,alt,mapped,modernMapped,glossMapped,directModern,directGloss,directExplanation,directLinkedHeads,retainsMeaning:retained.has(h),directCurated:matched.filter(e=>direct.has(e)).map(e=>e.id),curatedMeaning,curatedIds:[...new Set(matched.map(e=>e.id))],
 candidates:mapped.filter(t=>heads.has(t)&&!modern.has(t)&&!gloss.has(t)&&candidate(t)),ambiguous:alt.length>1||retained.has(h)&&alt.length>0};
});
const n=f=>raw.filter(f).length;
const missing=raw.filter(r=>!r.modernMapped&&!r.glossMapped&&!r.curatedMeaning);
const scenes=curated.filter(e=>w.AncientMeaningCatalog.get(e.id)).map(e=>({id:e.id,title:e.title,frames:e.frames.length,periods:e.periods,sourceCount:e.sources.length,example:!!e.examples?.length,marks:e.frames.some(f=>f.shapeMarks),hasSource:!!w.AncientMeaningCatalog.get(e.id).sourceId}));
const approvedTemplates=new Set(['water','mouth','field','gate','cart','forest','sun','moon','tree','grain','person','ox','horse','sheep','mountain','rain','eye','ear','heart','boat','bird','cauldron','shell','bow','large','spring','earth','stone','foot','stop','again','dog','deer','elephant','turtle','bamboo','wheat','jin','tongue','cloud','evening','snow','coming','picking','holding','vermilion','bundle','cypress','millet','dawn','stars','heaven','stream','islet','lasting','work','food-vessel','wine-vessel','cloth','jade','broom','brow','body','step','woman','child','mother','father','friend','rest','brightness','timebranch','not-yet','chu','qin','rabbit','tiger','pig','bug','dragon','phoenix','chicken','it','elderBrother','youngerBrother','old','seeing','speech','winter','single-door','dipper','wine-jar','clay-jar','split-wood','ruo','sparrow','chirping','east','south','north','receive','sideBySide','tiptoe','fishing-net','discard','fodder','pear-tree','wolfberry','fine-silk','silk','strength','divination','show','summer','shade','sunny','household','beast','livestock','drive-horse','single-bird','command','protect','reverse','jujube','parasol-tree','arrow','ancient-ge','spoon','axe','minister','take','prostrate','sacrifice','separate','beauty','present-offering','crossLegs','flank','sprint','three','outside','wild','dream','piglet','pursue','teeth','blood','silkworm-shu','burning-woods','cai-carve','clan','reply','round-rim','offering','toll','extend','peril','allTogether','crowned','high','eaves','land','descend','distant','song-house','rope-making','transformFigure','nurture','catchUp','fowl','sacrifice-animal','wing','leopard','classic','drum','boundary','yearcycle','youngest','autumn','observe-tree','mugwort','escape-rabbit','observe','supportLift','blowAir','crossroads','one','eight','ten','nine','sack-one-mouth','gui-vessel','gathering-birds','granary-storage','vessel-honoring','ritual-setting','palmDown','cutDivide','farmMan','inquire','sageListen','hearSound','ford-river','ancestral-hall','dwelling-room','settled-kneel','initial-cloth','overflow','close-vessel','filled-ladle','ritual-prayer','ascend-offer','welcome-guest','burial','leftHand','leaveCave','sweepingWoman','lightning-stroke','cracking-shell','body-pattern','straight-gaze','learnRods','teachRods','selfName','reportNews','wind-center','walled-settlement','double-flame','new-residence','waist-braid','stored-treasure','raise-pillar','filialSupport','digStake','youngChild','annual-rite','ancestor-table','marriage','count-hundred','few-grains','many-meat','six-sheep','market-stalls','handled-bucket','sealing-press','doorQuestion','nodAssent','rulingLord','ritual-pyre','border-state','clan-banner','followWalk','playTogether','rememberFather','field-frontier','lamplit-silk','jade-immersion','indigo-hue','leadFirst','roomEcho','grandchildLine','guardHouse','tenDayCycle','fish','river','garment','slip-book','utility-knife','toMeal','finishedMeal','grainHarvest','enterInside','ritualHandwash','music-strings','offerings-variety','blessing-offering','ritual-ghost','repeat-bowing','being-present','holding-meat','bent-vessel','woven-mesh','shouldering-load','between-people','clay-urn','prohibit','square-vessel','old-solid','head-armor','white-horse','govern-office','village-folk','call-person','good-fortune','cross-chamber','harvest-year','go-forth','listenVoices','inspectPottery','bindHairWife','appointRuler','answerThenGo','carryResponsibility','distant-gaze','household-steward','pouring-wine','spring-rite','journeyGoal','reachShelter','sewByLamplight','searchMetal','rainPrayer','wrapped-person','stopping-here','arrive-landmark','equal-measures','hairpin-woman','eldest-brother','sleeveRitual','middleFrame','familyName','hornedAdornment','littleSister','jade-rites','lid-union','household-peace','abundant-tone','permission-gate','earth-stake','ancient-handle','adult-hairpin','seedling-plot','cannot-restore','flower-calyx','square-town','self-reference','refuse-offer','make-vessel','bull-mu','inviteArrival','returnHome','officeRecords','divertWater','royal-emblem','rice-pestle','top-food-stand','four-rods','branchBreak','handledService','levelMeasure','ministerYi','simpleHut','basin-water','shang-star','morning-call','grant-cowries','prepare-tripod','feather','well','cattle-pen','animal-horn','herd-cattle','oldOwl','clearMeal','turnBanner','twistedCord','steamingRice','infantCrown','drumJoy','offeringFoodYi','tasteSpoon','evenGrain','droopingGrain','cloud-vapour','cinnabar-mine','spindle-turn','wide-hall','basin-profile','eating-food','sealextra-small','sealextra-hill','sealextra-dead','sealextra-armpits','sealextra-running','sealextra-leave','birdForward','roadDoubt','brideArrival','passageClear','uprightPath','charcoal-brazier','linked-threads','written-law','earthen-foundation','weeping-willow','orderedSlips','luxuryDisplay','earthenHeight','relayCarriage','paceBehind','pairedAntlers','ritual-dance','sealextra-using','sealextra-nai','sealextra-mao','opposed-wings','basin-polish','resonant-drum','harmonious-family','elephantWork','weighGrain','completeWall','chaseTraveler','meetOpposite','black-sheep','high-platform','thickness','spring-growth','deep-pool','suburban-farm','full-grain-head','huai-river-walk','liftBurden','carveJadeGrid','restAtInn','craftImitation','pairedVessels','thoughtfulMind','teachWisdom','nimbleWeave','brokenVessel','smoothHair','hostGuest','terraceTemple','dispatchLetter','head-hair','night-lodging','thunderstorm','lidded-hu','head-first','merchant-cowries','companion-cups','thousand-counters','sealextra-two','sealextra-five','sealextra-lost','sealextra-sweet','sealextra-right','sealextra-grow','sealextra-together','sealextra-light','sealextra-nose','sealextra-red','woodHarvest','farJourney','feastFinished','lastWeave','ritualArchery','handBump','sweepServant','servantPosture','campGroup','reciteLow','attendIllness','answerYes','airy-corridor','flood-memory','walk-toward','settled-home','official-hall','serve-plate','lookDownRiver','great-bell','savory-fish','spreading-water','shading-eyes','auspiciousBeast','gain-shell','offer-lamb','water-mirror','sealextra-record','sealextra-clear','sealextra-farm','sealextra-buy','sealextra-feast','sealextra-guard','sealextra-clerk','variant-travel','variant-firewood','variant-scatter','variant-race','variant-wildgrass','variant-stonecook','variant-brushox','variant-lord','variant-climb','variant-westnest','variant-beside','variant-pairbags','variant-migrate','variant-discontinue','variant-yu-pipes','variant-covenant','canonical-hidden-vessels','canonical-resounding-valley','canonical-fine-rain','variant-longhair','variant-droopinghair','variant-eyeinspect','variant-girdle','variant-mourning','variant-officialholding','variant-openingdoor','sealextra-pagehead','sealextra-seven','variant-change','variant-levy','variant-drawpattern','variant-equipped','variant-casket','variant-orchid','variant-admonish','variant-ear-cord','exact-moonscribe','exact-bedside','exact-finishedrobe','exact-endmusic','exact-kitchenedge','exact-paired-bones','exact-order-scroll','exact-hearing','variant-depth','variant-daylight','variant-dun-vessel','variant-difficulty','variant-display-goods','branch-chou-date','branch-hai-date','branch-xu-date','stem-wu-date','ritual-recommend','dig-earth-caves','hui-thread-whorl','bone-support','boundary-plant','leave-seat','restless-dog','standing-upright','ceremonial-arrival','ritual-display','hold-implement','call-hu','court-govern','single-clan','shield-display','neck-high','stem-calendar','big-speaking','luo-river','lead-by-hand','frontier-village','stone-stairs','sprout-curve','coil-cord','coiled-serpent','stem-nine','platform-base','wood-chisel','stem-cycle-end','utter-word','meet-traveler','above-line','below-line','two-standing','earthly-third','ritual-seat','open-birdnet','mountain-valley','mo','auspicious-ram','cooperative-lift','linked-hook','distinct-appearance','gan-riverbank','silk-unroll','hollow-tripod','child-study','leather-stretch','jade-play','jade-qi-display','field-passage','grain-case','river-edge-walk','formal-respect','beard-stroke','covered-vessel-hai','fear-dream','jade-bi-offering']);
const approvedAnimationHeads=raw.filter(r=>r.curatedIds.some(id=>approvedTemplates.has(id))).map(r=>r.h);
const result={approvedAnimationCount:approvedTemplates.size,approvedAnimationHeads,hashes:Object.fromEntries(['a','b','mapping'].map(k=>[k,crypto.createHash('sha256').update(read(k)).digest('hex')])), exactHeads:n(r=>r.exact),directModern:n(r=>r.directModern),directGlossOnly:n(r=>!r.directModern&&r.directGloss),directCuratedOnly:n(r=>!r.directModern&&!r.directGloss&&r.directExplanation),directExplained:n(r=>r.directModern||r.directGloss||r.directExplanation),modernExact:n(r=>r.exact&&r.modernExact),glossExact:n(r=>r.exact&&!r.modernExact&&r.glossExact),modernMapped:n(r=>r.modernMapped),glossMappedOnly:n(r=>!r.modernMapped&&r.glossMapped),curatedOnly:n(r=>!r.modernMapped&&!r.glossMapped&&r.curatedMeaning),totalExplained:n(r=>r.modernMapped||r.glossMapped||r.curatedMeaning),mappedHeads:n(r=>r.mapped.some(h=>heads.has(h))),ambiguous:n(r=>r.ambiguous),candidateCount:missing.reduce((s,r)=>s+r.candidates.length,0),candidateHeads:[...new Set(missing.flatMap(r=>r.candidates))],missing,scenes,rows:raw};
// Report the independent search layer separately; baseline direct counts stay
// unchanged so the alias generator cannot consume its own output.
const aliasFile=path.join(__dirname,'../archive/common-search-aliases.js');
if(fs.existsSync(aliasFile)){
 load('archive/common-search-aliases.js');
 const aliases=new Map(w.ZimaiCommonSearchAliases??[]);
 const curatedTerms=new Set(curated.flatMap(e=>[e.title,...(e.aliases??[]),...(e.relations??[]).map(r=>r.label)]));
 const added=raw.filter(r=>{
  const target=aliases.get(r.h);
  return target&&!r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&
   r.mapped.includes(target)&&heads.has(target)&&!curatedTerms.has(r.h)&&!curatedTerms.has(target)&&
   (modern.has(target)||gloss.has(target));
 });
 result.searchAliasAdditional=added.length;
 result.searchAliasModern=added.filter(r=>modern.has(aliases.get(r.h))).length;
 result.searchAliasHistorical=added.length-result.searchAliasModern;
 result.directWithSearchAliases=result.directExplained+added.length;
}
// Optional modern dictionary-only entries are a separately attributed
// fallback, not historical headwords or authored glosses. Respect the
// same priority as the catalog card after new curated entries are added.
const dictionaryIndex=path.join(__dirname,'../archive/dictionary-only/index.js');
if(fs.existsSync(dictionaryIndex)){
 load('archive/dictionary-only/index.js');
 const aliases=new Map(w.ZimaiCommonSearchAliases??[]);
 const exactCurated=new Set(curated.flatMap(e=>[e.title,...e.relations.filter(r=>r.type==='繁体').map(r=>r.label)]));
 const dictionaryEligible=raw.filter(r=>{
  const entry=w.ZimaiDictionaryIndex?.[r.h];
  return entry&&!r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&!exactCurated.has(r.h)&&!aliases.has(r.h);
 });
 result.dictionaryOnlyAdditional=dictionaryEligible.length;
 result.dictionaryOnlyExact=dictionaryEligible.filter(r=>w.ZimaiDictionaryIndex[r.h][0]===r.h).length;
 result.dictionaryOnlyMapped=dictionaryEligible.length-result.dictionaryOnlyExact;
 result.directWithDictionary=(result.directWithSearchAliases??result.directExplained)+dictionaryEligible.length;
 const xrefIndex=path.join(__dirname,'../archive/dictionary-xref/index.js');
 if(fs.existsSync(xrefIndex)){
  load('archive/dictionary-xref/index.js');
  const xrefEligible=raw.filter(r=>w.ZimaiDictionaryXrefIndex?.[r.h]&&!w.ZimaiDictionaryIndex?.[r.h]&&!r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&!exactCurated.has(r.h)&&!aliases.has(r.h));
  result.dictionaryXrefAdditional=xrefEligible.length;
  result.directWithDictionary+=xrefEligible.length;
 }
 const learnerIndex=path.join(__dirname,'../archive/dictionary-learner/index.js');
 if(fs.existsSync(learnerIndex)){
  load('archive/dictionary-learner/index.js');
  const learnerEligible=raw.filter(r=>w.ZimaiDictionaryLearnerIndex?.[r.h]&&!w.ZimaiDictionaryIndex?.[r.h]&&!w.ZimaiDictionaryXrefIndex?.[r.h]&&!r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&!exactCurated.has(r.h)&&!aliases.has(r.h));
  result.dictionaryLearnerAdditional=learnerEligible.length;
  result.directWithDictionary+=learnerEligible.length;
 }
 const bilingualIndex=path.join(__dirname,'../archive/dictionary-bilingual/index.js');
 if(fs.existsSync(bilingualIndex)){
  load('archive/dictionary-bilingual/index.js');
  const bilingualEligible=raw.filter(r=>w.ZimaiDictionaryBilingualIndex?.[r.h]&&!w.ZimaiDictionaryIndex?.[r.h]&&!w.ZimaiDictionaryXrefIndex?.[r.h]&&!w.ZimaiDictionaryLearnerIndex?.[r.h]&&!r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&!exactCurated.has(r.h)&&!aliases.has(r.h));
  result.dictionaryBilingualAdditional=bilingualEligible.length;
  result.directWithDictionary+=bilingualEligible.length;
 }
 const classicalIndex=path.join(__dirname,'../archive/dictionary-classical/index.js');
 if(fs.existsSync(classicalIndex)){
  load('archive/dictionary-classical/index.js');
  const classicalEligible=raw.filter(r=>w.ZimaiDictionaryClassicalIndex?.[r.h]&&!w.ZimaiDictionaryIndex?.[r.h]&&!w.ZimaiDictionaryXrefIndex?.[r.h]&&!w.ZimaiDictionaryLearnerIndex?.[r.h]&&!w.ZimaiDictionaryBilingualIndex?.[r.h]&&!r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&!exactCurated.has(r.h)&&!aliases.has(r.h));
  result.dictionaryClassicalAdditional=classicalEligible.length;
  result.directWithDictionary+=classicalEligible.length;
  // Reviewed modern homograph is reached by an explicit secondary link, not a historical alias.
  const relatedEligible=raw.filter(r=>w.ZimaiDictionaryClassicalIndex?.[r.h]?.[2]==='related-modern'&&r.exact&&!r.directModern&&!r.directGloss&&!r.directExplanation&&!exactCurated.has(r.h)&&!aliases.has(r.h));
  result.dictionaryRelatedModernAdditional=relatedEligible.length;
  result.directWithDictionary+=relatedEligible.length;
 }
}
fs.writeFileSync(path.join(sources,'baseline.json'),JSON.stringify(result,null,2));
console.log(JSON.stringify({...result,missing:undefined,rows:undefined,scenes:undefined},null,2));
console.log('scene audit',scenes);
