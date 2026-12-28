'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');global.window={};
for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts'])require(path.join(root,f+'.js'));
const expected=[['cloud-vapour','气'],['cinnabar-mine','丹'],['spindle-turn','專'],['wide-hall','廣'],['basin-profile','凡']];
for(const [id,head] of expected)assert.ok(window.ANCIENT_ENTRIES.some(e=>e.id===id),'missing course '+id);
const prov=JSON.parse(fs.readFileSync(path.join(root,'assets/glyphs/batch/curated-objects-28pm-a-sources.json')));
for(const [id,head] of expected){
 const e=window.ANCIENT_ENTRIES.find(x=>x.id===id), index=window.ZimaiArchiveIndex.rows.find(x=>x[0]===head);require(path.join(root,'archive/shards',index[5]+'.js'));
 assert.equal(e.frames.length,5);assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
 const g=e.frames[i].glyph,r=prov.records[g],w=window.ANCIENT_GLYPHS[g];assert.equal(r.character,head);assert.equal(r.period,i);assert.equal(g,id+'-'+p);assert.equal(w.witnessId,r.witnessId);
 const s=window.ZimaiArchiveShards[index[5]][head].find(x=>x[0]===r.witnessId);assert.equal(s[1],i);assert.equal(w.url,s[6]);assert.equal(window.ZimaiWitnessFonts[head][s[0]],r.slot);assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,r.image))).digest('hex'),r.sha256);
 if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
 }
 assert.equal(e.frames[4].display,e.examples[0].text);
}
console.log('PASS five new curated courses, 20 distinct exact archive witnesses');
