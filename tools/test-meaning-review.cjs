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
