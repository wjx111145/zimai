'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto'),assert=require('node:assert/strict'),root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p)),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
global.window={};for(const f of ['entries','glyphs','batch-glyphs','batch-nature','batch-body','batch-objects','batch-catalog','meaning-scene-catalog','archive/shards/c010','archive/witness-fonts'])require(path.join(root,f+'.js'));
const id='gan-riverbank',e=window.ANCIENT_ENTRIES.find(e=>e.id===id),rec=JSON.parse(read('assets/glyphs/batch/curated-gan30eve-sources.json')).records;
assert.equal(e.title,'干');assert.equal(e.frames.length,5);assert.equal(e.witnesses.length,4);assert.equal(window.AncientMeaningCatalog.get(id).glyph,id+'-oracle');assert.equal(e.aliases.includes('乾'),false);assert.equal(e.aliases.includes('幹'),false);
for(const [i,s] of ['oracle','bronze','seal','clerical'].entries()){
 const k=id+'-'+s,r=rec[k],g=window.ANCIENT_GLYPHS[k],row=window.ZimaiArchiveShards.c010['干'].find(x=>x[0]===r.witnessId);
 assert.equal(e.frames[i].glyph,k);assert.equal(sha(read(g.image)),r.sha256);assert.equal(g.url,row[6]);assert.equal(row[1],i);assert.equal(window.ZimaiWitnessFonts['干'][r.witnessId],r.slot);if(i)assert.equal(e.frames[i].compareWith,e.frames[i-1].glyph);
}
assert.ok(e.sources.some(s=>s.id==='original-rubbing'&&s.url.endsWith('#page=167')));
assert.ok(sha(read('archive/illustrations/gan-qian-2-27-5.png'))===read('archive/illustrations/gan-qian-2-27-5.md').toString().match(/PNG SHA256 `([0-9a-f]+)`/)[1]);
console.log('PASS 干 four exact witnesses and independent 1911 original crop, traditional heads distinct');
