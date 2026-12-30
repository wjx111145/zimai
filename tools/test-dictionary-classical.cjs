'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const w={},c=vm.createContext({window:w,document:{createElement(){return {remove(){}}},head:{append(tag){try{load(tag.src);tag.onload()}catch(e){tag.onerror()}}}}});
const load=f=>vm.runInContext(read(f),c,{filename:f});
for(const f of ['archive/dictionary-only/index.js','archive/dictionary-xref/index.js','archive/dictionary-learner/index.js','archive/dictionary-bilingual/index.js','dictionary-only.js'])load(f);
const wanted='斌狰肛羚凰榴渤鹃芦';
assert.ok(fs.existsSync(path.join(root,'archive/dictionary-classical/index.js')),'source-backed classical dictionary index exists');
load('archive/dictionary-classical/index.js');
(async()=>{
 assert.deepEqual(Object.keys(w.ZimaiDictionaryClassicalIndex).sort(),[...wanted].sort());
 const catalog={byId:new Map(),searchable:[]};
 for(const h of wanted){
   const record=w.ZimaiDictionaryOnly.lookup(h,catalog,[]);
   assert.ok(record?.classical,h+' new independent source entry');
   assert.equal(w.ZimaiDictionaryOnly.fromRoute(record.id).head,h);
   const rows=await w.ZimaiDictionaryOnly.rows(record);
   assert.ok(rows.glosses.some(x=>x[1]==='古义'),h);
   assert.ok(rows.sources.some(s=>s[2]&&s[3]==='公版古籍'),h+' text source');
   assert.ok(rows.sources.some(s=>s[1].startsWith('https://dict.variants.moe.edu.tw/')),h);
   assert.ok(rows.glosses.every(x=>x.length===3&&x.every(Boolean)));
   assert.equal(w.ZimaiDictionaryOnly.lookup(h,{byId:new Map([['u'+record.id,{}]]),searchable:[]},[]),undefined,h+' exact historical entry wins');
   assert.equal(w.ZimaiDictionaryOnly.lookup(h,catalog,[{title:h,relations:[]}]),undefined,h+' curated entry wins');
 }
 for(const h of '卤玛吩茉徊窿')assert.ok(!w.ZimaiDictionaryClassicalIndex[h],h+' unresolved or compound only');
 assert.ok(w.ZimaiDictionaryOnly.lookup('着',catalog,[]).bilingual);
 console.log('PASS 9 source-linked entries, lazily loaded, exact archive precedence, old CC-CEDICT route preserved');
})().catch(e=>{console.error(e);process.exitCode=1});
