'use strict';
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p));
global.window={};
for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog']) require(path.join(root,f+'.js'));
require(path.join(root,'archive/index.js'));require(path.join(root,'archive/witness-fonts.js'));
const prov=JSON.parse(read('assets/glyphs/batch/curated-heart-boat-sources.json'));
const hash=d=>crypto.createHash('sha256').update(d).digest('hex');
const blob=d=>crypto.createHash('sha1').update('blob '+d.length+'\0').update(d).digest('hex');
assert.equal(Object.keys(prov.records).length,8);
for(const [id,char,examples] of [['heart','心',['王有心征']],['boat','舟',['汎彼柏舟，亦汎其流','屯三舟為一航']]]) {
 const candidates=window.ANCIENT_ENTRIES.filter(e=>e.id===id);
 assert.equal(candidates.length,1);
 const entry=candidates[0];assert.equal(entry.frames.length,4+examples.length);
 assert.deepEqual(entry.examples.map(e=>e.text),examples);
 const index=window.ZimaiArchiveIndex.rows.find(x=>x[0]===char);
 require(path.join(root,'archive/shards',index[5]+'.js'));
 assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');
 for(const [i,p] of ['oracle','bronze','seal','clerical'].entries()){
  const key=id+'-'+p;assert.equal(entry.witnesses[i],key);
  assert.equal(entry.frames[i].glyph,key);assert.equal(entry.frames[i].id,"glyph-"+key);assert.ok(entry.frames[i].sourceIds.includes("artifact-"+p));
  if(i) assert.equal(entry.frames[i].compareWith,entry.witnesses[i-1]);
  const item=prov.records[key],glyph=window.ANCIENT_GLYPHS[key];
  assert.equal(item.character,char);assert.equal(item.period,i);
  const row=window.ZimaiArchiveShards[index[5]][char].find(x=>x[0]===item.witnessId);
  assert.equal(row[1],i);assert.equal(glyph.image,item.image);assert.equal(glyph.url,row[6]);assert.equal(row[8],item.license);
  const b=read(glyph.image);assert.equal(hash(b),item.sha256);
  if(item.font){assert.equal(window.ZimaiWitnessFonts[char][row[0]],item.slot);const f=read(item.font);assert.equal(hash(f),item.fontSha256);assert.equal(blob(f),item.fontGitBlob)}
  else {assert.equal(row[7],item.image);assert.equal(blob(b),item.gitBlob)}
 }
 for(const e of entry.examples){assert.equal(entry.frames[e.frame].display,e.text);assert.equal(entry.frames[e.frame].id,"example-"+e.id);}
}
console.log('PASS eight attested heart/boat witnesses, prior examples and same scene targets');
