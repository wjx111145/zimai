'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const nodes=new Map(), attempts=new Map(), failures=new Set(), holds=new Map();
const node=()=>({dataset:{},value:'',remove(){},focus(){},addEventListener(){},querySelector(s){if(s==='.meaning-canvas')return null;return nodes.get(s)??nodes.set(s,node()).get(s)},querySelectorAll(){return [node(),node()]}});
const main=node();main.contains=()=>false;
const window={addEventListener(){},scrollTo(){}},document={querySelector:()=>main,querySelectorAll:()=>[],getElementById:node,createElement:node,head:{append(tag){let file=tag.src||tag.href;attempts.set(file,(attempts.get(file)||0)+1);const finish=()=>{if(failures.delete(file))return tag.onerror();try{if(tag.src)vm.runInContext(read(file),ctx);tag.onload()}catch(e){tag.onerror()}};if(holds.has(file))holds.set(file,finish);else queueMicrotask(finish)}}};
const ctx=vm.createContext({window,document,URLSearchParams,location:{hash:''},history:{replaceState(){}}});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js','archive/common-search-aliases.js','archive-catalog.js','archive-view.js'])vm.runInContext(read(f),ctx);
for(const f of ['archive/dictionary-only/index.js','dictionary-only.js'])if(fs.existsSync(path.join(root,f)))vm.runInContext(read(f),ctx);
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx);
async function nav(hash){ctx.location.hash=hash;nodes.get('#catalog-query')?.value; nodes.set('#catalog-query',Object.assign(node(),{value:new URLSearchParams(hash.split('?')[1]).get('q')||''}));await vm.runInContext('renderRoute()',ctx);return main.innerHTML}
(async()=>{
 const unavailable='archive/dictionary-only/'+window.ZimaiDictionaryIndex['刁'][1]+'.js';
 failures.add(unavailable);
 assert.match(await nav('#/dictionary/5201'), /辞典释义暂时无法载入/);
 assert.equal(attempts.get('archive/index.js'),undefined,'direct dictionary route independent of historical archive');
 assert.match(await nav('#/dictionary/5201'), /辞典原文/);
 assert.equal(document.title,'刁 · 字脉');
 const deferredHead=Object.keys(window.ZimaiDictionaryIndex).find(h=>window.ZimaiDictionaryIndex[h][1]!==window.ZimaiDictionaryIndex['刁'][1]);
 const deferredFile='archive/dictionary-only/'+window.ZimaiDictionaryIndex[deferredHead][1]+'.js';
 holds.set(deferredFile,null);
 const pending=nav('#/dictionary/'+deferredHead.codePointAt(0).toString(16));
 await nav('#/dictionary/5201');
 const snapshot=main.innerHTML;
 holds.get(deferredFile)();await pending;
 assert.equal(main.innerHTML,snapshot,'stale dictionary completion cannot overwrite a newer route');
 assert.equal(document.title,'刁 · 字脉');
 assert.equal(attempts.get(unavailable),2,'dictionary shard retry');
 await nav('#/catalog?q=刁');
 assert.match(nodes.get('.catalog-results').innerHTML,/href="#\/dictionary\/5201"/,'dictionary-only exact result appears in real catalog');
 const detail=await nav('#/dictionary/5201');
 assert.match(detail,/辞典释义/);assert.match(detail,/重編國語辭典修訂本/);assert.match(detail,/CC BY-ND 3\.0/);
 assert.doesNotMatch(detail,/古义白话释读|甲骨文|字形材料|白话释义待补|meaning-canvas/);
 await nav('#/catalog?q=刁&period='+encodeURIComponent('甲骨文'));assert.doesNotMatch(nodes.get('.catalog-results').innerHTML,/href="#\/dictionary\//);
 nodes.set('#period-filter',node());
 await nav('#/catalog?q=亿');assert.doesNotMatch(nodes.get('.catalog-results').innerHTML,/href="#\/dictionary\//);
 await nav('#/catalog?q=水');assert.doesNotMatch(nodes.get('.catalog-results').innerHTML,/href="#\/dictionary\//);
 await nav('#/catalog?q=刁刁');assert.doesNotMatch(nodes.get('.catalog-results').innerHTML,/href="#\/dictionary\//);
 assert.match(await nav('#/dictionary/deadbeef'), /找不到/);
 const manifest=window.ZimaiDictionaryIndex, catalog=window.ZimaiArchive.data, curated=window.ANCIENT_ENTRIES;
 let count=0,exact=0,mapped=0,sourceRows=0;
 for(const [head,[sourceHead,chunk]] of Object.entries(manifest)){
   const record=window.ZimaiDictionaryOnly.lookup(head,catalog,curated);
   if(!record) continue; // later additions supersede the dictionary card at runtime
   assert.equal(record.sourceHead,sourceHead);
   // actual catalog card and document route on every currently eligible head.
   ctx.dictionaryRecord=record;
   const card=vm.runInContext('dictionaryCard(dictionaryRecord)',ctx);
   assert.match(card,new RegExp('#/dictionary/'+record.id));
   const html=await nav('#/dictionary/'+record.id);
   assert.match(html,/辞典原文/);
   assert.match(html,/CC BY-ND 3\.0/);
   const rows=window.ZimaiDictionaryRows[chunk][sourceHead];
   assert.ok(rows.length&&rows.every(r=>r.length===18&&r[0]===sourceHead));
   for(const r of rows){ctx.raw=r[15];const escaped=vm.runInContext('escapeHtml(raw)',ctx);assert.ok(html.includes(escaped),head+' full original definition');}
   count++;sourceRows+=rows.length;if(head===sourceHead)exact++;else mapped++;
 }
 assert.ok(count>=500);
 const synthetic={...catalog,byId:new Map(catalog.byId)};
 synthetic.byId.set('u5201',{id:'u5201',title:'刁'});
 assert.equal(window.ZimaiDictionaryOnly.lookup('刁',synthetic,curated),undefined);
 assert.equal(window.ZimaiDictionaryOnly.lookup('刁',catalog,[...curated,{title:'刁',kind:'entry',relations:[]}]),undefined);
 const mappedExample=Object.entries(manifest).find(([h,[t]])=>h!==t);
 const hm=mappedExample[0];
 await nav('#/catalog?q='+encodeURIComponent(hm));
 assert.match(nodes.get('.catalog-results').innerHTML,/对应繁体/);
 console.log(JSON.stringify({count,exact,mapped,sourceRows}));

 console.log('PASS dictionary-only catalog and direct route; original exact heads, invalid requests and no fake historical data');
})().catch(e=>{console.error(e);process.exitCode=1});
