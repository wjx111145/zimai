'use strict';
// Exercise the actual shared app.js renderer, without a browser DOM. No new
// renderer or separate lesson UI is used; capture the real generated markup.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const stop = new Error('markup captured');
let markup;
const main = { addEventListener() {}, set innerHTML(value) { markup = value; throw stop; } };
const window = { addEventListener() {}, ZimaiArchive: {} };
const document = { querySelector: () => main, getElementById: () => ({addEventListener(){}}) };
const ctx = vm.createContext({ window, document, URLSearchParams });
for (const file of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js',
  'radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js']) vm.runInContext(read(file), ctx, {filename:file});
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx,{filename:'app.js'});
const evaluate = expression => vm.runInContext(expression,ctx);
const results = [];
for (const id of ['water','mouth','field','gate','cart','forest','sun','moon','tree','grain','person','ox','horse','sheep','mountain','rain','eye','ear','heart','boat','bird','cauldron','shell','bow','large','spring','earth','stone','foot','stop','again','dog','deer','elephant','turtle','bamboo','wheat','jin','tongue','cloud','evening','snow','coming','picking','holding','vermilion','bundle','cypress','millet','dawn','stars','heaven','stream','islet','lasting','work','food-vessel','wine-vessel','cloth','jade','broom','brow','body','step','woman','child','mother','father','friend','rest','brightness','timebranch','not-yet','chu','qin','rabbit','tiger','pig','bug','dragon','phoenix','chicken','it','elderBrother','youngerBrother','old','seeing','speech','winter','single-door','dipper','wine-jar','clay-jar','split-wood','ruo','sparrow','chirping','east','south','north','receive','sideBySide','tiptoe','fishing-net','discard','fodder','pear-tree','wolfberry','fine-silk','silk','strength','divination','show','summer','shade','sunny','household','beast','livestock','drive-horse','single-bird','command','protect','reverse','jujube','parasol-tree','arrow','ancient-ge','spoon','axe','minister','take','prostrate','sacrifice','separate','beauty','present-offering','crossLegs','flank','sprint','three','outside','wild','dream','piglet','pursue','teeth','blood','silkworm-shu','burning-woods','cai-carve','clan','reply','round-rim','offering','toll','extend','peril','allTogether','crowned','high','eaves','land','descend','distant','song-house','rope-making','transformFigure','nurture','catchUp','fowl','sacrifice-animal','wing','leopard','classic','drum','boundary','yearcycle','youngest','autumn','observe-tree','mugwort','escape-rabbit','observe','supportLift','blowAir','crossroads','one','eight','ten','nine','sack-one-mouth','gui-vessel','gathering-birds','granary-storage','vessel-honoring','ritual-setting','palmDown','cutDivide','farmMan','inquire','sageListen','hearSound','ford-river','ancestral-hall','dwelling-room','settled-kneel','initial-cloth','overflow','close-vessel','filled-ladle','ritual-prayer','ascend-offer','welcome-guest','burial','leftHand','leaveCave','sweepingWoman','lightning-stroke','cracking-shell','body-pattern','straight-gaze','learnRods','teachRods','selfName','reportNews','wind-center','walled-settlement','double-flame','new-residence','waist-braid','stored-treasure','raise-pillar','filialSupport','digStake','youngChild','annual-rite','ancestor-table','marriage','count-hundred','few-grains','many-meat','six-sheep','market-stalls','handled-bucket','sealing-press','doorQuestion','nodAssent','rulingLord','ritual-pyre','border-state','clan-banner','followWalk','playTogether','rememberFather','field-frontier','lamplit-silk','jade-immersion','indigo-hue']) {
  const q = JSON.stringify(id);
  const entry = window.ANCIENT_ENTRIES.find(item => item.id === id);
  assert.ok(entry, `missing canonical route #/entry/${id}`);
  const opening = evaluate(`meaningOpening(getEntry(${q}))`);
  assert.equal(opening.visual,'meaning-scene');
  const openingMarkup = evaluate(`renderStage(meaningOpening(getEntry(${q})),getEntry(${q}))`);
  assert.match(openingMarkup,/class="meaning-canvas"/);
  assert.match(openingMarkup,/meaning-scene-source/);
  assert.match(evaluate(`renderStage(getEntry(${q}).frames[0],getEntry(${q}))`),/shape-mark-label/);
  if (['field','gate','cart','forest','mouth','sun','moon','tree','grain','person','ox','horse','sheep','mountain','rain','eye','ear','heart','boat','bird','cauldron','shell','bow','large','spring','earth','stone','stop','again','dog','deer','elephant','turtle','bamboo','wheat','jin','tongue','cloud','evening','snow','coming','picking','holding','vermilion','bundle','cypress','millet','dawn','stars','heaven','stream','islet','lasting','work','food-vessel','wine-vessel','cloth','jade','broom','brow','body','step','woman','child','mother','father','friend','rest','brightness','timebranch','not-yet','chu','qin','rabbit','tiger','pig','bug','dragon','phoenix','chicken','it','elderBrother','youngerBrother','old','seeing','speech','winter','single-door','dipper','wine-jar','clay-jar','split-wood','ruo','sparrow','chirping','east','south','north','receive','sideBySide','tiptoe','fishing-net','discard','fodder','pear-tree','wolfberry','fine-silk','silk','strength','divination','show','summer','shade','sunny','household','beast','livestock','drive-horse','single-bird','command','protect','reverse','jujube','parasol-tree','arrow','ancient-ge','spoon','axe','minister','take','prostrate','sacrifice','separate','beauty','present-offering','crossLegs','flank','sprint','three','outside','wild','dream','piglet','pursue','teeth','blood','silkworm-shu','burning-woods','cai-carve','clan','reply','round-rim','offering','toll','extend','peril','allTogether','crowned','high','eaves','land','descend','distant','song-house','rope-making','transformFigure','nurture','catchUp','fowl','sacrifice-animal','wing','leopard','classic','drum','boundary','yearcycle','youngest','autumn','observe-tree','mugwort','escape-rabbit','observe','supportLift','blowAir','crossroads','one','eight','ten','nine','sack-one-mouth','gui-vessel','gathering-birds','granary-storage','vessel-honoring','ritual-setting','palmDown','cutDivide','farmMan','inquire','sageListen','hearSound','ford-river','ancestral-hall','dwelling-room','settled-kneel','initial-cloth','overflow','close-vessel','filled-ladle','ritual-prayer','ascend-offer','welcome-guest','burial','leftHand','leaveCave','sweepingWoman','lightning-stroke','cracking-shell','body-pattern','straight-gaze','learnRods','teachRods','selfName','reportNews','wind-center','walled-settlement','double-flame','new-residence','waist-braid','stored-treasure','raise-pillar','filialSupport','digStake','youngChild','annual-rite','ancestor-table','marriage','count-hundred','few-grains','many-meat','six-sheep','market-stalls','handled-bucket','sealing-press','doorQuestion','nodAssent','rulingLord','ritual-pyre','border-state','clan-banner','followWalk','playTogether','rememberFather','field-frontier','lamplit-silk','jade-immersion','indigo-hue'].includes(id))
    assert.match(evaluate(`renderStage(getEntry(${q}).frames[1],getEntry(${q}))`),/glyph-comparison/);
  const lastMarkup = evaluate(`renderStage(getEntry(${q}).frames.at(-1),getEntry(${q}))`);
  assert.match(lastMarkup,/excerpt-line/);
  assert.match(lastMarkup,/excerpt-citation/);
  try { evaluate(`renderEntry(getEntry(${q}),new URLSearchParams())`); assert.fail('renderer did not emit markup'); }
  catch(error) { assert.equal(error,stop); }
  assert.match(markup,/id="entry-player"/);
  assert.match(markup,/id="frame-range"/);
  assert.match(markup,/id="player-stage"/);
  assert.match(markup,/class="frame-tabs"/);
  assert.match(markup,/释义与文例出处/);
  const count = (markup.match(/data-frame-index="\d+"/g)||[]).length;
  assert.equal(count,entry.frames.length+1,`same renderer chapter count for ${id}`);
  if(!['water','mouth'].includes(id)) assert.equal(count,({sun:8,sheep:7,boat:7,jin:7})[id]??6);
  results.push({id,title:entry.title,chapters:count});
}
console.log('PASS actual existing curated renderer (水、口 reference and curated lessons)',results);
