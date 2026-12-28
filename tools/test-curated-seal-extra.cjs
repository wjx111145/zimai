'use strict';
const fs=require('fs'),a=require('assert/strict'),crypto=require('crypto'),path=require('path');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts','meaning-scenes-nature','meaning-scenes-body','evidence-catalog'])require(path.join(root,f+'.js'));
const list=[['small','小','c009'],['hill','丘','c003'],['dead','死','c016'],['armpits','亦','c003'],['running','走','c030'],['leave','去','c006']];
for(const [name,char,chunk] of list){
const id='sealextra-'+name,e=window.ANCIENT_ENTRIES.find(x=>x.id===id);
a.ok(e,id+' curated route');a.equal(e.title,char);a.equal(e.frames.length,5);a.equal(e.examples[0].frame,4);
a.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');a.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
require(path.join(root,'archive/shards',chunk+'.js'));const rec=JSON.parse(read('assets/glyphs/batch/curated-seal-extra-sources.json')).records;
for(const [i,p]of ['oracle','bronze','seal','clerical'].entries()){const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=rec[key];a.equal(g.image,r.image);a.equal(g.url,r.sourceUrl);a.equal(hash(read(g.image)),r.sha256);a.equal(e.frames[i].glyph,key);
if(i===2){a.equal(r.license,'CC0-1.0');a.equal(g.witnessId,undefined);a.equal(g.externalSourceId,r.sourceId);}
else{const row=window.ZimaiArchiveShards[chunk][char].find(x=>x[0]===r.witnessId);a.equal(row[1],i);a.equal(row[6],g.url);a.equal(window.ZimaiWitnessFonts[char][r.witnessId],r.slot);a.equal(hash(read(r.font)),r.fontSha256);}
if(i)a.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}}
a.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS 6 complete lessons, eighteen exact archive witnesses and six CC0 seal PNGs');
