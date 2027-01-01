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
    const classical = window.ZimaiDictionaryClassicalIndex?.[head];
    if (classical) return { head, sourceHead: classical[0], chunk: classical[1], id: idFor(head), classical: true, relatedModern: classical[2] === 'related-modern' };
    const words = window.ZimaiDictionaryWordIndex?.[head];
    if (words) return { head, sourceHead: words[0].join('、'), chunk: words[1], id: idFor(head), wordReference: true };
  }
  function lookup(query, catalog, curated) {
    const head = String(query ?? '').trim();
    if (!catalog) return;
    const wordHead = window.ZimaiDictionaryWordQueries?.[head];
    const record = recordFor(wordHead || head);
    if (!record || record.relatedModern) return;
    if (wordHead) return record.wordReference ? record : undefined;
    // New real archive or curated head always takes precedence.
    if (catalog.byId.has('u' + idFor(head)) ||
        curated.some(e => e.kind !== 'material' && (e.title === head || e.relations.some(r => r.type === '繁体' && r.label === head)))) return;
    if (catalog.searchable.some(e => e.lookupAliases?.includes(head))) return;
    return record;
  }
  // Specific, reviewed homograph: keep the historical archive entry first.
  function modernRelated(query, catalog) {
    const h = String(query ?? '').trim();
    const r = recordFor(h);
    if (r?.relatedModern && catalog?.byId.has('u' + r.id)) return r;
  }
  function fromRoute(id) {
    if (!/^[0-9a-f]{4,6}$/u.test(id ?? '')) return;
    const cp = Number.parseInt(id, 16);
    if (cp > 0x10ffff) return;
    return recordFor(String.fromCodePoint(cp));
  }
  async function rows(record) {
    const chunk = record.chunk;
    if (!(record.wordReference ? /^w[0-9a-f]{2}$/u : record.classical ? /^h[0-9a-f]{2}$/u : record.bilingual ? /^m[0-9a-f]{2}$/u : record.learner ? /^l[0-9a-f]{2}$/u : record.reference ? /^x[0-9a-f]{2}$/u : /^d[0-9a-f]{2}$/u).test(chunk)) throw new Error('Invalid dictionary chunk');
    if (!requests.has(chunk)) requests.set(chunk, new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = (record.wordReference ? 'archive/dictionary-word/' : record.classical ? 'archive/dictionary-classical/' : record.bilingual ? 'archive/dictionary-bilingual/' : record.learner ? 'archive/dictionary-learner/' : record.reference ? 'archive/dictionary-xref/' : 'archive/dictionary-only/') + chunk + '.js';
      tag.onload = resolve;
      tag.onerror = () => { requests.delete(chunk); tag.remove(); reject(new Error('Dictionary data load failed')); };
      document.head.append(tag);
    }));
    await requests.get(chunk);
    if (record.wordReference) {
      const data = window.ZimaiDictionaryWordRows?.[chunk]?.[record.head];
      const nonempty = x => typeof x === 'string' && x.trim().length > 0;
      const url = x => nonempty(x) && /^https:\/\//u.test(x);
      const goodSource = x => x && nonempty(x.label) && url(x.url) && (x.quote === undefined || nonempty(x.quote));
      const goodWord = x => x && nonempty(x.word) && x.word.includes(record.head) && nonempty(x.traditional) && nonempty(x.reading) && nonempty(x.gloss) && url(x.url) && (!x.historical || goodSource(x.historical));
      const goodRegion = x => x && nonempty(x.region) && nonempty(x.reading) && nonempty(x.gloss) && x.sources?.length && x.sources.every(goodSource);
      if (!data?.words?.length || !data.words.every(goodWord) || (data.regional && !data.regional.every(goodRegion))) { requests.delete(chunk); throw new Error('Missing word reference data'); }
      return data;
    }
    if (record.classical) {
      const found = window.ZimaiDictionaryClassicalRows?.[chunk]?.[record.head];
      const nonempty = value => typeof value === 'string' && value.trim().length > 0;
      const goodGloss = row => Array.isArray(row) && row.length === 3 &&
        row.every(nonempty) && ['古义','今义'].includes(row[1]);
      const goodSource = row => Array.isArray(row) && row.length === 4 &&
        nonempty(row[0]) && typeof row[1] === 'string' && /^https:\/\//u.test(row[1]) &&
        typeof row[2] === 'string' && ['公版古籍','现代辞书参考'].includes(row[3]) &&
        (row[3] !== '公版古籍' || nonempty(row[2]));
      if (!found?.glosses?.length || !found.glosses.every(goodGloss) ||
          !found?.sources?.length || !found.sources.every(goodSource) ||
          !found.sources.some(row=>row[3]==='公版古籍')) {
        requests.delete(chunk);
        throw new Error('Missing source-backed dictionary data');
      }
      return found;
    }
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
  return { lookup, modernRelated, fromRoute, rows };
})();
