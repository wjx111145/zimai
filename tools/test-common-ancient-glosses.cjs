'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const root=path.resolve(__dirname,'..'),context=vm.createContext({window:{},document:{createElement:()=>({remove(){}}),head:{append(tag){if(!fs.existsSync(path.join(root,tag.src)))return tag.onerror(); load(tag.src);tag.onload();}}}});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});
for(const f of ['archive/index.js','archive-catalog.js','archive-view.js'])load(f);
const w=context.window;
(async()=>{
 const counterpartHeads='丽师齐纯纲转备细挤虽载钳铅鸿祸雏寝';
 for(const h of '亏与从号圣达极医邮忧垒胶离万慷秆'+counterpartHeads+'币柠乡内户册污秃饮兑录栅叙举黄'){
  const row=w.ZimaiArchiveIndex.rows.find(r=>r[0]===h);
  assert.ok(row,h);
  const e={id:'u'+h.codePointAt(0).toString(16),title:h,chunk:row[5]};
  const d=await w.ZimaiArchive.definitions(e);
  assert.equal(d.historicalGlossStatus,'present',h);
  assert.ok(d.historicalGlosses.every(g=>g.source.url.startsWith('https://')),h);
  const html=w.ZimaiArchiveView.entry(e,[],{definitions:d});
  assert.match(html,/古义白话释读/,h);assert.doesNotMatch(html,/白话释义待补/,h);
  if(counterpartHeads.includes(h))assert.match(d.historicalGlosses[0].source.label,/繁体「.+」条/,h);
  if('币柠'.includes(h))assert.match(d.historicalGlosses[0].source.section,/据互见字/);
  if(h==='秆')assert.ok(d.historicalGlosses.some(g=>g.source.text.includes('秆，槀也。')&&g.text.includes('茎')),h+' must explain the head rather than 秉');
 }
 console.log('PASS 48 exact Level 1 archive heads render source-linked historical glosses');
})().catch(e=>{console.error(e);process.exitCode=1;});
