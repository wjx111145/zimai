'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),window={},ctx=vm.createContext({window});
const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
for(const name of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','meaning-scene-catalog.js','meaning-scenes-body.js','evidence-catalog.js','archive/shards/c031.js','archive/shards/c011.js','archive/shards/c003.js','archive/shards/c010.js','archive/witness-fonts.js'])load(name);
const records=[["inviteArrival-oracle", "速", "c031", "oracle-41_E980", "oracle-8.woff2", 0, "da5a8aa88debcdd8d6177501fdba4f1b3d7d1226"], ["inviteArrival-bronze", "速", "c031", "bronze-31_E82D", "bronze-9.woff2", 0, "059c4f4ea9d5f1e93614399e586ce6919ec03725"], ["inviteArrival-seal", "速", "c031", "seal-27_901F", "seal-4.woff2", 0, "f658aab82b68e2a1f86e4d97b842e7bbcbc6699c"], ["inviteArrival-clerical", "速", "c031", "clerical-91_E941", "clerical-12.woff2", 2, "5691cd4f86601da146837919fde5593d245b04f7"], ["returnHome-oracle", "復", "c011", "oracle-41_E9B5", "oracle-21.woff2", 1, "e3fd9ef83718f683f991b3510e109db6b5c2d82e"], ["returnHome-bronze", "復", "c011", "bronze-31_E941", "bronze-25.woff2", 0, "b7a51f531c95347d3b49da8e9b5fb0a33bc4a83b"], ["returnHome-seal", "復", "c011", "seal-27_5FA9", "seal-19.woff2", 0, "697f8ca31d93da16e8a2390d734b7a849f3c28a2"], ["returnHome-clerical", "復", "c011", "clerical-91_EA86", "clerical-32.woff2", 1, "f7e94c6cb8cc4d410df702c250c49144a12ca393"], ["officeRecords-oracle", "事", "c003", "oracle-41_F067", "oracle-8.woff2", 1, "da5a8aa88debcdd8d6177501fdba4f1b3d7d1226"], ["officeRecords-bronze", "事", "c003", "bronze-31_F0B4", "bronze-8.woff2", 0, "739e234454ab1a30d81af9ac34ebb34d8b8cfe62"], ["officeRecords-seal", "事", "c003", "seal-27_4E8B", "seal-4.woff2", 0, "f658aab82b68e2a1f86e4d97b842e7bbcbc6699c"], ["officeRecords-clerical", "事", "c003", "clerical-91_F147", "clerical-11.woff2", 0, "f1bc05b56fa0bd230299c7de3ae5576380971eb0"], ["divertWater-oracle", "引", "c010", "oracle-43_F093", "oracle-11.woff2", 0, "09a653b4e86aa3a1936a2c2ba56f0ef01f0d56c2"], ["divertWater-bronze", "引", "c010", "bronze-33_F5FF", "bronze-12.woff2", 0, "2d3ad096684e79880038a8e10f59f51508796e39"], ["divertWater-seal", "引", "c010", "seal-27_5F15", "seal-6.woff2", 0, "a6ae0eae12fb82eca27903d7cb30d9241a31be92"], ["divertWater-clerical", "引", "c010", "clerical-94_E132", "clerical-16.woff2", 1, "29ebbfbf23b98168dd615eeb5372f856a3e20b91"]];
const lessons=[["inviteArrival", "速"], ["returnHome", "复"], ["officeRecords", "事"], ["divertWater", "引"]];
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
console.log('PASS new action lessons and all 16 exact witnesses');
