'use strict';
// Cross-check the exact selected archive row, source link and actual image
// availability for every curated four-stage lesson that cites witness IDs.
// Earlier hand-authored courses have their own source-specific tests.
const fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
for(const f of ['archive/index.js','archive/witness-fonts.js','entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js'])load(f);
for(const f of fs.readdirSync(path.join(root,'archive/shards')).filter(f=>f.endsWith('.js')))load('archive/shards/'+f);
const byHead=new Map();
for(const s of Object.values(w.ZimaiArchiveShards))for(const [h,rows] of Object.entries(s))byHead.set(h,rows);
const periods=['甲骨文','金文','小篆','隶书'],entries=w.ANCIENT_ENTRIES;
assert.equal(new Set(entries.map(e=>e.id)).size,entries.length,'unique curated entry IDs');
// A named archival row can have no loaded font slot yet. Accept only a separately
// pinned original SVG, explicitly rechecked against an independent named facsimile.
const external=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-nong31-sources.json'),'utf8')).records['jade-play-oracle'];
function independentlyChecked(e,g,h,r){
 if(e.id!=='jade-play'||h!=='弄'||r[0]!=='oracle-41_ECFC'||r[3]!=='合18189'||r[7]||r[8]!=='CC0-1.0')return false;
 return external.witnessId===r[0]&&external.sourceUrl===r[6]&&external.image===g.image&&
   external.upstreamRef==='4c8dd2fe9ecb23bc6bd0c67a7cd55002e78bc836'&&
   external.independentWitness.endsWith('15280-n4687-oracle-bone.pdf#page=120')&&
   external.sha256==='4b40f75bc8175efa3776bfffdedcd4a680cd43fb755510c4a55d10c67fd67caf'&&
   crypto.createHash('sha256').update(fs.readFileSync(path.join(root,g.image))).digest('hex')===external.sha256;
}
let lessons=0,witnesses=0;
for(const e of entries){
 const glyphs=(e.witnesses||[]).map(k=>w.ANCIENT_GLYPHS[k]);
 if(glyphs.length!==4||glyphs.some(g=>!g?.witnessId))continue;
 const heads=[e.title,...(e.relations||[]).map(r=>{
   if(r.archiveHead!==undefined){assert.ok(/^\p{Script=Han}$/u.test(r.archiveHead)&&r.label.includes(r.archiveHead)&&e.sources.some(s=>s.id===r.sourceId),e.id+' explicit historical source head');return r.archiveHead;}
   return r.label;
 }).filter(h=>/^\p{Script=Han}$/u.test(h))];
 for(let i=0;i<periods.length;i++){
   const g=glyphs[i],candidates=heads.flatMap(h=>(byHead.get(h)||[]).filter(r=>r[0]===g.witnessId&&r[1]===i).map(r=>({h,r})));
   assert.equal(g.period,periods[i],e.id+' selected period');
   assert.ok(fs.existsSync(path.join(root,g.image)),e.id+' source image path');
   assert.ok(candidates.some(({h,r})=>r[6]===g.url&&(r[7]===g.image||Number.isInteger(w.ZimaiWitnessFonts[h]?.[r[0]])||independentlyChecked(e,g,h,r))),e.id+' exact archive head, witness ID, source and visual path/slot: '+g.witnessId);
   witnesses++;
 }
 const source=new Set(e.sources.map(s=>s.id));
 assert.equal(source.size,e.sources.length,e.id+' unique source IDs');
 assert.equal(new Set(e.frames.map(f=>f.id)).size,e.frames.length,e.id+' unique frame IDs');
 for(const f of e.frames)for(const id of f.sourceIds??[])assert.ok(source.has(id),e.id+' frame source '+id);
 const scene=w.AncientMeaningCatalog.get(e.id);
 if(scene?.sourceId)assert.ok(source.has(scene.sourceId),e.id+' opener source');
 lessons++;
}
console.log('PASS',witnesses,'exact selected archive witnesses in',lessons,'four-stage courses, including declared source-head relations');
