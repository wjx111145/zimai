'use strict';
// Pixel-level regression for scenes which had exactly identical opening and
// gather poses. Intentional shared meanings still need a human review.
const assert=require('node:assert/strict');
const {sample, exactDuplicates}=require('./render-meaning-review.cjs');
const pairs=[['sun','dawn'],['wheat','coming'],['stars','timebranch'],['stream','lasting']];
const rows=pairs.flat().map(id=>sample(id));
const duplicates=exactDuplicates(rows);
assert.deepEqual(duplicates,[], 'Distinct lesson meanings must not present exactly the same three scene frames and subject mask');
console.log('PASS distinct real Canvas scene samples for previously identical lesson pairs');
// Compare the whole current collection (including neighboring themes), not only
// previously reported pairs. The shared 其/箕 opening is intentionally the same
// utensil, with distinct source-backed lessons. Do not add exceptions merely
// because a new animation was copied from a different scene.
const allIds=require('./render-meaning-review.cjs').ids;
const allRows=allIds.map(id=>sample(id));
const unreviewed=exactDuplicates(allRows).filter(group=>group.slice().sort().join(',')!=='ji,qi');
assert.deepEqual(unreviewed,[], 'Unreviewed identical semantic opening frames anywhere in the collection');
console.log('PASS whole-collection actual raster comparison for',allRows.length,'opening scenes (known 其/箕 shared utensil retained)');
