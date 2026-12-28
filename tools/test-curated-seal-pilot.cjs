'use strict';
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict'), crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'), read=f=>fs.readFileSync(path.join(root,f)), hash=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};
for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/index','archive/witness-fonts'])require(path.join(root,f+'.js'));
const expected={
 fish:['魚','c035','27.9B5A','75049e80e32b209deb5933cd2996b4166644d2f722201aad28922c111cc9afa8'],
 garment:['衣','c028','27.8863','0f456ebd1d8120c2f027e9580782a71ad97f9e20467f0047fbf27d55ccf19851'],
 'utility-knife':['刀','c005','27.5200','ac343699cdb1d26fbf6bb858dea7fa7dce0e280c0a38470f23d5b07155b9cf2b'],
 'slip-book':['冊','c005','27.518A','b0f26af2a9f9e2199a4ad6c53884fa7b5653958f422a7f7c9db65acf6dc4479d'],
 river:['川','c010','27.5DDD','b307612e53ef4e657d5eb36c6bb1aa95aa46b96d9f3fedb0d385a0ab379416f4']
};
const periods=['甲骨文','金文','小篆','隶书'];
function validateExternal(glyph, record, key, sha, sourceCode, contents){
 assert.equal(glyph.period,'小篆',key+' period');assert.equal(record.period,2);
 assert.equal(record.sourceId,sourceCode);assert.equal(glyph.url,'https://xiaoxue.iis.sinica.edu.tw/char/?fontcode='+sourceCode);
 assert.equal(glyph.url,record.sourceUrl);assert.equal(glyph.image,record.image);assert.equal(glyph.license,'CC0 1.0');
 assert.equal(record.license,'CC0-1.0');assert.equal(record.licenseUrl,'https://xiaoxue.iis.sinica.edu.tw/License/License');assert.equal(glyph.witnessId,undefined,'external source not an existing archive witness');
 assert.equal(record.sha256,sha);assert.equal(hash(contents),sha,key+' exact raw bytes');assert.equal(contents.subarray(1,4).toString(),'PNG');
}
const prov=JSON.parse(read('assets/glyphs/batch/curated-seal-pilot-sources.json'));
for(const [id,[head,chunk,code,sha]] of Object.entries(expected)){
 const rows=window.ANCIENT_ENTRIES.filter(e=>e.id===id);assert.equal(rows.length,1,id+' curated route');
 const e=rows[0];assert.deepEqual(e.periods,periods,id+' four documented stages');assert.equal(e.witnesses.length,4);
 require(path.join(root,'archive/shards',chunk+'.js'));const archive=window.ZimaiArchiveShards[chunk][head];
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+p,glyph=window.ANCIENT_GLYPHS[key],rec=prov.records[key],frame=e.frames[i];
  assert.equal(e.witnesses[i],key);assert.equal(frame.glyph,key);assert.equal(glyph.period,periods[i]);
  assert.equal(frame.evidence,glyph.label);assert.equal(rec.character,head);assert.ok(e.sources.some(s=>frame.sourceIds.includes(s.id)&&s.url===glyph.url));
  if(i)assert.equal(frame.compareWith,id+'-'+['oracle','bronze','seal'][i-1]);
  if(i===2){
   validateExternal(glyph,rec,key,sha,code,read(glyph.image));
   assert.throws(()=>validateExternal({...glyph,witnessId:'fabricated'},rec,key,sha,code,read(glyph.image)));
   assert.throws(()=>validateExternal(glyph,rec,key,sha,code,Buffer.from('bad png')));
   assert.throws(()=>validateExternal({...glyph,url:'https://example.org'},rec,key,sha,code,read(glyph.image)));
  }else{
   const row=archive.find(r=>r[0]===rec.witnessId);assert.ok(row,key+' selected archive row');
   assert.equal(row[1],i);assert.equal(glyph.url,row[6]);assert.equal(rec.sourceUrl,row[6]);assert.equal(rec.image,glyph.image);assert.equal(hash(read(glyph.image)),rec.sha256);
   if(rec.font){assert.equal(window.ZimaiWitnessFonts[head][row[0]],rec.slot);assert.equal(hash(read(rec.font)),rec.fontSha256);}
   else assert.equal(row[7],glyph.image);
  }
 }
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 assert.equal(e.examples[0].frame,4);assert.equal(e.frames[4].display,e.examples[0].text);
}
console.log('PASS five complete source-backed courses, 15 archive and 5 independently attested CC0 seal images; reject changed source, forged ID and modified PNG.');
