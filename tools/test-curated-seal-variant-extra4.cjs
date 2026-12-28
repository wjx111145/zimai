'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..'),w={},ctx=vm.createContext({window:w});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/index.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const rows=[['record','史','㕜','史'],['clear','乍','𠆦','乍'],['farm','農','䢉','农'],['buy','買','𧵽','买'],['feast','鄉','𨞰','鄉'],['guard','衛','䘙','卫'],['clerk','吏','叓','吏']];
for(const [n,h,v,title] of rows){const id='sealextra-'+n,e=w.ANCIENT_ENTRIES.find(e=>e.id===id);assert.equal(e.title,title);assert.equal(e.frames.length,5);assert.equal(e.examples[0].frame,4);assert.equal(typeof w.ANCIENT_MEANING_SCENES[id].drawSubject,'function');assert.equal(e.relations.find(r=>r.label===v).type,'异体');assert.ok(e.sources.find(s=>s.id==='variant').url.startsWith('https://'));
const head=w.ZimaiArchiveIndex.rows.find(r=>r[0]===h),alt=w.ZimaiArchiveIndex.rows.find(r=>r[0]===v);for(const chunk of new Set([head[5],alt[5]]))load('archive/shards/'+chunk+'.js');
const primary=w.ZimaiArchiveShards[head[5]][h],variant=w.ZimaiArchiveShards[alt[5]][v];assert.ok(primary.filter(r=>variant.some(a=>a[0]===r[0])).length>=2);
for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){const g=w.ANCIENT_GLYPHS[id+'-'+p],char=i===2?v:h,row=(i===2?variant:primary).find(r=>r[0]===g.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.ok(Number.isInteger(w.ZimaiWitnessFonts[char][row[0]]));assert.ok(fs.existsSync(path.join(root,g.image)));if(i===2){assert.equal(row[0],'seal-27_'+h.codePointAt(0).toString(16).toUpperCase());assert.ok(e.frames[i].sourceIds.includes('variant'));assert.equal(primary.some(r=>r[0]===row[0]),false);}}
}
assert.equal(w.AncientEvidenceCatalog.validate(w.ANCIENT_ENTRIES,w.ANCIENT_GLYPHS).length,0);
console.log('PASS 28 exact witnesses, declared variant and traditional heads, original 正篆');
