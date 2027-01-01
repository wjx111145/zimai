'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w,document:{createElement(){return {remove(){}}},head:{append(tag){try{load(tag.src);tag.onload()}catch(e){tag.onerror()}}}}});
function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f})}
for(const f of ['archive/dictionary-only/index.js','archive/dictionary-xref/index.js','archive/dictionary-learner/index.js','archive/dictionary-bilingual/index.js','archive/dictionary-classical/index.js','archive/dictionary-word/index.js','dictionary-only.js'])load(f);
const wanted='玛垃茉玻蚪菠蚯啤徘葡雳鹉瑙蜈蜘馒瘩蝴蝌螃窿',catalog={byId:new Map(),searchable:[]};
(async()=>{
 assert.ok(w.ZimaiDictionaryOnly.lookup('茉',catalog,[])?.wordReference,'茉 needs a separate word reference');
 for(const h of wanted){
  const record=w.ZimaiDictionaryOnly.lookup(h,catalog,[]);
  assert.ok(record?.wordReference,h);assert.equal(record.head,h);
  assert.ok(!record.classical&&!record.bilingual);
  assert.ok(!w.ZimaiDictionaryClassicalIndex[h],h+' does not count as independent classical entry');
  assert.equal(w.ZimaiDictionaryOnly.fromRoute(record.id).head,h);
  assert.equal(w.ZimaiDictionaryOnly.lookup(h,{byId:new Map([['u'+record.id,{}]]),searchable:[]},[]),undefined);
  assert.equal(w.ZimaiDictionaryOnly.lookup(h,catalog,[{title:h,relations:[]}]),undefined);
  const data=await w.ZimaiDictionaryOnly.rows(record);
  assert.ok(data.words.length&&data.words.every(row=>row.word.includes(h)&&row.gloss&&row.reading&&row.url.startsWith('https://dict.revised.moe.edu.tw/dictView.jsp?ID=')));
  for(const row of data.words){assert.ok(w.ZimaiDictionaryOnly.lookup(row.word,catalog,[])?.wordReference,row.word);if(row.traditional)assert.ok(w.ZimaiDictionaryOnly.lookup(row.traditional,catalog,[])?.wordReference)}
 }
 const beer=await w.ZimaiDictionaryOnly.rows(w.ZimaiDictionaryOnly.lookup('啤',catalog,[]));
 assert.ok(beer.regional?.some(r=>r.reading==='be1'&&r.region==='粤语'&&r.sources.some(s=>s.url.includes('hkqf.gov.hk'))));
 assert.ok(w.ZimaiDictionaryOnly.lookup('徊',catalog,[]).classical);
 assert.equal(w.ZimaiDictionaryOnly.lookup('无关词',catalog,[]),undefined);
 assert.equal(w.ZimaiDictionaryOnly.lookup('蝴蝶花',catalog,[]),undefined);
 w.ZimaiDictionaryClassicalIndex['茉']=['茉','h00'];
 assert.ok(w.ZimaiDictionaryOnly.lookup('茉',catalog,[]).classical);
 assert.equal(w.ZimaiDictionaryOnly.lookup('茉莉',catalog,[]),undefined);
 console.log('PASS 21 exact-head word references, full words, source links, existing priority and dialect boundary');
})().catch(e=>{console.error(e);process.exitCode=1});
