'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c021.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const id='auspicious-ram',e=window.ANCIENT_ENTRIES.find(e=>e.id===id),p=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-xiang30-sources.json'),'utf8'));assert.equal(e.title,'祥');assert.equal(e.frames.length,5);assert.equal(e.frames.at(-1).display,'季姜之祥器');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+script,g=window.ANCIENT_GLYPHS[key],r=p.records[key];assert.equal(g.image,r.image);assert.equal(sha(g.image),r.sha256);assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 if(i){const row=window.ZimaiArchiveShards.c021['祥'].find(x=>x[0]===r.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(window.ZimaiWitnessFonts['祥'][row[0]],r.slot)}
 else{assert.equal(r.sourceRecord,'H104');assert.deepEqual(r.bbox,[390,196,88,110]);assert.deepEqual(r.crop,[390,196,478,306]);assert.equal(r.label,'fzv0acj6pa');assert.equal(r.license,'CC-BY-4.0');assert.equal(sha(r.rawCrop),'be6bc71bf32ce399eef24c5808bcd446f13ec55690209e748511f90c05e88540');assert.equal(sha(r.facsimile),'7cfa92f3c2f3724e535c6611f203e3efbb74d0b765f0281a81df12a1bd9a159f');assert.equal(sha(r.inkImage),'7675f89058c8948c1313ae5554dfe4f94dfdcc5688df4118e93d307549e1dc7e');assert.ok(fs.readFileSync(path.join(root,r.image),'utf8').includes(fs.readFileSync(path.join(root,r.inkImage)).toString('base64')));assert.ok(!g.witnessId);assert.ok(g.source.includes('专家摹本'))}
}
assert.equal(window.AncientEvidenceCatalog.validate([e],window.ANCIENT_GLYPHS).length,0);
console.log('PASS 祥 full four-script course; independently corroborated H104 facsimile, three exact archive materials and cited 陳逆簠 excerpt');
