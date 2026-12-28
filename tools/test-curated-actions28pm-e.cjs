'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c004.js','archive/shards/c011.js','archive/shards/c006.js','archive/shards/c023.js','archive/shards/c009.js','archive/witness-fonts.js'])load(name);
const records=[["woodHarvest-oracle", "伐", "c004", "oracle-42_F51B", "oracle-2.woff2", 1, "5865ec74faf37f4559b4b0ed257871f0b1abc53f"], ["woodHarvest-bronze", "伐", "c004", "bronze-32_F826", "bronze-2.woff2", 2, "e657946818be553a7c0afb905ae10955ece2a9eb"], ["woodHarvest-seal", "伐", "c004", "seal-27_4F10", "seal-1.woff2", 0, "a0aaa2532cc73edf93746f38a71b0d29522250a1"], ["woodHarvest-clerical", "伐", "c004", "clerical-92_F780", "clerical-2.woff2", 1, "c2f02edc65830c83a9343f2ba75b64f9b75decbe"], ["farJourney-oracle", "征", "c011", "oracle-41_E86F", "oracle-12.woff2", 2, "503b36bf558f5a75ca1c894e8b1eea3f51a4493c"], ["farJourney-bronze", "征", "c011", "bronze-31_E7FC", "bronze-13.woff2", 3, "c0fc07216faa28a2c303578092a1098d0f5b27d3"], ["farJourney-seal", "征", "c011", "seal-27_E15D", "seal-6.woff2", 0, "a6ae0eae12fb82eca27903d7cb30d9241a31be92"], ["farJourney-clerical", "征", "c011", "clerical-91_E8E1", "clerical-17.woff2", 0, "7f785c8e2dd3dd198a21797db0228fe5baf79632"], ["feastFinished-oracle", "咸", "c006", "oracle-41_E576", "oracle-10.woff2", 1, "478a808252ac2a77e6cbb8d69a8552f914b0ec5c"], ["feastFinished-bronze", "咸", "c006", "bronze-31_E595", "bronze-10.woff2", 3, "13188351737e6899114a6bc4de3e387dc6f1531e"], ["feastFinished-seal", "咸", "c006", "seal-27_54B8", "seal-5.woff2", 0, "cd78d69e5f90cfc27fd0a938a33688f781f92db9"], ["feastFinished-clerical", "咸", "c006", "clerical-91_E767", "clerical-14.woff2", 1, "3ffd15ab145230e6d7609852507f4035c585e3f8"], ["lastWeave-oracle", "終", "c023", "oracle-43_F0F5", "oracle-26.woff2", 1, "0386276a4ad174a1370599bc8ba472cb212e122a"], ["lastWeave-bronze", "終", "c023", "bronze-33_F6A6", "bronze-31.woff2", 1, "121a6fe7f99d3448966ea8ef97493df3258eab0f"], ["lastWeave-seal", "終", "c023", "seal-27_7D42", "seal-26.woff2", 0, "579e013cf094ac7bf3ad05e8a87c4507724df61b"], ["lastWeave-clerical", "終", "c023", "clerical-94_E240", "clerical-41.woff2", 0, "a145317e64bf06c3276eda710261c23d33b9309d"], ["ritualArchery-oracle", "射", "c009", "oracle-42_E810", "oracle-7.woff2", 1, "5f3e16184838504db6da72323ab7cb6a1636412c"], ["ritualArchery-bronze", "射", "c009", "bronze-32_E798", "bronze-8.woff2", 3, "739e234454ab1a30d81af9ac34ebb34d8b8cfe62"], ["ritualArchery-seal", "射", "c009", "seal-27_F0F5", "seal-4.woff2", 0, "f658aab82b68e2a1f86e4d97b842e7bbcbc6699c"], ["ritualArchery-clerical", "射", "c009", "clerical-92_E4D4", "clerical-11.woff2", 3, "f1bc05b56fa0bd230299c7de3ae5576380971eb0"]];
const lessons=[["woodHarvest", "伐"], ["farJourney", "征"], ["feastFinished", "咸"], ["lastWeave", "终"], ["ritualArchery", "射"]];
for(const [id,char] of lessons) {
 const entries=window.ANCIENT_ENTRIES.filter(e=>e.id===id);assert.equal(entries.length,1,id);
 const e=entries[0];assert.equal(e.title,char);assert.deepEqual(Array.from(e.periods),['甲骨文','金文','小篆','隶书']);
 assert.equal(e.frames.length,5);assert.equal(e.examples[0].frame,4);
 assert.equal(e.frames[0].shapeMarks.glyph,id+'-oracle');assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(typeof window.ANCIENT_MEANING_SCENES[id].drawSubject,'function');
 const selected=records.filter(r=>r[0].startsWith(id+'-'));
 assert.equal(selected.length,4);
 for(const [i,[key,head,chunk,witness,font,slot]] of selected.entries()){
  const g=window.ANCIENT_GLYPHS[key],r=window.ZimaiArchiveShards[chunk][head].find(r=>r[0]===witness);
  assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));assert.equal(g.witnessId,r[0]);if(font){assert.equal(window.ZimaiWitnessFonts[head][witness],slot);assert.ok(g.assetSource.endsWith(font));}else{assert.equal(g.image,r[7]);assert.equal(g.license,'CC0 1.0');}
  if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  if(head!==char)assert.ok(e.relations.some(rel=>rel.label===head),head+' relation');
 }
 assert.equal(e.frames[4].visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS new action lessons and all 4 exact witnesses');
