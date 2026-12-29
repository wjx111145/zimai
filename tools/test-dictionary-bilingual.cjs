'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const nodes=new Map(),node=()=>({dataset:{},value:'',remove(){},focus(){},addEventListener(){},querySelector(s){if(s==='.meaning-canvas')return null;return nodes.get(s)??nodes.set(s,node()).get(s)},querySelectorAll(){return [node(),node()]}});
const main=node();main.contains=()=>false;
const window={addEventListener(){},scrollTo(){}},document={querySelector:()=>main,querySelectorAll:()=>[],getElementById:node,createElement:node,head:{append(tag){queueMicrotask(()=>{try{if(tag.src)vm.runInContext(read(tag.src),ctx);tag.onload()}catch(e){tag.onerror()}})}}};
const ctx=vm.createContext({window,document,URLSearchParams,location:{hash:''},history:{replaceState(){}}});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js','archive/common-search-aliases.js','archive-catalog.js','archive-view.js','archive/dictionary-only/index.js','archive/dictionary-xref/index.js','dictionary-only.js'])vm.runInContext(read(f),ctx);
if(fs.existsSync(path.join(root,'archive/dictionary-learner/index.js')))vm.runInContext(read('archive/dictionary-learner/index.js'),ctx);
if(fs.existsSync(path.join(root,'archive/dictionary-bilingual/index.js')))vm.runInContext(read('archive/dictionary-bilingual/index.js'),ctx);
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx);
async function nav(hash){ctx.location.hash=hash;nodes.set('#catalog-query',Object.assign(node(),{value:new URLSearchParams(hash.split('?')[1]).get('q')||''}));await vm.runInContext('renderRoute()',ctx);return main.innerHTML}
(async()=>{
 const wanted='乓汹卧矾账净叁挎咪艳凄着羡碱膨';
 const extract=read('archive/dictionary-bilingual/source-extract.txt');
 assert.equal(crypto.createHash('sha256').update(extract).digest('hex'),'18cc5019b237bd442ec856e10e2ef892267b57bed09eed80b82f1b81298375f1');
 assert.ok(extract.includes('#! date=2026-12-28T09:15:13Z')&&extract.includes('#! license=https://creativecommons.org/licenses/by-sa/4.0/'));
 const sourceRows=extract.split('\n').filter(line=>line&&!line.startsWith('#'));
 assert.equal(sourceRows.length,30);
 assert.deepEqual(Object.keys(window.ZimaiDictionaryBilingualIndex??{}).sort(),[...wanted].sort(),'all 15 independently checked modern words');
 await nav('#/catalog?q=乓');
 for(const h of wanted){
  const [heads,chunk]=window.ZimaiDictionaryBilingualIndex[h];
  assert.ok(!window.ZimaiDictionaryIndex[h]&&!window.ZimaiDictionaryXrefIndex[h]&&!window.ZimaiDictionaryLearnerIndex[h]);
  const record=window.ZimaiDictionaryOnly.lookup(h,window.ZimaiArchive.data,window.ANCIENT_ENTRIES);
  assert.ok(record?.bilingual, h+' independent CC-CEDICT fallback');
  assert.deepEqual(record.sourceHeads,heads);
  await nav('#/catalog?q='+encodeURIComponent(h));
  assert.match(nodes.get('.catalog-results').innerHTML,new RegExp('#/dictionary/'+record.id));
  const html=await nav('#/dictionary/'+record.id);
  assert.match(html,/CC-CEDICT/);assert.match(html,/现代释义/);assert.match(html,/CC BY-SA 4\.0/);
  assert.doesNotMatch(html,/古义白话释读|meaning-canvas|字形材料/);
  const rows=window.ZimaiDictionaryBilingualRows[chunk][h];assert.ok(rows.glosses.length&&rows.sourceRows.length);
  assert.deepEqual(Array.from(rows.sourceRows),sourceRows.filter(row=>row.split(' ')[1]===h));
  for(const row of rows.sourceRows){ctx.raw=row;assert.ok(html.includes(vm.runInContext('escapeHtml(raw)',ctx)),h+' complete original source line');}
  for(const [reading,text] of rows.glosses){ctx.raw=text;assert.ok(html.includes(vm.runInContext('escapeHtml(raw)',ctx)));assert.ok(html.includes(reading));}
 }
 const zhe=window.ZimaiDictionaryBilingualRows.m00['着'];
 assert.equal(zhe.glosses.length,4);
 assert.deepEqual(Array.from(zhe.glosses,r=>r[0]),['zhāo','zháo','zhe','zhuó']);
 assert.ok(zhe.sourceRows.every(r=>!r.includes('[zhu4]')));
 for(const h of '卤著吩茉垃玻玛狰斌')assert.ok(!window.ZimaiDictionaryBilingualIndex[h], h+' no ambiguous or compound-only head');
 await nav('#/catalog?q=发');assert.match(nodes.get('.catalog-results').innerHTML,/#\/dictionary\/53d1/);
 const old=await nav('#/dictionary/53d1');assert.match(old,/國語辭典簡編本/);assert.doesNotMatch(old,/CC-CEDICT/);
 await nav('#/catalog?q=挎&period='+encodeURIComponent('甲骨文'));assert.doesNotMatch(nodes.get('.catalog-results').innerHTML,/#\/dictionary\//);
 console.log('PASS 15 independently labelled modern glosses, exact source lines, proper reading scope, and existing route isolation');
})().catch(e=>{console.error(e);process.exitCode=1});
