'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c031.js','archive/shards/c020.js','archive/shards/c016.js','archive/shards/c011.js','archive/witness-fonts.js'])load(name);
const records=[["birdForward-oracle", "進", "c031", "oracle-41_E97E", "oracle-28.woff2", 1, "9468dc7b7af48a6a284c47a124cdc3f25587d5b7"], ["birdForward-bronze", "進", "c031", "bronze-31_E80B", "bronze-35.woff2", 1, "a2fe32ec58506de54c7141f430c224184173f9a0"], ["birdForward-seal", "進", "c031", "seal-27_9032", "seal-31.woff2", 0, "03016553fdd387dd93d4e87baf7005cf2215053e"], ["birdForward-clerical", "進", "c031", "clerical-91_E918", "clerical-49.woff2", 0, "8d1ad2a15ca7cf86bf4231db8386fa16861b10e6"], ["roadDoubt-oracle", "疑", "c020", "oracle-42_F598", "oracle-11.woff2", 0, "09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2"], ["roadDoubt-bronze", "疑", "c020", "bronze-34_E93E", "bronze-11.woff2", 0, "8439b0b929639a2c99dc08498b2415bb1e15bab3"], ["roadDoubt-seal", "疑", "c020", "seal-27_7591", "seal-5.woff2", 0, "cd78d69e5f90cfc27fd0a938a33688f781f92db9"], ["roadDoubt-clerical", "疑", "c020", "clerical-94_ED06", "clerical-15.woff2", 0, "df2dfc67f54d0944ef09a084e8c237b2616b6d68"], ["brideArrival-oracle", "歸", "c016", "oracle-41_E76B", "oracle-23.woff2", 1, "3030aa8793e86df1f56707d56b4f76b17fd5ea81"], ["brideArrival-bronze", "歸", "c016", "bronze-31_E715", "bronze-27.woff2", 1, "f6476cfe4d165adcda6513dcffbf2940da99b2f7"], ["brideArrival-seal", "歸", "c016", "seal-27_6B78", "seal-22.woff2", 0, "1806388ed5b1813af0900cd6919668134b8ebd7a"], ["brideArrival-clerical", "歸", "c016", "clerical-91_E853", "clerical-36.woff2", 0, "c30d7ccbd5437d9fab591ef4bd2cf907629e3df3"], ["passageClear-oracle", "通", "c031", "oracle-41_E8C8", "oracle-9.woff2", 1, "0cb21c5c87e89dcc145a4205a707c0c98dae7ba5"], ["passageClear-bronze", "通", "c031", "bronze-31_E84D", "bronze-9.woff2", 0, "059c4f4ea9d5f1e93614399e586ce6919ec03725"], ["passageClear-seal", "通", "c031", "seal-27_901A", "seal-5.woff2", 0, "cd78d69e5f90cfc27fd0a938a33688f781f92db9"], ["passageClear-clerical", "通", "c031", "clerical-91_E970", "clerical-13.woff2", 0, "bdac1bc86fd5f1d65819c2c5db664c7b315afede"], ["uprightPath-oracle", "德", "c011", "oracle-41_E9A1", "oracle-1.woff2", 1, "e92462e7a0d9da0cf70c5e9eeec64f3efb228471"], ["uprightPath-bronze", "德", "c011", "bronze-31_E92A", "bronze-1.woff2", 1, "5982fddf558cc5199e99d1c25b512cc9b6bba8bf"], ["uprightPath-seal", "德", "c011", "seal-27_5FB7", "seal-0.woff2", 0, "60581d781993bee063d375618edc488c94b80572"], ["uprightPath-clerical", "德", "c011", "clerical-91_EA6F", "clerical-2.woff2", 0, "c2f02edc65830c83a9343f2ba75b64f9b75decbe"]];
const lessons=[["birdForward", "进"], ["roadDoubt", "疑"], ["brideArrival", "归"], ["passageClear", "通"], ["uprightPath", "德"]];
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
