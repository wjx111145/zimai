'use strict';
// Exercise the existing shared renderer and actual timeline using a deterministic
// clock, viewport and scene-completion adapter (no browser dependency).
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
function el(){
 const events=new Map(),attrs=new Map(),classes=new Set();
 return {textContent:'',dataset:{},style:{setProperty(){}},classList:{add(...a){a.forEach(v=>classes.add(v))},remove(...a){a.forEach(v=>classes.delete(v))},toggle(k,b){b?classes.add(k):classes.delete(k)}},addEventListener(k,f){const set=events.get(k)||new Set();set.add(f);events.set(k,set)},removeEventListener(k,f){events.get(k)?.delete(f)},fire(k,e={}){for(const f of events.get(k)||[])f({target:this,preventDefault(){},...e})},setAttribute(k,v){attrs.set(k,v)},getAttribute(k){return attrs.get(k)},removeAttribute(k){attrs.delete(k)},querySelectorAll(){return []},after(){},replaceChildren(){}};
}
async function setup(id,reduced=false,params='',prepareEntry=null){
 const main=el(),player=el(),copy=el(),stage=el(),canvas=el(),range=el(),pos=el(),tabs=el(),toggle=el();
 const media=Object.assign(el(),{matches:reduced}),doc=Object.assign(el(),{hidden:false,createElement:el,getElementById:el,querySelector:()=>main});
 let now=0,seq=0,observer,onComplete,running=false,resets=0,markup='';const jobs=new Map();
 const window={addEventListener(){},matchMedia:()=>media,ZimaiArchive:{},AncientMeaningPlayer:{mount(_canvas,_scene,_glyph,opts){onComplete=opts.onComplete;return {setRunning(v){running=v},reset(){resets++},dispose(){}}}}};
 const ctx=vm.createContext({window,document:doc,URLSearchParams,performance:{now:()=>now},IntersectionObserver:class{constructor(f){observer=f}observe(){}disconnect(){}},setTimeout(fn,ms){const k=++seq;jobs.set(k,{at:now+ms,fn});return k},clearTimeout(k){jobs.delete(k)}});
 for(const file of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js','motion.js'])vm.runInContext(read(file),ctx,{filename:file});
 window.AncientMeaningCatalog.load=async()=>({});
 vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx,{filename:'app.js'});
 const entry=window.ANCIENT_ENTRIES.find(x=>x.id===id),frames=Array.from({length:entry.frames.length+1},el);
 prepareEntry?.(entry);
 main.querySelector=s=>({'#entry-player':player,'#player-stage':stage,'#player-copy':copy,'.frame-position':pos,'#frame-range':range,'#player-play-toggle':toggle}[s]);
 player.querySelector=s=>s==='.frame-tabs'?tabs:s==='#player-play-toggle'?toggle:null;
 tabs.querySelectorAll=()=>frames;
 stage.querySelector=s=>s==='.meaning-canvas'?canvas:null;
 Object.defineProperty(main,'innerHTML',{set(v){markup=v}});
 vm.runInContext(`renderEntry(getEntry(${JSON.stringify(id)}),new URLSearchParams(${JSON.stringify(params)}))`,ctx);
 const advance=ms=>{const end=now+ms;let next;while((next=[...jobs].sort((a,b)=>a[1].at-b[1].at)[0])&&next[1].at<=end){now=next[1].at;jobs.delete(next[0]);next[1].fn()}now=end};
 const visible=async(v=true)=>{observer([{intersectionRatio:v?1:0}]);await new Promise(r=>setImmediate(r))};
 await visible();
 return {markup,entry,range,toggle,frames,pos,visible,doc,media,advance,complete:()=>onComplete(),running:()=>running,resets:()=>resets};
}
(async()=>{
 // A migrated three-frame lesson must keep its old numeric example deep link
 // after two genuine historical stages are inserted before the example.
 const fixture=e=>{e.legacyFrameIds=[e.frames[0].id,e.frames[1].id,e.frames[4].id];};
 const legacy=await setup('field',false,'frame=2',fixture);
 assert.equal(legacy.range.valueAsNumber,5,'legacy numeric link still selects cited example after insertion');
 legacy.advance(60000);assert.equal(legacy.range.valueAsNumber,5,'legacy explicit link remains paused');
 const newChapter=await setup('field',false,'chapter=seal&frame=2',fixture);
 assert.equal(newChapter.range.valueAsNumber,3,'explicit current chapter takes precedence over old numeric link');
 if(process.argv.includes('--legacy-only'))return;
 for(const id of ['water','mouth','field','gate','cart','forest','sun','moon','tree','grain','person','ox','horse','sheep','mountain','rain','eye','ear','heart','boat','bird','cauldron','shell','bow','large','spring','earth','stone','foot','stop','again','dog','deer','elephant','turtle','bamboo','wheat','jin','tongue','cloud','evening','snow','coming','picking','holding','vermilion','bundle','cypress','millet','dawn','stars','heaven','stream','islet','lasting','work','food-vessel','wine-vessel','cloth','jade','broom','brow','body','step','woman','child','mother','father','friend','rest','brightness','timebranch','not-yet','chu','qin','rabbit','tiger','pig','bug','dragon','phoenix','chicken','it','elderBrother','youngerBrother','old','seeing','speech','winter','single-door','dipper','wine-jar','clay-jar','split-wood','ruo','sparrow','chirping','east','south','north','receive','sideBySide','tiptoe','fishing-net','discard','fodder','pear-tree','wolfberry','fine-silk','silk','strength','divination','show','summer','shade','sunny','household','beast','livestock','drive-horse','single-bird','command','protect','reverse','jujube','parasol-tree','arrow','ancient-ge','spoon','axe','minister','take','prostrate','sacrifice','separate','beauty','present-offering','crossLegs','flank','sprint','three','outside','wild','dream','piglet','pursue','teeth','blood','silkworm-shu','burning-woods','cai-carve','clan','reply','round-rim','offering','toll','extend','peril','allTogether','crowned','high','eaves','land','descend','distant','song-house','rope-making','transformFigure','nurture','catchUp','fowl','sacrifice-animal','wing','leopard','classic','drum','boundary','yearcycle','youngest','autumn','observe-tree','mugwort','escape-rabbit','observe','supportLift','blowAir','crossroads','one','eight','ten','nine','sack-one-mouth','gui-vessel','gathering-birds','granary-storage','vessel-honoring','ritual-setting','palmDown','cutDivide','farmMan','inquire','sageListen','hearSound','ford-river','ancestral-hall','dwelling-room','settled-kneel','initial-cloth','overflow','close-vessel','filled-ladle','ritual-prayer','ascend-offer','welcome-guest','burial','leftHand','leaveCave','sweepingWoman','lightning-stroke','cracking-shell','body-pattern','straight-gaze','learnRods','teachRods','selfName','reportNews','wind-center','walled-settlement','double-flame','new-residence','waist-braid','stored-treasure','raise-pillar','filialSupport','digStake','youngChild','annual-rite','ancestor-table','marriage','count-hundred','few-grains','many-meat','six-sheep','market-stalls','handled-bucket','sealing-press','doorQuestion','nodAssent','rulingLord','ritual-pyre','border-state','clan-banner','followWalk','playTogether','rememberFather','field-frontier','lamplit-silk','jade-immersion','indigo-hue','leadFirst','roomEcho','grandchildLine','guardHouse','tenDayCycle','fish','river','garment','slip-book','utility-knife','toMeal','finishedMeal','grainHarvest','enterInside','ritualHandwash','music-strings','offerings-variety','blessing-offering','ritual-ghost','repeat-bowing','being-present','holding-meat','bent-vessel','woven-mesh','shouldering-load','between-people','clay-urn','prohibit','square-vessel','old-solid','head-armor','white-horse','govern-office','village-folk','call-person','good-fortune','cross-chamber','harvest-year','go-forth','listenVoices','inspectPottery','bindHairWife','appointRuler','answerThenGo','carryResponsibility','distant-gaze','household-steward','pouring-wine','spring-rite','journeyGoal','reachShelter','sewByLamplight','searchMetal','rainPrayer','wrapped-person','stopping-here','arrive-landmark','equal-measures','hairpin-woman','eldest-brother','sleeveRitual','middleFrame','familyName','hornedAdornment','littleSister','jade-rites','lid-union','household-peace','abundant-tone','permission-gate','earth-stake','ancient-handle','adult-hairpin','seedling-plot','cannot-restore','flower-calyx','square-town','self-reference','refuse-offer','make-vessel','bull-mu','inviteArrival','returnHome','officeRecords','divertWater','royal-emblem','rice-pestle','top-food-stand','four-rods','branchBreak','handledService','levelMeasure','ministerYi','simpleHut','basin-water','shang-star','morning-call','grant-cowries','prepare-tripod','feather','well','cattle-pen','animal-horn','herd-cattle','oldOwl','clearMeal','turnBanner','twistedCord','steamingRice','infantCrown','drumJoy','offeringFoodYi','tasteSpoon','evenGrain','droopingGrain','cloud-vapour','cinnabar-mine','spindle-turn','wide-hall','basin-profile','eating-food','sealextra-small','sealextra-hill','sealextra-dead','sealextra-armpits','sealextra-running','sealextra-leave','birdForward','roadDoubt','brideArrival','passageClear','uprightPath','charcoal-brazier','linked-threads','written-law','earthen-foundation','weeping-willow','orderedSlips','luxuryDisplay','earthenHeight','relayCarriage','paceBehind','pairedAntlers','ritual-dance','sealextra-using','sealextra-nai','sealextra-mao','opposed-wings','basin-polish','resonant-drum','harmonious-family','elephantWork','weighGrain','completeWall','chaseTraveler','meetOpposite','black-sheep','high-platform','thickness','spring-growth','deep-pool','suburban-farm','full-grain-head','huai-river-walk','liftBurden','carveJadeGrid','restAtInn','craftImitation','pairedVessels','thoughtfulMind','teachWisdom','nimbleWeave','brokenVessel','smoothHair','hostGuest','terraceTemple','dispatchLetter','head-hair','night-lodging','thunderstorm','lidded-hu','head-first','merchant-cowries','companion-cups','thousand-counters','sealextra-two','sealextra-five','sealextra-lost','sealextra-sweet','sealextra-right','sealextra-grow','sealextra-together','sealextra-light','sealextra-nose','sealextra-red','woodHarvest','farJourney','feastFinished','lastWeave','ritualArchery','handBump','sweepServant','servantPosture','campGroup','reciteLow','attendIllness','answerYes','airy-corridor','flood-memory','walk-toward','settled-home','official-hall','serve-plate','lookDownRiver','great-bell','savory-fish','spreading-water','shading-eyes','auspiciousBeast','gain-shell','offer-lamb','water-mirror','sealextra-record','sealextra-clear','sealextra-farm','sealextra-buy','sealextra-feast','sealextra-guard','sealextra-clerk','variant-travel','variant-firewood','variant-scatter','variant-race','variant-wildgrass','variant-stonecook','variant-brushox','variant-lord','variant-climb']){
 let a=await setup(id);
 assert.equal(a.range.valueAsNumber,0);assert.equal(a.running(),true);
 a.complete();assert.equal(a.range.valueAsNumber,1,id+' initial opener auto advances');
 a.advance(60000);assert.equal(a.range.valueAsNumber,a.frames.length-1,id+' automatically reaches final chapter');
 a.frames[0].fire('click');assert.equal(a.running(),true,id+' clicking opener replays it');
 a.complete();assert.equal(a.range.valueAsNumber,1,id+' clicking opening must continue through subsequent chapters, not stop');
 assert.doesNotMatch(a.markup,/id="player-play-toggle"/,'do not add visible pause controls');
 a.frames[2].fire('click');assert.equal(a.range.valueAsNumber,2);a.advance(60000);assert.equal(a.range.valueAsNumber,2,'manual chapter selection stays paused');
 a.range.fire('keydown',{key:' '});a.advance(60000);assert.equal(a.range.valueAsNumber,a.frames.length-1,'continue from selected chapter');
 a.range.fire('keydown',{key:' '});assert.equal(a.range.valueAsNumber,0,'replay from end');a.complete();assert.equal(a.range.valueAsNumber,1);
 a.range.fire('keydown',{key:' '});a.advance(60000);assert.equal(a.range.valueAsNumber,1,'original space key pauses');a.range.fire('keydown',{key:' '});
 await a.visible(false);a.advance(60000);assert.equal(a.range.valueAsNumber,1,'offscreen pauses');
 await a.visible();a.advance(60000);assert.equal(a.range.valueAsNumber,a.frames.length-1,'visible resumes');
 console.log('PASS complete autoplay, manual seek, resume and replay',id);
 }
 const a=await setup('field',true);assert.equal(a.running(),false);a.frames[2].fire('click');a.advance(60000);assert.equal(a.range.valueAsNumber,2);
 const b=await setup('field',false,'frame=1');assert.equal(b.range.valueAsNumber,2);b.advance(60000);assert.equal(b.range.valueAsNumber,2,'explicit chapter deep link remains paused');
 for(const id of ['sun','moon','tree','grain','person','ox','horse','sheep','mountain','rain','eye','ear','heart','boat','bird','cauldron','shell','large','foot']){
  for(const [chapter,frame] of [['glyph-'+id+'-oracle',1],['glyph-'+id+'-seal',3],['example-ancient-example',5]]){
   const linked=await setup(id,false,'chapter='+encodeURIComponent(chapter));assert.equal(linked.range.valueAsNumber,frame,id+' legacy chapter '+chapter);
   linked.advance(60000);assert.equal(linked.range.valueAsNumber,frame,'explicit legacy chapter stays paused');
  }
  const link=await setup(id,false,'example=ancient-example');assert.equal(link.range.valueAsNumber,5,id+' legacy example');
 }
 for (const id of ['fish','river']) {
  for (const [param,expected] of [['frame=2',5],['chapter=example-ancient-example',5],['example=ancient-example',5],['chapter=glyph-'+id+'-seal&frame=2',3]]) {
   const linked=await setup(id,false,param);assert.equal(linked.range.valueAsNumber,expected,id+' legacy and new chapter route '+param);linked.advance(60000);assert.equal(linked.range.valueAsNumber,expected,id+' explicitly selected chapter stays paused');
  }
 }
 console.log('PASS legacy updated fish and river indices and chapter links');
 console.log('PASS reduced motion and deep links, including legacy lesson routes');
})().catch(e=>{console.error(e);process.exitCode=1});
