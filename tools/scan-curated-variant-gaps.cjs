'use strict';
// Candidate research only. Shared witness IDs are a lead, NOT a determination
// that two heads have the same meaning. Never merge archive routes automatically.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const witnessKey=r=>JSON.stringify([r[0],r[1],r[2],r[3]]);
function collect(rows,byHead,slots){
  const index=new Map(),out=[];
  for(const [head,witnesses] of byHead)for(const r of witnesses){
    if(!Number.isInteger(slots[head]?.[r[0]]))continue;
    const key=witnessKey(r),list=index.get(key)||[];
    list.push(head);index.set(key,list);
  }
  for(const item of rows)for(const a of item.associations){
    if(![7,11,13,14].includes(a.usable))continue;
    const missing=[0,1,2,3].find(i=>!(a.usable&(1<<i))),candidates=new Map();
    for(const r of byHead.get(a.head)||[]){
      if(!Number.isInteger(slots[a.head]?.[r[0]]))continue;
      for(const head of index.get(witnessKey(r))||[]){
        if(head===a.head)continue;
        const ids=candidates.get(head)||new Set();
        ids.add(r[0]);candidates.set(head,ids);
      }
    }
    for(const [variant,shared] of candidates){
      if(shared.size<2)continue;
      const available=(byHead.get(variant)||[]).filter(r=>r[1]===missing&&Number.isInteger(slots[variant]?.[r[0]])).map(r=>({id:r[0],label:r[2],number:r[3],url:r[6],slot:slots[variant][r[0]]}));
      if(available.length)out.push({standard:item.standard,head:a.head,stage:missing,variant,shared:[...shared],available});
    }
  }
  return out;
}
function loadArchive(root=path.resolve(__dirname,'..')){
  const w={},ctx=vm.createContext({window:w});
  for(const f of ['archive/index.js','archive/witness-fonts.js',...fs.readdirSync(path.join(root,'archive/shards')).filter(f=>f.endsWith('.js')).map(f=>'archive/shards/'+f)])
    vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
  return {byHead:new Map(Object.values(w.ZimaiArchiveShards).flatMap(s=>Object.entries(s))),slots:w.ZimaiWitnessFonts};
}
if(require.main===module){
  if(!process.argv[2])throw Error('Usage: node tools/scan-curated-variant-gaps.cjs STAGE_GAPS_JSON [output.json]');
  const {byHead,slots}=loadArchive(),gaps=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
  const out=collect(gaps.result,byHead,slots);
  console.log('Candidate variant associations:',out.length,'distinct standard characters:',new Set(out.map(x=>x.standard)).size,'(not confirmed variants or finished animation counts)');
  if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(out,null,2)+'\n');
}
module.exports={collect,loadArchive};
