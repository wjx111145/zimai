'use strict';
const fs=require('fs'),a=require('assert/strict'),crypto=require('crypto'),path=require('path');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts'])require(path.join(root,f+'.js'));
const e=window.ANCIENT_ENTRIES.find(e=>e.id==='eating-food');a.ok(e,'食精选课程');a.equal(e.frames.length,5);a.equal(e.witnesses.length,4);
const rec=JSON.parse(read('assets/glyphs/batch/curated-sealother28-sources.json')).records;
require('../archive/shards/c034.js');
for(const [i,p]of ['oracle','bronze','seal','clerical'].entries()){const key='eating-food-'+p,g=window.ANCIENT_GLYPHS[key],r=rec[key];a.equal(g.image,r.image);a.equal(g.url,r.sourceUrl);a.equal(hash(read(g.image)),r.sha256);a.equal(e.frames[i].glyph,key);a.equal(g.period,['甲骨文','金文','小篆','隶书'][i]);a.ok(e.sources.some(s=>e.frames[i].sourceIds.includes(s.id)&&s.url===g.url));
if(i===2){a.equal(r.license,'PDM-1.0');a.equal(g.witnessId,undefined);a.equal(r.pdfPage,12);a.equal(hash(read(r.rawImage)),r.rawSha256);a.equal(r.components,4);}
else{const row=window.ZimaiArchiveShards.c034['食'].find(x=>x[0]===r.witnessId);a.equal(row[1],i);a.equal(row[6],g.url);a.equal(window.ZimaiWitnessFonts['食'][r.witnessId],r.slot);a.equal(hash(read(r.font)),r.fontSha256);}
}
a.equal(window.AncientMeaningCatalog.get(e.id).glyph,e.id+'-oracle');a.equal(e.examples[0].frame,4);
console.log('PASS 食 complete documented course');
const d=window.ANCIENT_ENTRIES.find(e=>e.id==='ritual-dance');a.ok(d,'舞精选课');require('../archive/shards/c025.js');a.equal(d.witnesses.length,4);
for(const [i,p]of ['oracle','bronze','seal','clerical'].entries()){let key='ritual-dance-'+p,g=window.ANCIENT_GLYPHS[key],r=rec[key];a.equal(g.url,r.sourceUrl);a.equal(hash(read(g.image)),r.sha256);a.equal(d.frames[i].evidence,g.label);a.equal(d.frames[i].glyph,key);if(i===2){a.equal(r.pdfPage,19);a.equal(r.license,'PDM-1.0');a.equal(g.witnessId,undefined);a.equal(hash(read(r.rawImage)),r.rawSha256);}else{const row=window.ZimaiArchiveShards.c025['舞'].find(x=>x[0]===r.witnessId);a.equal(row[1],i);a.equal(row[6],g.url);a.equal(window.ZimaiWitnessFonts['舞'][r.witnessId],r.slot);a.equal(hash(read(r.font)),r.fontSha256);}}
a.equal(window.AncientMeaningCatalog.get(d.id).glyph,d.id+'-oracle');
console.log('PASS 舞 complete documented course');
const b=window.ANCIENT_ENTRIES.find(e=>e.id==='black-sheep');a.ok(b,'黑精选课');require('../archive/shards/c036.js');a.equal(b.witnesses.length,4);
for(const [i,p]of ['oracle','bronze','seal','clerical'].entries()){let key='black-sheep-'+p,g=window.ANCIENT_GLYPHS[key],r=rec[key];a.equal(g.url,r.sourceUrl);a.equal(hash(read(g.image)),r.sha256);a.equal(b.frames[i].evidence,g.label);a.equal(b.frames[i].glyph,key);if(i===2){a.equal(r.pdfPage,43);a.equal(r.license,'PDM-1.0');a.equal(g.witnessId,undefined);a.equal(hash(read(r.rawImage)),r.rawSha256);}else{const row=window.ZimaiArchiveShards.c036['黑'].find(x=>x[0]===r.witnessId);a.equal(row[1],i);a.equal(row[6],g.url);a.equal(window.ZimaiWitnessFonts['黑'][r.witnessId],r.slot);a.equal(hash(read(r.font)),r.fontSha256);}}
a.equal(window.AncientMeaningCatalog.get(b.id).glyph,b.id+'-oracle');
console.log('PASS 黑 complete documented course');
