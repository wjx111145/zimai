'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c006.js','archive/shards/c013.js','archive/shards/c005.js','archive/shards/c016.js','archive/shards/c021.js','archive/witness-fonts.js'])load(name);
const records=[["journeyGoal-oracle", "正", "c016", "oracle-41_E84A", "oracle-12.woff2", 1, "503b36bf558f5a75ca1c894e8b1eea3f51a4493c"], ["journeyGoal-bronze", "正", "c016", "bronze-31_E75B", "bronze-13.woff2", 1, "c0fc07216faa28a2c303578092a1098d0f5b27d3"], ["journeyGoal-seal", "正", "c016", "seal-27_6B63", "seal-6.woff2", 0, "a6ae0eae12fb82eca27903d7cb30d9241a31be92"], ["journeyGoal-clerical", "正", "c016", "clerical-91_E89D", "clerical-17.woff2", 0, "7f785c8e2dd3dd198a21797db0228fe5baf79632"], ["reachShelter-oracle", "各", "c006", "oracle-41_E603", "oracle-2.woff2", 1, "5865ec74faf37f4559b4b0ed257871f0b1abc53f"], ["reachShelter-bronze", "各", "c006", "bronze-31_E652", "bronze-2.woff2", 1, "e657946818be553a7c0afb905ae10955ece2a9eb"], ["reachShelter-seal", "各", "c006", "seal-27_5404", "seal-1.woff2", 0, "a0aaa2532cc73edf93746f38a71b0d29522250a1"], ["reachShelter-clerical", "各", "c006", "clerical-91_E7A0", "clerical-4.woff2", 0, "33b1f67a8a963d2f1116c872a135b2ccb0f19493"], ["sewByLamplight-oracle", "勞", "c005", "oracle-45_EC2B", "oracle-19.woff2", 0, "e6ed446fc1de3242f3980a4fc877242636363002"], ["sewByLamplight-bronze", "勞", "c005", "bronze-39_E398", "bronze-21.woff2", 2, "24b94df42c53211c6fdc6edf858407132f019701"], ["sewByLamplight-seal", "勞", "c005", "seal-27_52DE", "seal-16.woff2", 0, "78736f1466f788d2704a83d6c669fdcee57af22d"], ["sewByLamplight-clerical", "勞", "c005", "clerical-94_E738", "clerical-29.woff2", 0, "d59131f26f0402e0d5c7eddb3197ebfb1b2dd6f4"], ["searchMetal-oracle", "求", "c016", "oracle-41_F149", "oracle-7.woff2", 0, "5f3e16184838504db6da72323ab7cb6a1636412c"], ["searchMetal-bronze", "求", "c016", "bronze-33_E16E", "bronze-7.woff2", 2, "2483de778ef1167cf7ddeb09de680995ba2d0dab"], ["searchMetal-seal", "求", "c016", "seal-27_88D8", "seal-4.woff2", 0, "f658aab82b68e2a1f86e4d97b842e7bbcbc6699c"], ["searchMetal-clerical", "求", "c016", "clerical-93_E1B8", "clerical-10.woff2", 2, "1ce6612d5ac33aa80b9d088392ae925de679ddb4"], ["rainPrayer-oracle", "祈", "c021", "oracle-41_E15D", "oracle-6.woff2", 1, "736e14e73d338b2b7e4874b118f7d5dfb32e5f08"], ["rainPrayer-bronze", "祈", "c021", "bronze-31_E148", "bronze-7.woff2", 1, "2483de778ef1167cf7ddeb09de680995ba2d0dab"], ["rainPrayer-seal", "祈", "c021", "seal-27_7948", "seal-3.woff2", 0, "bce1f07e160aad7675aa914d329833e86d7ffbe0"], ["rainPrayer-clerical", "祈", "c021", "clerical-91_E128", "clerical-10.woff2", 1, "1ce6612d5ac33aa80b9d088392ae925de679ddb4"]];
const lessons=[["journeyGoal", "正"], ["reachShelter", "各"], ["sewByLamplight", "劳"], ["searchMetal", "求"], ["rainPrayer", "祈"]];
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
