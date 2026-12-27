'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const ids=['initial-cloth','overflow','close-vessel','filled-ladle','lightning-stroke','cracking-shell','body-pattern','straight-gaze','count-hundred','few-grains','many-meat','six-sheep'];
// Production lazy loading imports only the named bundle, not every painter.
for(const id of ids){
 const window={},ctx=vm.createContext({window});
 function run(name){vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});}
 run('meaning-scene-catalog.js');
 const row=window.AncientMeaningCatalog.get(id);
 assert.ok(row,id);
 run(row.bundle);
 const scene=window.ANCIENT_MEANING_SCENES?.[id];
 assert.equal(typeof scene?.draw,'function',id+' must exist in declared '+row.bundle);
 assert.equal(typeof scene?.drawSubject,'function',id+' subject must exist in declared '+row.bundle);
}
console.log('PASS each of '+ids.length+' new symbol scene IDs loads in its actual declared lazy bundle');
