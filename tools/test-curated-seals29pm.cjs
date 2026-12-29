'use strict';
const fs=require('fs'),assert=require('node:assert/strict'),crypto=require('crypto'),path=require('path');const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts'])require(path.join(root,f+'.js'));
const ids=['two-standing','earthly-third','ritual-seat','open-birdnet','mountain-valley'];
for(const id of ids){const e=window.ANCIENT_ENTRIES.find(e=>e.id===id);assert.ok(e,id+' full original style course');assert.equal(e.frames.length,5);assert.equal(e.witnesses.length,4);assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.ok(e.frames[0].shapeMarks.boxes.length);assert.equal(e.examples[0].frame,4);}
const records={...JSON.parse(read('assets/glyphs/batch/curated-seals29pm-sources.json')).records,...JSON.parse(read('assets/glyphs/batch/curated-seals29pm-print-sources.json')).records};
for(const [key,r] of Object.entries(records)){
 const g=window.ANCIENT_GLYPHS[key];assert.equal(g.url,r.sourceUrl);assert.equal(g.image,r.image);assert.equal(hash(read(g.image)),r.sha256);
 if(r.witnessId){require(path.join(root,'archive/shards',r.chunk+'.js'));const row=window.ZimaiArchiveShards[r.chunk][r.character].find(x=>x[0]===r.witnessId);assert.equal(row[1],r.period);assert.equal(row[6],g.url);assert.equal(window.ZimaiWitnessFonts[r.character][r.witnessId],r.slot);assert.equal(hash(read(r.font)),r.fontSha256);}
 else {assert.equal(r.license,'PDM-1.0');assert.equal(g.witnessId,undefined);assert.equal(hash(read(r.rawImage)),r.rawSha256);}
}
console.log('PASS exact four-script witnesses, curated routes and original autoplay');
