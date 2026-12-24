'use strict';

const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');
const context = vm.createContext({ window: {} });
const load = file => vm.runInContext(readFileSync(join(root, file), 'utf8'), context, { filename: file });
for (const file of [
  'entries.js', 'glyphs.js', 'batch-glyphs.js', 'batch-nature.js', 'batch-body.js',
  'batch-objects.js', 'batch-catalog.js', 'evidence-catalog.js', 'meaning-scene-catalog.js',
  'meaning-scenes-nature.js', 'meaning-scenes-body.js', 'meaning-scenes-objects.js',
  'archive-explanations.js', 'meaning-scenes-archive.js', 'archive/index.js'
]) {
  load(file);
}

// Load registered family artwork in deterministic order, without allowing a
// metadata field to select arbitrary script paths.
const allowedBundles = new Set(['nature', 'animals', 'objects', 'materials', 'human']);
const families = new Map();
for (const [id, explanation] of Object.entries(context.window.ZimaiArchiveExplanations)) {
  if (explanation.bundle === undefined) continue;
  if (!allowedBundles.has(explanation.bundle) || explanation.kind !== 'meaning') {
    throw new Error(`Unknown archive animation bundle for ${id}: ${explanation.bundle}`);
  }
  if (!families.has(explanation.bundle)) families.set(explanation.bundle, new Set());
  families.get(explanation.bundle).add(id);
}
if (families.size) load('meaning-scenes-archive-bulk-shared.js');
for (const [bundle, expected] of [...families.entries()].sort()) {
  const previous = new Map(Object.entries(context.window.ANCIENT_MEANING_SCENES));
  load(`meaning-scenes-archive-bulk-${bundle}.js`);
  const current = context.window.ANCIENT_MEANING_SCENES;
  const added = Object.keys(current).filter(id => !previous.has(id));
  if (added.length !== expected.size || added.some(id => !expected.has(id)) ||
      [...previous].some(([id, scene]) => current[id] !== scene)) {
    throw new Error(`Archive bundle ${bundle} does not match its registered ids`);
  }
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
const loadedShards = new Set();
const archiveRows = new Map(ZimaiArchiveIndex.rows.map(row => [row[0], row]));
for (const [id, explanation] of Object.entries(ZimaiArchiveExplanations)) {
  const character = String.fromCodePoint(Number.parseInt(id.slice(1), 16));
  const row = archiveRows.get(character);
  if (!row) {
    errors.push(`Missing archive entry ${id}`);
    continue;
  }
  const filename = `archive/shards/${row[5]}.js`;
  if (!loadedShards.has(filename)) { load(filename); loadedShards.add(filename); }
  const witness = context.window.ZimaiArchiveShards[row[5]][character].find(([key]) => key === explanation.witness);
  if (!witness) errors.push(`Missing archive witness ${explanation.witness} for ${id}`);
  if (explanation.bundle !== undefined) {
    if (!witness || witness[6] !== explanation.glyphUrl || witness[7] !== explanation.image || witness[8] !== 'CC-BY-4.0') {
      errors.push(`${id} must preserve its exact credited archive witness and license`);
    }
    if (!/^https:\/\//.test(explanation.source) || !explanation.sourceLabel || !explanation.note ||
        !explanation.gloss || !explanation.label || !explanation.phase) {
      errors.push(`${id} is missing an explicit source, meaning, or interpretation note`);
    }
    if (explanation.noMorph !== true) errors.push(`${id} must remain a semantic illustration until its reconstruction is separately evidenced`);
    try { readFileSync(join(root, explanation.image), 'utf8'); }
    catch { errors.push(`Missing original SVG ${explanation.image}`); }
  }
  if (explanation.kind === 'meaning') {
    if (!scenes[id]?.draw || !scenes[id]?.drawSubject) errors.push(`Missing scene artwork for ${id}`);
    // New semantic-only entries display the raw credited SVG separately and
    // never need a large embedded raster-morph fallback; preserve legacy masks.
    if (explanation.bundle === undefined || !explanation.noMorph) assets.add(explanation.image);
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
