'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..'),w={},ctx=vm.createContext({window:w});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/index.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const rows=[['two','二','弍',562],['five','五','𠄡',581],['lost','亡','亾',649],['sweet','甘','𤮺',28151],['right','右','𠮢',5384],['grow','生','𤯓',28196],['together','共','𦱹',2755],['light','光','灮',2425],['nose','自','𦣼',36691],['red','赤','烾',43476]];
for(const [n,h,v,moe] of rows){const id='sealextra-'+n,e=w.ANCIENT_ENTRIES.find(e=>e.id===id);assert.ok(e);assert.equal(e.title,h);assert.equal(e.frames.length,5);assert.equal(e.examples[0].frame,4);assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');assert.equal(e.relations.find(r=>r.label===v).type,'异体');assert.equal(e.sources.find(s=>s.id==='variant').url,'https://dict.variants.moe.edu.tw/dictView.jsp?ID='+moe);
const head=w.ZimaiArchiveIndex.rows.find(r=>r[0]===h),alt=w.ZimaiArchiveIndex.rows.find(r=>r[0]===v);for(const chunk of new Set([head[5],alt[5]]))load('archive/shards/'+chunk+'.js');
const primary=w.ZimaiArchiveShards[head[5]][h],variant=w.ZimaiArchiveShards[alt[5]][v];assert.ok(primary.filter(r=>variant.some(a=>a[0]===r[0])).length>=2);
for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){const g=w.ANCIENT_GLYPHS[id+'-'+p],char=i===2?v:h,row=(i===2?variant:primary).find(r=>r[0]===g.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.ok(Number.isInteger(w.ZimaiWitnessFonts[char][row[0]]));assert.ok(fs.existsSync(path.join(root,g.image)));if(i===2){assert.equal(row[0],'seal-27_'+h.codePointAt(0).toString(16).toUpperCase());assert.ok(e.frames[i].sourceIds.includes('variant'));assert.equal(primary.some(r=>r[0]===row[0]),false);}}
}
assert.equal(w.AncientEvidenceCatalog.validate(w.ANCIENT_ENTRIES,w.ANCIENT_GLYPHS).length,0);
console.log('PASS 40 exact witnesses, ten variant heads with explicit MOE identity, shared witness IDs and real 正篆');
