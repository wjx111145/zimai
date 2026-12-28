'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c006.js','archive/shards/c013.js','archive/shards/c005.js','archive/shards/c021.js','archive/witness-fonts.js'])load(name);
const records=[["toMeal-oracle", "卽", "c006", "oracle-42_E6C6", "oracle-19.woff2", 0, "e6ed446fc1de3242f3980a4fc877242636363002"], ["toMeal-bronze", "卽", "c006", "bronze-32_E630", "bronze-21.woff2", 2, "24b94df42c53211c6fdc6edf858407132f019701"], ["toMeal-seal", "卽", "c006", "seal-27_5373", "seal-16.woff2", 0, "78736f1466f788d2704a83d6c669fdcee57af22d"], ["toMeal-clerical", "卽", "c006", "clerical-92_E3C6", "clerical-29.woff2", 0, "d59131f26f0402e0d5c7eddb3197ebfb1b2dd6f4"], ["finishedMeal-oracle", "既", "c013", "oracle-42_E6F2", "oracle-4.woff2", 1, "8c40054bb6ceab86433f09a5af4488d0dc78fb35"], ["finishedMeal-bronze", "既", "c013", "bronze-32_E63C", "bronze-4.woff2", 0, "f53e8a41242268aab893bdd2eb5bd374a8670859"], ["finishedMeal-seal", "旣", "c013", "seal-27_65E2", "seal-20.woff2", 0, "af4831abc90fbe51f2c7e252c6be4960a162930a"], ["finishedMeal-clerical", "既", "c013", "clerical-92_E3DB", "clerical-5.woff2", 3, "69302622f0cc1711f6ab8856afd0be34868382bd"], ["grainHarvest-oracle", "利", "c005", "oracle-42_E244", "oracle-5.woff2", 1, "b62ccee3acac007555c43b36559aa5c57858a2e4"], ["grainHarvest-bronze", "利", "c005", "bronze-31_F836", "bronze-5.woff2", 0, "cef1647615efb008f01a5faa78d7eda3f8d5bfae"], ["grainHarvest-seal", "利", "c005", "seal-27_5229", "seal-2.woff2", 0, "eceb369bf3baf317c00f98f2b8d5fe4f53f22d40"], ["grainHarvest-clerical", "利", "c005", "clerical-91_F7B7", "clerical-7.woff2", 2, "6aa9257a9af96e112855cb9603dce13503c551d4"], ["enterInside-oracle", "入", "c005", "oracle-42_E7C4", "oracle-7.woff2", 1, "5f3e16184838504db6da72323ab7cb6a1636412c"], ["enterInside-bronze", "入", "c005", "bronze-32_E73D", "bronze-8.woff2", 2, "739e234454ab1a30d81af9ac34ebb34d8b8cfe62"], ["enterInside-seal", "入", "c005", "seal-27_5165", "seal-4.woff2", 0, "f658aab82b68e2a1f86e4d97b842e7bbcbc6699c"], ["enterInside-clerical", "入", "c005", "clerical-92_E49A", "clerical-11.woff2", 2, "f1bc05b56fa0bd230299c7de3ae5576380971eb0"], ["ritualHandwash-oracle", "盥", "c021", "oracle-42_E627", "oracle-16.woff2", 1, "c0001faa90d3d4c4d3e53ed258a66ef140a2d0a5"], ["ritualHandwash-bronze", "盥", "c021", "bronze-32_E5B3", "bronze-17.woff2", 0, "7910bf2b54dd3bc7c147d4b41c2ce0259c1efab0"], ["ritualHandwash-seal", "盥", "c021", "seal-27_76E5", "seal-10.woff2", 0, "4bcd239e6ec43769fb8ccce3c6f095d28b9e6684"], ["ritualHandwash-clerical", "盥", "c021", "clerical-92_E364", "clerical-24.woff2", 0, "f7065b57bbefbdbef53f51e712cfe6ac7c64362b"]];
const lessons=[["toMeal", "即"], ["finishedMeal", "既"], ["grainHarvest", "利"], ["enterInside", "入"], ["ritualHandwash", "盥"]];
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
  assert.equal(e.frames[i].glyph,key);assert.equal(e.frames[i].id,'glyph-'+key);assert.equal(r[1],i);assert.equal(g.url,r[6]);assert.ok(fs.existsSync(path.join(root,g.image)));assert.equal(g.witnessId,r[0]);assert.equal(window.ZimaiWitnessFonts[head][witness],slot);assert.ok(g.assetSource.endsWith(font));
  if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
  if(head!==char)assert.ok(e.relations.some(rel=>rel.label===head),head+' relation');
 }
 assert.equal(e.frames[4].visual,'text');
}
assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS).length,0);
console.log('PASS new action lessons and all 20 exact witnesses');
