'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const main={addEventListener(){}};
const window={addEventListener(){},ZimaiArchive:{}};
const document={querySelector:()=>main,getElementById:()=>({addEventListener(){}})};
const ctx=vm.createContext({window,document,URLSearchParams});
for(const f of ['entries.js','glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js','radicals.js','exhibits.js','meaning-scene-catalog.js','catalog-search.js'])vm.runInContext(read(f),ctx,{filename:f});
vm.runInContext(read('app.js').replace(/\nrenderRoute\(\);\s*$/,'\n'),ctx,{filename:'app.js'});
const marked=window.ANCIENT_ENTRIES.flatMap(e=>e.frames.filter(f=>f.shapeMarks).map(f=>({e,f})));
assert.ok(marked.length>=29,'existing annotated entries preserved');
const collisions=[];
for(const {e,f} of marked){
 const html=vm.runInContext(`renderStage(getEntry(${JSON.stringify(e.id)}).frames[${e.frames.indexOf(f)}],getEntry(${JSON.stringify(e.id)}),'stage')`,ctx);
 const labels=[...html.matchAll(/class="shape-mark([^"]*)"[^>]+style="([^"]*)">[\s\S]*?<span class="shape-mark-label">([^<]+)/g)].map(([,cl,style,label],i)=>{
  const prop=k=>Number(style.match(new RegExp('--'+k+':([\\d.]+)%'))?.[1]);
  const y=Number.isFinite(prop('label-y'))?prop('label-y'):prop('y')+prop('h')/2;
  assert.equal(label,f.shapeMarks.boxes[i].label);
  assert.ok(y>=0 && y<=100,'label center stays within glyph height');
  for(const k of ['x','y','w','h'])assert.equal(prop(k),f.shapeMarks.boxes[i][k],e.id+' original mark geometry preserved');
  return {label,side:cl.includes('mark-label-left')?'left':'right',y};
 });
 assert.equal(labels.length,f.shapeMarks.boxes.length);
 // Smallest radical preview ink-size 82px; wide glyphs are shorter. Conservative
 // 18px label line height is the maximum declared font size times line-height.
 const minHeight=82/Math.max(1,f.shapeMarks.ratio);
 for(let i=0;i<labels.length;i++)for(let j=i+1;j<labels.length;j++){
  const a=labels[i],b=labels[j];
  if(a.side===b.side&&Math.abs(a.y-b.y)*minHeight/100<18)collisions.push(e.title+': '+a.label+' / '+b.label);
 }
}
assert.deepEqual(collisions,[],'no same-side overlapping labels across the curated glyph inventory');
assert.match(read('styles.css'),/top:\s*var\(--label-y\)/,'display the tested label position');
console.log('PASS all '+marked.length+' marked entries retain exact glyph boxes and avoid label collisions');
