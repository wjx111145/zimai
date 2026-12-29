'use strict';

// Separate from the historical archive: records here are dictionary citations.
window.ZimaiDictionaryOnly = (() => {
  const requests = new Map();
  const idFor = c => c.codePointAt(0).toString(16);
  function recordFor(head) {
    if (!/^\p{Script=Han}$/u.test(head)) return;
    const item = window.ZimaiDictionaryIndex?.[head];
    if (item) return { head, sourceHead: item[0], chunk: item[1], id: idFor(head) };
    const xref = window.ZimaiDictionaryXrefIndex?.[head];
    if (xref) return { head, sourceHead: xref[0], chunk: xref[1], id: idFor(head), reference: true };
    const learner = window.ZimaiDictionaryLearnerIndex?.[head];
    if (learner) return { head, sourceHeads: learner[0], sourceHead: learner[0].join('、'), chunk: learner[1], id: idFor(head), learner: true };
    const bilingual = window.ZimaiDictionaryBilingualIndex?.[head];
    if (bilingual) return { head, sourceHeads: bilingual[0], sourceHead: bilingual[0].join('、'), chunk: bilingual[1], id: idFor(head), bilingual: true };
  }
  function lookup(query, catalog, curated) {
    const head = String(query ?? '').trim();
    if (!catalog) return;
    const record = recordFor(head);
    if (!record) return;
    // New real archive or curated head always takes precedence.
    if (catalog.byId.has('u' + idFor(head)) ||
        curated.some(e => e.kind !== 'material' && (e.title === head || e.relations.some(r => r.type === '繁体' && r.label === head)))) return;
    if (catalog.searchable.some(e => e.lookupAliases?.includes(head))) return;
    return record;
  }
  function fromRoute(id) {
    if (!/^[0-9a-f]{4,6}$/u.test(id ?? '')) return;
    const cp = Number.parseInt(id, 16);
    if (cp > 0x10ffff) return;
    return recordFor(String.fromCodePoint(cp));
  }
  async function rows(record) {
    const chunk = record.chunk;
    if (!(record.bilingual ? /^m[0-9a-f]{2}$/u : record.learner ? /^l[0-9a-f]{2}$/u : record.reference ? /^x[0-9a-f]{2}$/u : /^d[0-9a-f]{2}$/u).test(chunk)) throw new Error('Invalid dictionary chunk');
    if (!requests.has(chunk)) requests.set(chunk, new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = (record.bilingual ? 'archive/dictionary-bilingual/' : record.learner ? 'archive/dictionary-learner/' : record.reference ? 'archive/dictionary-xref/' : 'archive/dictionary-only/') + chunk + '.js';
      tag.onload = resolve;
      tag.onerror = () => { requests.delete(chunk); tag.remove(); reject(new Error('Dictionary data load failed')); };
      document.head.append(tag);
    }));
    await requests.get(chunk);
    if (record.bilingual) {
      const found = window.ZimaiDictionaryBilingualRows?.[chunk]?.[record.head];
      const validSource = line => {
        const match = typeof line === 'string' && /^(\S+) (\S+) \[([^\]]+)\] \/.*\/$/u.exec(line);
        return match && match[2] === record.head && record.sourceHeads.includes(match[1]);
      };
      if (!found?.sourceRows?.length || !found.sourceRows.every(validSource) ||
          !record.sourceHeads.every(head => found.sourceRows.some(line => line.startsWith(head + ' '))) ||
          !found?.glosses?.length || found.glosses.some(row => !Array.isArray(row) || row.length !== 2 ||
          row.some(text => typeof text !== 'string' || !text.trim()))) {
        requests.delete(chunk);
        throw new Error('Missing bilingual dictionary data');
      }
      return found;
    }
    if (record.learner) {
      const found = window.ZimaiDictionaryLearnerRows?.[chunk]?.[record.head];
      if (!found?.length || found.some(r => r.length !== 15 || !record.sourceHeads.includes(r[0]) || typeof r[13] !== 'string' || !r[13].trim()) ||
          record.sourceHeads.some(head => !found.some(r => r[0] === head))) {
        requests.delete(chunk);
        throw new Error('Missing learner dictionary row');
      }
      return found;
    }
    const found = record.reference ? window.ZimaiDictionaryXrefRows?.[chunk]?.[record.head] : window.ZimaiDictionaryRows?.[chunk]?.[record.sourceHead];
    if (!found?.length || (record.reference && found.length < 2) || found.some((r,i) => r[0] !== (record.reference && i === 0 ? record.head : record.sourceHead) || typeof r[15] !== 'string' || !r[15].trim())) {
      requests.delete(chunk);
      throw new Error('Missing source row');
    }
    return found;
  }
  return { lookup, fromRoute, rows };
})();
