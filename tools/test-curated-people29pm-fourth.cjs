'use strict';
const fs=require('fs'),a=require('assert/strict'),crypto=require('crypto'),path=require('path');const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts'])require(path.join(root,f+'.js'));
for(const id of ['sealextra-pagehead','sealextra-seven'])a.ok(window.ANCIENT_ENTRIES.find(e=>e.id===id),id+' requires actual curated lesson');
const rec=JSON.parse(read('assets/glyphs/batch/curated-people29pm-fourth-sources.json')).records;
for(const [id,char,chunk,page] of [['sealextra-pagehead','頁','c034',19],['sealextra-seven','七','c003',63]]){
 const e=window.ANCIENT_ENTRIES.find(e=>e.id===id);a.equal(e.frames.length,5);a.equal(e.witnesses.length,4);
 require(path.join(root,'archive/shards',chunk+'.js'));
 for(const [i,p]of ['oracle','bronze','seal','clerical'].entries()){const key=id+'-'+p,g=window.ANCIENT_GLYPHS[key],r=rec[key];a.equal(g.image,r.image);a.equal(g.url,r.sourceUrl);a.equal(hash(read(g.image)),r.sha256);a.equal(e.frames[i].glyph,key);
 if(i===2){a.equal(r.license,'PDM-1.0');a.equal(g.witnessId,undefined);a.equal(r.pdfPage,page);a.equal(hash(read(r.rawImage)),r.rawSha256);a.equal(r.sourcePdfSha256.length,64);a.ok(r.sourcePdf.startsWith('https://upload.wikimedia.org/'));a.equal(r.cropBox.length,4);a.ok(r.components===1||r.components===2);a.ok(r.edition);a.ok(r.inkCutoff > r.inkRange);}
 else{const row=window.ZimaiArchiveShards[chunk][char].find(x=>x[0]===r.witnessId);a.equal(row[1],i);a.equal(row[6],g.url);a.equal(window.ZimaiWitnessFonts[char][r.witnessId],r.slot);a.equal(hash(read(r.font)),r.fontSha256);}
 }
 a.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');a.equal(e.examples[0].frame,4);
}
console.log('PASS 6 exact archive witnesses and 2 genuine historical print glyphs with pinned source crops and page metadata');
