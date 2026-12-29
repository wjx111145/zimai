'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const nodes=new Map(),node=()=>({dataset:{},value:'',remove(){},focus(){},addEventListener(){},querySelector(s){if(s==='.meaning-canvas')return null;return nodes.get(s)??nodes.set(s,node()).get(s)},querySelectorAll(){return [node(),node()]}});
const main=node();main.contains=()=>false;
const window={addEventListener(){},scrollTo(){}},document={querySelector:()=>main,querySelectorAll:()=>[],getElementById:node,createElement:node,head:{append(tag){queueMicrotask(()=>{try{if(tag.src)vm.runInContext(read(tag.src),ctx);tag.onload()}catch(e){tag.onerror()}})}}};
const ctx=vm.createContext({window,document,URLSearchParams,location:{hash:''},history:{replaceState(){}}});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js','archive/common-search-aliases.js','archive-catalog.js','archive-view.js','archive/dictionary-only/index.js','archive/dictionary-xref/index.js','dictionary-only.js'])vm.runInContext(read(f),ctx);
if(fs.existsSync(path.join(root,'archive/dictionary-learner/index.js')))vm.runInContext(read('archive/dictionary-learner/index.js'),ctx);
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx);
async function nav(hash){ctx.location.hash=hash;nodes.set('#catalog-query',Object.assign(node(),{value:new URLSearchParams(hash.split('?')[1]).get('q')||''}));await vm.runInContext('renderRoute()',ctx);return main.innerHTML}
(async()=>{
 await nav('#/catalog?q=发');assert.match(nodes.get('.catalog-results').innerHTML,/href="#\/dictionary\/53d1"/,'the modern simplified head has a separate dictionary result');
 const detail=await nav('#/dictionary/53d1');assert.match(detail,/國語辭典簡編本/);assert.match(detail,/發/);assert.match(detail,/髮/);assert.doesNotMatch(detail,/古义白话释读|meaning-canvas|字形材料/);
 assert.equal(document.title,'发 · 字脉');
 let count=0,sourceRows=0;
 for(const [h,[sourceHeads,chunk]] of Object.entries(window.ZimaiDictionaryLearnerIndex)){
  assert.ok(!window.ZimaiDictionaryIndex[h]&&!window.ZimaiDictionaryXrefIndex[h],'original routes remain independent');
  const record=window.ZimaiDictionaryOnly.lookup(h,window.ZimaiArchive.data,window.ANCIENT_ENTRIES);
  if(!record)continue;
  assert.ok(record.learner);assert.deepEqual(record.sourceHeads,sourceHeads);
  await nav('#/catalog?q='+encodeURIComponent(h));assert.match(nodes.get('.catalog-results').innerHTML,new RegExp('#/dictionary/'+record.id));
  const html=await nav('#/dictionary/'+record.id);
  const rows=window.ZimaiDictionaryLearnerRows[chunk][h];assert.ok(rows.length&&rows.every(r=>r.length===15&&sourceHeads.includes(r[0])));
  for(const r of rows){ctx.raw=r[13];const rendered=vm.runInContext('escapeHtml(raw)',ctx);assert.ok(html.includes(rendered),h+' full original definition retained');assert.ok(html.includes(r[1]),h+' source word number');}
  assert.match(html,/CC BY-ND 3\.0/);
  count++;sourceRows+=rows.length;
 }
 assert.equal(count,93);
 for(const h of '卤吩茉乓汹垃玻')assert.ok(!window.ZimaiDictionaryLearnerIndex[h],'ambiguous or compound-only not counted: '+h);
 await nav('#/catalog?q=发&period='+encodeURIComponent('甲骨文'));assert.doesNotMatch(nodes.get('.catalog-results').innerHTML,/#\/dictionary\//);
 console.log(JSON.stringify({count,sourceRows}));console.log('PASS independently labelled concise dictionary search, every original row, multiple source heads, and archive filter isolation');
})().catch(e=>{console.error(e);process.exitCode=1});
