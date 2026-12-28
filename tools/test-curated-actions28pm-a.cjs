'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c025.js','archive/shards/c011.js','archive/shards/c013.js','archive/shards/c019.js','archive/shards/c014.js','archive/witness-fonts.js'])load(name);
const records=[["oldOwl-oracle", "舊", "c025", "oracle-41_F7C3", "oracle-26.woff2", 1, "0386276a4ad174a1370599bc8ba472cb212e122a"], ["oldOwl-bronze", "舊", "c025", "bronze-31_F61F", "bronze-32.woff2", 2, "c047fb13b3afe67e334fd42c55050b8fff1a2fec"], ["oldOwl-seal", "舊", "c025", "seal-27_820A", "seal-27.woff2", 0, "580dfa1fa8014df4ee264b88a7243e0b811061d4"], ["oldOwl-clerical", "舊", "c025", "clerical-91_F4CC", "clerical-43.woff2", 0, "4a0d591ece5e06d1d023408e34d0d4eeab51c13c"], ["clearMeal-oracle", "徹", "c011", "oracle-41_F1D0", "oracle-22.woff2", 1, "b0c1809a250fef6384f710075890363644b9d9f1"], ["clearMeal-bronze", "徹", "c011", "bronze-31_F1C0", "bronze-25.woff2", 1, "b7a51f531c95347d3b49da8e9b5fb0a33bc4a83b"], ["clearMeal-seal", "徹", "c011", "seal-27_5FB9", "seal-19.woff2", 0, "697f8ca31d93da16e8a2390d734b7a849f3c28a2"], ["clearMeal-clerical", "徹", "c011", "clerical-91_F24A", "clerical-32.woff2", 0, "f7e94c6cb8cc4d410df702c250c49144a12ca393"], ["turnBanner-oracle", "旋", "c013", "oracle-42_EE34", "oracle-10.woff2", 1, "478a808252ac2a77e6cbb8d69a8552f914b0ec5c"], ["turnBanner-bronze", "旋", "c013", "bronze-32_EF2E", "bronze-11.woff2", 0, "8439b0b929639a2c99dc08498b2415bb1e15bab3"], ["turnBanner-seal", "旋", "c013", "seal-27_65CB", "seal-5.woff2", 0, "cd78d69e5f90cfc27fd0a938a33688f781f92db9"], ["turnBanner-clerical", "旋", "c013", "clerical-92_EE55", "clerical-15.woff2", 0, "df2dfc67f54d0944ef09a084e8c237b2616b6d68"], ["twistedCord-oracle", "率", "c019", "oracle-43_F145", "oracle-5.woff2", 1, "b62ccee3acac007555c43b36559aa5c57858a2e4"], ["twistedCord-bronze", "率", "c019", "bronze-33_F7C2", "bronze-6.woff2", 0, "687b4bbeed30a2cbf114c4be77c7c4c867314922"], ["twistedCord-seal", "率", "c019", "seal-27_7387", "seal-3.woff2", 0, "bce1f07e160aad7675aa914d329833e86d7ffbe0"], ["twistedCord-clerical", "率", "c019", "clerical-94_E3B9", "clerical-8.woff2", 0, "abbed311e6e4d84fb69af8d5ac5787f506b7e3e2"], ["steamingRice-oracle", "曾", "c014", "oracle-45_F150", "oracle-12.woff2", 1, "503b36bf558f5a75ca1c894e8b1eea3f51a4493c"], ["steamingRice-bronze", "曾", "c014", "bronze-31_E3C0", "bronze-12.woff2", 0, "2d3ad096684e79880038a8e10f59f51508796e39"], ["steamingRice-seal", "曾", "c014", "seal-27_66FE", "seal-6.woff2", 0, "a6ae0eae12fb82eca27903d7cb30d9241a31be92"], ["steamingRice-clerical", "曾", "c014", "clerical-91_E5E8", "clerical-17.woff2", 0, "7f785c8e2dd3dd198a21797db0228fe5baf79632"]];
const lessons=[["oldOwl", "旧"], ["clearMeal", "彻"], ["turnBanner", "旋"], ["twistedCord", "率"], ["steamingRice", "曾"]];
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
assert.deepEqual(Array.from(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES,window.ANCIENT_GLYPHS)),[]);
console.log('PASS new action lessons and all 4 exact witnesses');
