'use strict';
// Test the real archive loader against a controlled script-loading surface.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const loader = fs.readFileSync(path.join(__dirname, '../archive-catalog.js'), 'utf8');
const kit = 'meaning-scenes-archive-bulk-shared.js';
const nature = 'meaning-scenes-archive-bulk-nature.js';
const animals = 'meaning-scenes-archive-bulk-animals.js';
function fixture(failed = []) {
  const failures = new Set(failed);
  const calls = [];
  const draw = () => {};
  const window = { ZimaiArchiveExplanations: {
    a: { bundle: 'nature' }, b: { bundle: 'nature' }, c: { bundle: 'animals' },
    legacy: {}, invalid: { bundle: '../unexpected' }
  }};
  const context = vm.createContext({ window, document: {
    createElement() { return { remove() {} }; },
    head: { append(tag) {
      calls.push(tag.src);
      queueMicrotask(() => {
        if (failures.delete(tag.src)) return tag.onerror();
        switch (tag.src) {
          case 'meaning-scene-player.js': window.AncientMeaningPlayer = {}; break;
          case kit: window.ZimaiArchiveSceneKit = {}; break;
          case nature:
            assert.ok(window.ZimaiArchiveSceneKit, 'shared kit must load before family');
            Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, { a: { draw }, b: { draw } }); break;
          case animals:
            assert.ok(window.ZimaiArchiveSceneKit, 'shared kit must load before family');
            Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, { c: { draw } }); break;
          case 'meaning-scenes-archive.js': Object.assign(window.ANCIENT_MEANING_SCENES ??= {}, { legacy: { draw } }); break;
          default: throw new Error(`Unexpected script ${tag.src}`);
        }
        tag.onload();
      });
    }}
  }});
  vm.runInContext(loader, context);
  return { archive: window.ZimaiArchive, calls, window };
}
(async () => {
  {
    const { archive, calls } = fixture();
    const data = await Promise.all([archive.meaningPlayer('a'), archive.meaningPlayer('b')]);
    assert.equal(data.length, 2);
    assert.deepEqual(calls.sort(), [kit, nature, 'meaning-scene-player.js'].sort());
    await archive.meaningPlayer('c');
    assert.equal(calls.filter(x => x === kit).length, 1);
    assert.equal(calls.filter(x => x === animals).length, 1);
    await archive.meaningPlayer('legacy');
    assert.equal(calls.filter(x => x === 'meaning-scenes-archive.js').length, 1);
    assert.equal(calls.filter(x => x === nature).length, 1);
    console.log('PASS lazy family choice, concurrent cache, legacy preservation');
  }
  {
    const { archive, calls } = fixture([nature]);
    await assert.rejects(archive.meaningPlayer('a'), /Cannot load/);
    await archive.meaningPlayer('a');
    assert.equal(calls.filter(x => x === kit).length, 1);
    assert.equal(calls.filter(x => x === nature).length, 2);
    console.log('PASS family retries without reloading shared kit');
  }
  {
    const { archive, calls } = fixture();
    await assert.rejects(archive.meaningPlayer('invalid'), /Unknown archive animation bundle/);
    assert.equal(calls.length, 0);
    console.log('PASS invalid bundle cannot request a dynamic script');
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
