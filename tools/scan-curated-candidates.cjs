'use strict';
// Inventory only: an archive candidate still needs historical/source and
// visual review. It is NOT an approved or completed animation count.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
if(!process.argv[2])throw Error('Usage: node tools/scan-curated-candidates.cjs SOURCE_DIRECTORY [output.json]');
const source=path.resolve(process.argv[2]),baseline=JSON.parse(fs.readFileSync(path.join(source,'baseline.json'),'utf8'));
const w={},ctx=vm.createContext({window:w});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['archive/index.js','archive/witness-fonts.js','entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js'])load(f);
for(const f of fs.readdirSync(path.join(root,'archive/shards')).filter(f=>f.endsWith('.js')))load('archive/shards/'+f);
const index=new Map(w.ZimaiArchiveIndex.rows.map(r=>[r[0],r]));
const approved=new Set(baseline.approvedAnimationHeads);
const candidates=[];
for(const r of baseline.rows){
 if(approved.has(r.h))continue;
 for(const head of [...new Set([r.h,...r.alt])]){
  const row=index.get(head);
  if(!row||row[3]!==15)continue; // [3] periods bit mask; [4] witness count
  const stage=[[],[],[],[]];
  for(const x of w.ZimaiArchiveShards[row[5]]?.[head]??[]){
   const slot=w.ZimaiWitnessFonts[head]?.[x[0]];
   const raw=x[7]&&fs.existsSync(path.join(root,x[7]))?x[7]:null;
   if(Number.isInteger(slot)||raw)stage[x[1]].push({id:x[0],label:x[2],number:x[3],era:x[4],slot:slot??null,raw,source:x[6]});
  }
  if(stage.some(s=>!s.length))continue;
  candidates.push({standard:r.h,head,shard:row[5],ambiguous:r.ambiguous&&head!==r.h,stage});
 }
}
assert.ok(candidates.every(r=>r.stage.length===4&&r.stage.every(s=>s.length)));
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(candidates,null,2)+'\n');
console.log('Inventory:',candidates.length,'candidate head associations with at least one usable source path or font slot per stage; independent reading, provenance and scene quality still required.');
console.log(candidates.map(r=>r.standard+(r.head===r.standard?'':r.head)+(r.ambiguous?'?':'')).join(' '));
