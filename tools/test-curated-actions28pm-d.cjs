'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c013.js','archive/shards/c034.js','archive/shards/c011.js','archive/shards/c009.js','archive/shards/c031.js','archive/witness-fonts.js'])load(name);
const records=[["brokenVessel-oracle", "敗", "c013", "oracle-41_F22B", "oracle-22.woff2", 3, "b0c1809a250fef6384f710075890363644b9d9f1"], ["brokenVessel-bronze", "敗", "c013", "bronze-31_F256", "bronze-26.woff2", 0, "20635db05eee694b95135892a479105bcef1a3bd"], ["brokenVessel-seal", "敗", "c013", "seal-27_6557", "seal-20.woff2", 0, "af4831abc90fbe51f2c7e252c6be4960a162930a"], ["brokenVessel-clerical", "敗", "c013", "clerical-91_F2DC", "clerical-34.woff2", 0, "41503162c8482f42e1a6746d05f4e3c249a03fdc"], ["smoothHair-oracle", "順", "c034", "oracle-44_E25B", "oracle-29.woff2", 0, "de087f838b436d03ef3700c7573cdbeacb662472"], ["smoothHair-bronze", "順", "c034", "bronze-33_E4C0", "bronze-38.woff2", 0, "512e30540cffe3cd816dd292a3504f45b4e3ddb2"], ["smoothHair-seal", "順", "c034", "seal-27_9806", "seal-34.woff2", 0, "f3c4254d73af834616dedd1bc13427d7a7b14ab3"], ["smoothHair-clerical", "順", "c034", "clerical-93_E3C3", "clerical-52.woff2", 1, "c62a6742e0161d90602291aca7817fd2f8616d1a"], ["hostGuest-oracle", "御", "c011", "oracle-41_E9E3", "oracle-12.woff2", 1, "503b36bf558f5a75ca1c894e8b1eea3f51a4493c"], ["hostGuest-bronze", "御", "c011", "bronze-31_E980", "bronze-12.woff2", 0, "2d3ad096684e79880038a8e10f59f51508796e39"], ["hostGuest-seal", "御", "c011", "seal-27_5FA1", "seal-6.woff2", 0, "a6ae0eae12fb82eca27903d7cb30d9241a31be92"], ["hostGuest-clerical", "御", "c011", "clerical-91_EB17", "clerical-16.woff2", 1, "29ebbfbf23b98168dd615eeb5372f856a3e20b91"], ["terraceTemple-oracle", "就", "c009", "oracle-42_E8D0", "oracle-4.woff2", 0, "8c40054bb6ceab86433f09a5af4488d0dc78fb35"], ["terraceTemple-bronze", "就", "c009", "bronze-34_E75F", "bronze-4.woff2", 2, "f53e8a41242268aab893bdd2eb5bd374a8670859"], ["terraceTemple-seal", "就", "c009", "seal-27_5C31", "seal-2.woff2", 0, "eceb369bf3baf317c00f98f2b8d5fe4f53f22d40"], ["terraceTemple-clerical", "就", "c009", "clerical-92_E55E", "clerical-6.woff2", 0, "8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4"], ["dispatchLetter-oracle", "遣", "c031", "oracle-41_E8D6", "oracle-7.woff2", 1, "5f3e16184838504db6da72323ab7cb6a1636412c"], ["dispatchLetter-bronze", "遣", "c031", "bronze-31_E86C", "bronze-7.woff2", 1, "2483de778ef1167cf7ddeb09de680995ba2d0dab"], ["dispatchLetter-seal", "遣", "c031", "seal-27_9063", "seal-3.woff2", 0, "bce1f07e160aad7675aa914d329833e86d7ffbe0"], ["dispatchLetter-clerical", "遣", "c031", "clerical-91_E9AD", "clerical-10.woff2", 0, "1ce6612d5ac33aa80b9d088392ae925de679ddb4"]];
const lessons=[["brokenVessel", "败"], ["smoothHair", "顺"], ["hostGuest", "御"], ["terraceTemple", "就"], ["dispatchLetter", "遣"]];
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
