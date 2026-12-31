'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),w={},c=vm.createContext({window:w});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','meaning-scene-catalog.js','meaning-scenes-body.js','archive/shards/c022.js','archive/witness-fonts.js','evidence-catalog.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c);
const e=w.ANCIENT_ENTRIES.find(o=>o.id==='child-study');assert.ok(e);assert.equal(e.title,'童');assert.equal(e.frames.length,5);assert.equal(e.frames.at(-1).display,'君童齔好學');assert.equal(w.AncientMeaningCatalog.get(e.id).phase,'文例示意');
const {records}=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-tong31-sources.json'),'utf8'));
for(let i=0;i<4;i++){const k=e.frames[i].glyph,r=records[k],g=w.ANCIENT_GLYPHS[k],row=w.ZimaiArchiveShards.c022['童'].find(x=>x[0]===r.witnessId);assert.equal(row[1],i);assert.equal(r.character,'童');assert.equal(g.url,row[6]);assert.equal(r.slot,w.ZimaiWitnessFonts['童'][r.witnessId]);assert.equal(r.sha256,crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'));if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);}
assert.equal(records['child-study-oracle'].witnessId,'oracle-44_E2D5');assert.equal(records['child-study-bronze'].witnessId,'bronze-31_EC92');assert.equal(records['child-study-clerical'].witnessId,'clerical-91_EF1A');
assert.equal(w.AncientEvidenceCatalog.validate([e],w.ANCIENT_GLYPHS).length,0);
console.log('PASS 童 named exact witnesses and distinct later child-learning scene.');
