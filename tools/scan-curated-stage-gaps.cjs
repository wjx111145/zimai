'use strict';
// Audit source gaps, not course coverage. One best single unambiguous archive
// head per unapproved Level-1 character; no combining unrelated head stages.
// A usable glyph path or font slot is only a candidate, not historical approval.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
if(!process.argv[2])throw Error('Usage: node tools/scan-curated-stage-gaps.cjs SOURCE_DIRECTORY [output.json]');
const baseline=JSON.parse(fs.readFileSync(path.join(process.argv[2],'baseline.json'),'utf8'));
const w={},ctx=vm.createContext({window:w});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['archive/index.js','archive/witness-fonts.js'])load(f);
for(const f of fs.readdirSync(path.join(root,'archive/shards')).filter(f=>f.endsWith('.js')))load('archive/shards/'+f);
const index=new Map(w.ZimaiArchiveIndex.rows.map(r=>[r[0],r]));
const approved=new Set(baseline.approvedAnimationHeads), result=[], byMask={}, noArchive=[];
for(const r of baseline.rows){if(approved.has(r.h))continue;
 let associations=[];
 for(const head of new Set([r.h,...(!r.ambiguous?r.alt:[])])){
  const row=index.get(head); if(!row)continue;
  const stage=[[],[],[],[]];for(const x of w.ZimaiArchiveShards[row[5]]?.[head]??[]){
   const slot=w.ZimaiWitnessFonts[head]?.[x[0]],raw=x[7]&&fs.existsSync(path.join(root,x[7]))?x[7]:null;
   if(Number.isInteger(slot)||raw)stage[x[1]].push({id:x[0],label:x[2],number:x[3],era:x[4],slot:slot??null,raw,source:x[6]});
  }
  const usable=stage.reduce((m,a,i)=>m|(a.length?1<<i:0),0);
  associations.push({head,shard:row[5],indexedMask:row[3],usable,stage});
 }
 if(!associations.length){noArchive.push(r.h);continue}
 const pop=n=>n.toString(2).replace(/0/g,'').length;
 associations.sort((a,b)=>pop(b.usable)-pop(a.usable)||Number(b.head===r.h)-Number(a.head===r.h));
 const mask=associations[0].usable;
 (byMask[mask]??=[]).push(r.h);result.push({standard:r.h,associations});
}
console.log('Distinct non-approved Level1 characters, maximum number of usable stages from one unambiguous candidate',Object.fromEntries(Object.entries(byMask).map(([k,v])=>[k,v.length])),'no archive',noArchive.length);
assert.equal(Object.values(byMask).reduce((n,a)=>n+a.length,0)+noArchive.length+approved.size,3500);
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify({byMask,noArchive,result},null,2)+'\n');
for(const mask of [11,13,14,7])console.log(mask,byMask[mask].length,byMask[mask].join(''));
