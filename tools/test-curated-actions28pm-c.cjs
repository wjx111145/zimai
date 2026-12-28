'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c019.js','archive/shards/c032.js','archive/shards/c012.js','archive/shards/c031.js','archive/witness-fonts.js'])load(name);
const records=[["elephantWork-oracle", "爲", "c019", "oracle-41_EDFA", "oracle-24.woff2", 1, "3ccbbb1a8159732bf4c0f2ab4870b7862dc51281"], ["elephantWork-bronze", "爲", "c019", "bronze-31_EE4C", "bronze-28.woff2", 0, "f98d13f04155d61370e83e2014388bb2fbae0089"], ["elephantWork-seal", "爲", "c019", "seal-27_70BA", "seal-23.woff2", 0, "1479d86f0c863e4fce36f877e328541840198048"], ["elephantWork-clerical", "爲", "c019", "clerical-91_F05E", "clerical-38.woff2", 0, "960e60200187745ba585b5787039eed244d13d46"], ["weighGrain-oracle", "量", "c032", "oracle-42_EDE1", "oracle-5.woff2", 1, "b62ccee3acac007555c43b36559aa5c57858a2e4"], ["weighGrain-bronze", "量", "c032", "bronze-33_E0F8", "bronze-5.woff2", 0, "cef1647615efb008f01a5faa78d7eda3f8d5bfae"], ["weighGrain-seal", "量", "c032", "seal-27_91CF", "seal-3.woff2", 0, "bce1f07e160aad7675aa914d329833e86d7ffbe0"], ["weighGrain-clerical", "量", "c032", "clerical-93_E091", "clerical-7.woff2", 2, "6aa9257a9af96e112855cb9603dce13503c551d4"], ["completeWall-oracle", "成", "c012", "oracle-43_F6AE", "oracle-0.woff2", 1, "25db48de79f4a0a7082d17a0f76615de4e267b00"], ["completeWall-bronze", "成", "c012", "bronze-34_E6D9", "bronze-0.woff2", 0, "72e5e99296b509807b5bcfd4140a1b5d281562fa"], ["completeWall-seal", "成", "c012", "seal-27_6210", "seal-0.woff2", 0, "60581d781993bee063d375618edc488c94b80572"], ["completeWall-clerical", "成", "c012", "clerical-94_EC55", "clerical-1.woff2", 1, "5e1df935485d501042f1b60fbeba2825dbe856ea"], ["chaseTraveler-oracle", "追", "c031", "oracle-41_E8E5", "oracle-13.woff2", 1, "85975c29f8ed8f01ebdb667f0a3b8cd5cc05d33a"], ["chaseTraveler-bronze", "追", "c031", "bronze-31_E8A4", "bronze-13.woff2", 0, "c0fc07216faa28a2c303578092a1098d0f5b27d3"], ["chaseTraveler-seal", "追", "c031", "seal-27_8FFD", "seal-6.woff2", 0, "a6ae0eae12fb82eca27903d7cb30d9241a31be92"], ["chaseTraveler-clerical", "追", "c031", "clerical-91_EA04", "clerical-18.woff2", 1, "93659f2e242cb10ee827cb13606aa338df55abeb"], ["meetOpposite-oracle", "逆", "c031", "oracle-41_E876", "oracle-6.woff2", 1, "736e14e73d338b2b7e4874b118f7d5dfb32e5f08"], ["meetOpposite-bronze", "逆", "c031", "bronze-31_E836", "bronze-6.woff2", 1, "687b4bbeed30a2cbf114c4be77c7c4c867314922"], ["meetOpposite-seal", "逆", "c031", "seal-27_9006", "seal-3.woff2", 0, "bce1f07e160aad7675aa914d329833e86d7ffbe0"], ["meetOpposite-clerical", "逆", "c031", "clerical-91_E948", "clerical-9.woff2", 1, "499337bc0b08ca0f423bffc94a3fff192f940cce"]];
const lessons=[["elephantWork", "为"], ["weighGrain", "量"], ["completeWall", "成"], ["chaseTraveler", "追"], ["meetOpposite", "逆"]];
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
