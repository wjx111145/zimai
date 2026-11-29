'use strict';

const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');
const context = vm.createContext({ window: {} });
for (const file of [
  'entries.js', 'glyphs.js', 'batch-glyphs.js', 'batch-nature.js', 'batch-body.js',
  'batch-objects.js', 'batch-catalog.js', 'evidence-catalog.js', 'meaning-scene-catalog.js',
  'meaning-scenes-nature.js', 'meaning-scenes-body.js', 'meaning-scenes-objects.js',
  'archive-explanations.js', 'meaning-scenes-archive.js', 'archive/index.js'
]) {
  vm.runInContext(readFileSync(join(root, file), 'utf8'), context, { filename: file });
}

const {
  ANCIENT_ENTRIES: entries, ANCIENT_GLYPHS: glyphs, ANCIENT_MEANING_SCENES: scenes,
  AncientEvidenceCatalog, AncientMeaningCatalog, ZimaiArchiveExplanations, ZimaiArchiveIndex
} = context.window;
const errors = AncientEvidenceCatalog.validate(entries, glyphs);
const byId = new Map(entries.map((entry) => [entry.id, entry]));
const assets = new Set();

for (const [id, meaning] of AncientMeaningCatalog.entries()) {
  const entry = byId.get(id);
  const scene = scenes[id];
  if (!entry || !scene?.draw) errors.push(`Missing entry or scene for ${id}`);
  if (meaning.sourceId && !entry?.sources.some((source) => source.id === meaning.sourceId)) {
    errors.push(`${id} uses an unknown meaning source ${meaning.sourceId}`);
  }
  if (!meaning.glyph) continue;
  const glyph = glyphs[meaning.glyph];
  if (!entry?.witnesses.includes(meaning.glyph) || !scene?.drawSubject || !glyph?.image?.endsWith('.svg')) {
    errors.push(`${id} needs a subject and a valid SVG witness ${meaning.glyph}`);
  } else {
    assets.add(glyph.image);
  }
}
for (const id of Object.keys(scenes)) {
  if (!AncientMeaningCatalog.get(id) && ZimaiArchiveExplanations[id]?.kind !== 'meaning') errors.push(`Unlisted meaning scene ${id}`);
}
for (const [id, explanation] of Object.entries(ZimaiArchiveExplanations)) {
  const character = String.fromCodePoint(Number.parseInt(id.slice(1), 16));
  const row = ZimaiArchiveIndex.rows.find(([title]) => title === character);
  if (!row) {
    errors.push(`Missing archive entry ${id}`);
    continue;
  }
  const filename = `archive/shards/${row[5]}.js`;
  vm.runInContext(readFileSync(join(root, filename), 'utf8'), context, { filename });
  if (!context.window.ZimaiArchiveShards[row[5]][character].some(([witness]) => witness === explanation.witness)) {
    errors.push(`Missing archive witness ${explanation.witness} for ${id}`);
  }
  if (explanation.kind === 'meaning') {
    if (!scenes[id]?.draw || !scenes[id]?.drawSubject) errors.push(`Missing scene artwork for ${id}`);
    assets.add(explanation.image);
  }
}
if (errors.length) throw new Error(errors.join('\n'));

const masks = Object.fromEntries([...assets].sort().map((filename) => [filename, readFileSync(join(root, filename), 'utf8')]));
const contents = `'use strict';\n\n// Generated from the listed witnesses by tools/prepare-data.cjs.\nwindow.ANCIENT_MEANING_GLYPH_MASKS = ${JSON.stringify(masks, null, 2)};\n`;
const destination = join(root, 'meaning-glyph-masks.js');
if (process.argv.includes('--check')) {
  if (readFileSync(destination, 'utf8') !== contents) throw new Error('Glyph mask bundle is out of date. Run node tools/prepare-data.cjs.');
} else {
  writeFileSync(destination, contents, 'utf8');
}
console.log(`Validated ${entries.length} records, ${Object.keys(glyphs).length} glyphs and ${assets.size} bundled animation targets.`);
