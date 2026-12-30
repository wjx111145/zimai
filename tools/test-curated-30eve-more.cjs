'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts'])require(path.join(root,f+'.js'));
const ids=['cooperative-lift','linked-hook'];
const records=JSON.parse(read('assets/glyphs/batch/curated-30eve-more-sources.json')).records;
for(const id of ids){
 const e=window.ANCIENT_ENTRIES.find(e=>e.id===id);assert.ok(e);
 assert.equal(e.frames.length,5);assert.equal(e.witnesses.length,4);assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(e.frames[0].shapeMarks.boxes.length,2);
 assert.ok(e.frames.at(-1).citations.length);
 for(const [i,s] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+s,r=records[key],g=window.ANCIENT_GLYPHS[key];
  assert.equal(e.frames[i].glyph,key);assert.equal(g.image,r.image);assert.equal(g.url,r.sourceUrl);assert.equal(sha(read(g.image)),r.sha256);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  if(r.witnessId){
   const shard=window.ZimaiArchiveIndex.rows.find(x=>x[0]===r.character)[5];require(path.join(root,'archive/shards',shard+'.js'));
   const row=window.ZimaiArchiveShards[shard][r.character].find(x=>x[0]===r.witnessId);assert.equal(row[1],r.period);assert.equal(row[6],g.url);
   assert.equal(window.ZimaiWitnessFonts[r.character][r.witnessId],r.slot);assert.equal(sha(read(r.font)),r.fontSha256);
  }else{
   assert.equal(r.license,'PDM-1.0');assert.equal(sha(read(r.rawImage)),r.rawSha256);assert.equal(r.pdfPage,id==='cooperative-lift'?10:3);assert.equal(r.components,2);
  }
  if(r.character!==e.title)assert.ok(e.relations.some(x=>x.type==='繁体'&&x.label===r.character));
 }
}
console.log('PASS 興、句 four historical scripts, exact source records and independently verified positive seals');
