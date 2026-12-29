'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f})}
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c027.js','archive/witness-fonts.js','evidence-catalog.js'])load(f);
const id='ritual-recommend',e=window.ANCIENT_ENTRIES.find(e=>e.id===id);
assert.ok(e,'薦 needs full authentic four-script course');
assert.equal(e.title,'薦');assert.equal(e.frames.length,5);assert.equal(e.meanings[0].searchMatch.terms[0],'荐');assert.ok(!e.aliases.includes('荐'));assert.equal(e.frames.at(-1).display,e.examples[0].text);
assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
assert.ok(e.frames[0].shapeMarks.boxes.length>=2);
const p=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-obimd29-sources.json'),'utf8'));
const sha=(f)=>crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
 const key=id+'-'+script,g=window.ANCIENT_GLYPHS[key],r=p.records[key];assert.equal(g.image,r.image);assert.equal(sha(g.image),r.sha256);assert.equal(e.frames[i].glyph,key);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 if(i){const row=window.ZimaiArchiveShards.c027['薦'].find(x=>x[0]===r.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(window.ZimaiWitnessFonts['薦'][row[0]],r.slot)}
 else{assert.equal(r.sourceRecord,'H35906');assert.deepEqual(r.bbox,[267,42,59,71]);assert.deepEqual(r.crop,[263,38,331,117]);assert.equal(r.label,'xdjmj3ywdf');assert.equal(r.license,'CC-BY-4.0');assert.equal(sha(r.rawCrop),'184df2818a05dc02d1b427be9cbfc537c6835b722fa47bf08cdd43df82f20e66');assert.equal(sha(r.facsimile),'1dee60566761b24d92b22a373afe79d206c77aee15eb1c3e345cfa4883c38821');assert.equal(sha(r.inkImage),'013bf1244c83f58d7032473f688fdb67437006206725b06c6d38f07460fe7129');assert.ok(fs.readFileSync(path.join(root,r.image),'utf8').includes(fs.readFileSync(path.join(root,r.inkImage)).toString('base64')));assert.ok(!g.witnessId);assert.ok(g.source.includes('专家摹本'))}
}
assert.equal(window.AncientEvidenceCatalog.validate([e],window.ANCIENT_GLYPHS).length,0);
console.log('PASS full four-script 薦 course and four independently matched glyph sources; original facsimile, crop and ink hashes');
load('archive/shards/c033.js');
const tao=window.ANCIENT_ENTRIES.find(e=>e.id==='dig-earth-caves');
assert.ok(tao,'陶 needs a complete course tied to exact 合5788');
assert.equal(tao.title,'陶');assert.equal(tao.frames.length,5);assert.equal(tao.examples[0].text,'陶復陶穴，未有家室');
assert.equal(window.AncientMeaningCatalog.get(tao.id).glyph,tao.id+'-oracle');assert.equal(typeof window.ANCIENT_MEANING_SCENES[tao.id].drawSubject,'function');
for(const [i,script] of ['oracle','bronze','seal','clerical'].entries()){
 const key=tao.id+'-'+script,g=window.ANCIENT_GLYPHS[key],r=p.records[key];assert.equal(g.image,r.image);assert.equal(sha(g.image),r.sha256);assert.equal(tao.frames[i].glyph,key);if(i)assert.equal(tao.frames[i].compareWith,tao.frames[i-1].glyph);
 if(i){const row=window.ZimaiArchiveShards.c033['陶'].find(x=>x[0]===r.witnessId);assert.equal(row[1],i);assert.equal(row[6],g.url);assert.equal(window.ZimaiWitnessFonts['陶'][row[0]],r.slot)}
 else{assert.equal(r.sourceRecord,'H5788');assert.deepEqual(r.bbox,[373,477,73,187]);assert.deepEqual(r.crop,[369,473,450,668]);assert.equal(r.label,'du1603bntk');assert.equal(r.license,'CC-BY-4.0');assert.equal(sha(r.rawCrop),'9472650af5c6cea5a8a67f3bf7cb794fea25a6a423688f6bb94be08c17962d98');assert.equal(sha(r.facsimile),'71a0f2b455ab1c433345e422fb255d1b54d6c033c94d3e3d39048e5332e1573e');assert.equal(sha(r.inkImage),'ce5a2efd337840bde9f68889c50a1d7571397c5ddeca9e58febcc77a0347806f');assert.ok(fs.readFileSync(path.join(root,r.image),'utf8').includes(fs.readFileSync(path.join(root,r.inkImage)).toString('base64')));assert.ok(!g.witnessId);assert.ok(g.source.includes('专家摹本'))}
}
assert.equal(window.AncientEvidenceCatalog.validate([tao],window.ANCIENT_GLYPHS).length,0);
console.log('PASS full 陶 course from exact 合5788 source independently identified by CUHK, three archive font witnesses and cited 《诗经》');
