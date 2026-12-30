'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/shards/c003','archive/witness-fonts'])require(path.join(root,f+'.js'));
const e=window.ANCIENT_ENTRIES.find(e=>e.id==='call-hu'),rec=JSON.parse(read('assets/glyphs/batch/curated-hu-seal30-sources.json')).records;
assert.ok(e);assert.equal(e.title,'乎');assert.equal(e.frames.length,5);assert.equal(e.witnesses.length,4);assert.equal(window.AncientMeaningCatalog.get(e.id).glyph,'call-hu-oracle');assert.ok(e.frames[0].shapeMarks.boxes.length===2);
for(const [k,r] of Object.entries(rec)){
 const g=window.ANCIENT_GLYPHS[k];assert.equal(g.url,r.sourceUrl);assert.equal(g.image,r.image);assert.equal(sha(read(g.image)),r.sha256);
 if(r.witnessId){const row=window.ZimaiArchiveShards.c003['乎'].find(x=>x[0]===r.witnessId);assert.equal(row[1],r.period);assert.equal(row[6],g.url);assert.equal(window.ZimaiWitnessFonts['乎'][r.witnessId],r.slot);assert.equal(sha(read(r.font)),r.fontSha256);}
 else{assert.equal(r.license,'PDM-1.0');assert.equal(g.witnessId,undefined);assert.equal(r.pdfPage,6);assert.equal(r.section,'卷五上·兮部');assert.equal(sha(read(r.rawImage)),r.rawSha256);}
}
assert.equal(rec['call-hu-oracle'].witnessId,'oracle-42_E455');assert.ok(!e.aliases.includes('呼'));assert.ok(e.relations.some(r=>r.label==='呼' && r.type==='后起字'));console.log('PASS 乎 true public-domain positive seal, exact archive witnesses and historical relation');
