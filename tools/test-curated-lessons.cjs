'use strict';

// Records-only mode checks the authored data independently while the glyph and
// scene modules are being integrated. Default additionally checks actual artwork.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({ window: {} });
function load(filename) {
  vm.runInContext(fs.readFileSync(path.join(root, filename), 'utf8'), context, { filename });
}
for (const file of ['entries.js', 'radicals.js', 'archive/index.js']) load(file);
const window = context.window;
const lessons = [
  ['field','田',102,'0979','bronze-34_E0A7','seal-27_7530','clerical-94_E630','王其省田','28628'],
  ['gate','門',169,'0849','bronze-33_EEA4','seal-27_9580','clerical-93_F40B','王于宗門逆羌','32035'],
  ['cart','車',159,'1000','bronze-34_E378','seal-27_8ECA','clerical-94_E990','車馬','11450'],
  ['forest','林',75,'0458','bronze-32_EA53','seal-27_6797','clerical-92_E975','乎（呼）取（娶）女于林','9471正']
];
const eras = ['甲骨文','金文','小篆','隶书'];
const kinds = ['oracle','bronze','seal','clerical'];
const recordsOnly = process.argv.includes('--records-only');
if (!recordsOnly) {
  for (const file of ['glyphs.js','batch-glyphs.js','batch-nature.js','batch-body.js','batch-objects.js','batch-catalog.js',
    'meaning-scene-catalog.js','evidence-catalog.js']) load(file);
  assert.equal(window.AncientEvidenceCatalog.validate(window.ANCIENT_ENTRIES, window.ANCIENT_GLYPHS).length,0,
    'complete curated catalog should pass evidence validation');
  const bundles = new Set(lessons.map(([id]) => window.AncientMeaningCatalog.get(id)?.bundle));
  for (const bundle of bundles) { assert.ok(bundle,'meaning scene bundle exists'); load(bundle); }
}
for (const [id,title,radical,oracle,bronze,seal,clerical,example,citation] of lessons) {
  const entry = window.ANCIENT_ENTRIES.filter(e => e.id === id);
  assert.equal(entry.length,1,id);
  const lesson = entry[0];
  assert.equal(lesson.title,title);
  assert.equal(window.ANCIENT_RADICALS[id][1],radical);
  assert.equal(lesson.frames.length,5,'four artifact frames plus a cited example');
  assert.equal(lesson.frames[4].display,example);
  assert.equal(lesson.examples[0].text,example);
  assert.ok(lesson.examples[0].citation.includes(citation));
  assert.equal(lesson.examples[0].frame,4);
  assert.equal(lesson.meanings[1].highlight,example);
  assert.equal(lesson.meanings[1].frame,4);
  const sources = new Set(lesson.sources.map(s=>s.id));
  const row = window.ZimaiArchiveIndex.rows.find(([titleInArchive])=>titleInArchive===title);
  assert.ok(row,'archive head preserved');
  load('archive/shards/'+row[5]+'.js');
  const witnesses = window.ZimaiArchiveShards[row[5]][title];
  const ids = ['oracle-'+oracle,bronze,seal,clerical];
  for(let i=0;i<4;i++) {
    const artifact = witnesses.find(w=>w[0]===ids[i]);
    assert.ok(artifact,'verified archive witness '+ids[i]);
    assert.equal(artifact[1],i,'matching historical period');
    assert.equal(lesson.periods[i],eras[i]);
    const key = id+'-'+kinds[i];
    assert.equal(lesson.witnesses[i],key);
    const frame = lesson.frames[i];
    assert.equal(frame.glyph,key);
    assert.equal(frame.visual,'character');
    if (i) assert.equal(frame.compareWith,id+'-'+kinds[i-1]);
    assert.ok(frame.sourceIds.every(s=>sources.has(s)));
    if (!recordsOnly) {
      const glyph = window.ANCIENT_GLYPHS[key];
      assert.ok(glyph,'actual registered glyph '+key);
      assert.equal(glyph.period,eras[i]);
      assert.ok(fs.existsSync(path.join(root,glyph.image)),'local image exists');
      assert.match(glyph.image,/\.svg$/);
      assert.ok(glyph.source && glyph.license && glyph.url && glyph.alt,'complete glyph attribution');
      if(i===0) assert.equal(glyph.image,artifact[7],'JGW target is the original archived SVG');
      else assert.ok(glyph.source.includes(artifact[5]) || glyph.source.includes(artifact[5].replace('_','.')),
        'derived outline identifies the exact source ID');
    }
  }
  const mark = lesson.frames[0].shapeMarks;
  const original = witnesses.find(w=>w[0]===ids[0]);
  const svg = fs.readFileSync(path.join(root, original[7]),'utf8');
  const dimensions = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(dimensions);
  assert.ok(Math.abs(mark.ratio - +dimensions[1]/+dimensions[2]) < 0.000001,'shape mask ratio equals raw SVG viewBox');
  assert.equal(mark.glyph,id+'-oracle');
  assert.ok(mark.boxes.length>=2);
  for(const box of mark.boxes) assert.ok(box.label && box.x>=0 && box.y>=0 && box.w>0 && box.h>0 &&
    box.x+box.w<=100 && box.y+box.h<=100,'component boxes remain within the real glyph viewBox');
  assert.equal(lesson.meanings[0].label,'本义');
  assert.equal(lesson.meanings[0].sourceId,'cuhk-'+id);
  if (!recordsOnly) {
    const sceneMeta = window.AncientMeaningCatalog.get(id);
    assert.equal(sceneMeta.glyph,id+'-oracle');
    assert.equal(sceneMeta.sourceId,'cuhk-'+id);
    assert.equal(typeof window.ANCIENT_MEANING_SCENES[id]?.draw,'function');
    assert.equal(typeof window.ANCIENT_MEANING_SCENES[id]?.drawSubject,'function');
  }
  console.log('PASS',id,title,recordsOnly?'authored evidence records':'records, witnesses and scene');
}
