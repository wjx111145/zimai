'use strict';
const assert=require('node:assert/strict');
const {collect}=require('./scan-curated-variant-gaps.cjs');
const mk=(id,period,label='ref',number='n')=>[id,period,label,number,'','','same-url'];
const heads=new Map([['甲',[mk('o',0),mk('b',1),mk('l',3)]],['亻',[mk('o',0),mk('b',1),mk('s',2)]],['丙',[mk('o',0),mk('s2',2)]],['丁',[mk('o',0,'different'),mk('b',1),mk('s3',2)]]]);
const slots={'甲':{o:0,b:1,l:0},'亻':{o:0,b:1,s:0},'丙':{o:0,s2:2},'丁':{o:0,b:0,s3:1}};
const gaps=[{standard:'甲',associations:[{head:'甲',usable:11}]}];
const out=collect(gaps,heads,slots);
assert.equal(out.length,1);
assert.equal(out[0].variant,'亻');
assert.deepEqual(out[0].shared,['o','b']);
assert.equal(out[0].available[0].id,'s');
console.log('PASS source-matched candidates only, requiring two distinct shared witnesses');
const actual=require('./scan-curated-variant-gaps.cjs').loadArchive();
const actualRows=['京','厚','春'].map(head=>({standard:head,associations:[{head,usable:11}]}));
const actualOut=collect(actualRows,actual.byHead,actual.slots);
for(const [head,variant,id] of [['京','𢂋','seal-27_4EAC'],['厚','𠪋','seal-27_539A'],['春','萅','seal-27_6625']])
 assert.ok(actualOut.some(r=>r.head===head&&r.variant===variant&&r.available.some(a=>a.id===id)),head);
console.log('PASS actual archive candidate links for 京 厚 春; each still requires independent philological validation');
