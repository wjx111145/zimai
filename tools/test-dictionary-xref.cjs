'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'), read=f=>fs.readFileSync(path.join(root,f),'utf8');
const nodes=new Map(), node=()=>({dataset:{},value:'',remove(){},focus(){},addEventListener(){},querySelector(s){if(s==='.meaning-canvas')return null;return nodes.get(s)??nodes.set(s,node()).get(s)},querySelectorAll(){return [node(),node()]}});
const main=node();main.contains=()=>false;
const window={addEventListener(){},scrollTo(){}}, document={querySelector:()=>main,querySelectorAll:()=>[],getElementById:node,createElement:node,head:{append(tag){queueMicrotask(()=>{try{if(tag.src)vm.runInContext(read(tag.src),ctx);tag.onload()}catch(e){tag.onerror()}})}}};
const ctx=vm.createContext({window,document,URLSearchParams,location:{hash:''},history:{replaceState(){}}});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js','archive/common-search-aliases.js','archive-catalog.js','archive-view.js','archive/dictionary-only/index.js','dictionary-only.js'])vm.runInContext(read(f),ctx);
if(fs.existsSync(path.join(root,'archive/dictionary-xref/index.js')))vm.runInContext(read('archive/dictionary-xref/index.js'),ctx);
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx);
async function nav(hash){ctx.location.hash=hash;nodes.set('#catalog-query',Object.assign(node(),{value:new URLSearchParams(hash.split('?')[1]).get('q')||''}));await vm.runInContext('renderRoute()',ctx);return main.innerHTML}
(async()=>{
 await nav('#/catalog?q=匀');
 assert.match(nodes.get('.catalog-results').innerHTML,/辞典互见.*勻/,'source explicit variant card, not automatic historical alias');
 const detail=await nav('#/dictionary/5300');
 assert.match(detail,/「勻」的異體字。/);
 assert.match(detail,/平均的/);
 assert.match(detail,/辞典互见/);
 assert.doesNotMatch(detail,/古义白话释读|字形材料/);
 assert.equal(document.title,'匀 · 字脉');
 const manifest=window.ZimaiDictionaryXrefIndex, catalog=window.ZimaiArchive.data, curated=window.ANCIENT_ENTRIES;
 const before=window.ZimaiDictionaryIndex;let count=0,sourceRows=0,targetRows=0;
 for(const [head,[target,chunk]] of Object.entries(manifest)){
   assert.ok(!before[head],'no duplicate ordinary dictionary source');
   const record=window.ZimaiDictionaryOnly.lookup(head,catalog,curated);
   if(!record)continue;
   assert.equal(record.reference,true);
   ctx.record=record;
   assert.match(vm.runInContext('dictionaryCard(record)',ctx),new RegExp('#/dictionary/'+record.id));
   const html=await nav('#/dictionary/'+record.id);
   const rows=window.ZimaiDictionaryXrefRows[chunk][head];
   assert.equal(rows[0][0],head);
   assert.match(rows[0][15],new RegExp('^(?:「'+target+'」的異體字。|同「'+target+'」。)$'));
   assert.ok(rows.slice(1).length&&rows.slice(1).every(r=>r.length===18&&r[0]===target));
   assert.ok(rows.slice(1).some(r=>/\[(?:名|動|形|副|介|代|助|連|歎|擬聲|詞|數|量|嘆|助詞|語助)\]/.test(r[15])));
   for(const row of rows){ctx.raw=row[15];assert.ok(html.includes(vm.runInContext('escapeHtml(raw)',ctx)),head+' full original row');assert.ok(html.includes(encodeURIComponent('='+row[0])),head+' original head source URL');}
   count++;sourceRows++;targetRows+=rows.length-1;
 }
 for(const h of '开历术当冲尽苏园别卤乓吩茉芦汹摆'){assert.ok(!manifest[h],h+' ambiguity or only compound reference excluded');}
 const fake={...catalog,byId:new Map(catalog.byId)};fake.byId.set('u5300',{id:'u5300',title:'匀'});
 assert.equal(window.ZimaiDictionaryOnly.lookup('匀',fake,curated),undefined);
 assert.equal(window.ZimaiDictionaryOnly.lookup('匀',catalog,[...curated,{title:'匀',kind:'entry',relations:[]}]),undefined);
 const aliases={...catalog,searchable:[...catalog.searchable,{lookupAliases:['匀']}]};
 assert.equal(window.ZimaiDictionaryOnly.lookup('匀',aliases,curated),undefined);
 console.log(JSON.stringify({count,sourceRows,targetRows}));
 console.log('PASS dictionary variant reference and full cited target text');
})().catch(e=>{console.error(e);process.exitCode=1});
