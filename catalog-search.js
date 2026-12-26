'use strict';

window.AncientCatalogSearch = (() => {
  const partialMatchPenalty = 20;
  const normalize = (value) => String(value ?? '').normalize('NFKD').toLowerCase()
    .replace(/[\p{M}\s·《》〈〉「」『』“”‘’()\/、，,。；;：:！？!?]/gu, '');

  function materialNumbers(terms) {
    return terms.flatMap((term) => Array.from(
      normalize(term).matchAll(/(?:甲骨文合集|殷周金文集成|合集|集成|京津|[孫孙]子|合)(\d+)([正反]?)/g),
      ([, number, side]) => side ? [number, number + side] : [number]
    ).flat());
  }

  function getExamples(entry, frames) {
    const examples = [...(entry.examples ?? [])];
    const indexed = new Set(examples.map(({ text }) => normalize(text)));
    function add(example) {
      const text = normalize(example.text);
      if (!text || indexed.has(text)) return;
      indexed.add(text);
      examples.push(example);
    }

    for (const sense of entry.meanings ?? []) {
      add({ text: sense.example, citation: sense.citation, sourceId: sense.sourceId, frame: sense.frame, highlight: sense.highlight });
    }
    for (const [frame, item] of frames.entries()) {
      if (!item.display || (item.visual !== 'text' && !item.citations?.length)) continue;
      const lines = item.display.split('\n');
      const citations = item.citations ?? [];
      lines.forEach((text, index) => {
        const citation = citations.length === 1 ? citations[0] : citations.length === lines.length ? citations[index] : undefined;
        const sourceId = citation?.sourceId ?? (item.sourceIds?.length === 1 ? item.sourceIds[0] : undefined);
        add({ text, citation: citation?.label, sourceId, frame });
      });
    }
    return examples;
  }

  function exampleMatch(example) {
    const { id, text, citation, sourceId, frame } = example;
    return {
      note: `文例 · ${citation || text}`,
      frame,
      highlight: example.highlight || text,
      sourceId,
      ...(id ? { example: id } : {})
    };
  }

  function indexEntry(entry, glyphs, radicals) {
    const frames = entry.frames ?? [];
    const relations = entry.relations ?? [];
    const parts = entry.parts ?? [];
    const candidates = [];
    function add(rank, terms, match = {}, exactOnly = false, exactHan = '') {
      const words = [...new Set(terms.map(normalize).filter(Boolean))];
      if (words.length) candidates.push({ rank, words, match, exactOnly, exactHan });
    }

    const isMaterial = entry.kind === 'material';
    if (!isMaterial) {
      add(0, [entry.title, ...relations.filter(({ type }) => type === '繁体').map(({ label }) => label)], {}, true);
    }

    if (entry.kind === 'archive') {
      for (const from of entry.lookupAliases ?? []) {
        add(1, [from], { note: `规范字 · ${from} → ${entry.title}` }, true, from);
      }
    }

    const examples = getExamples(entry, frames);
    const examplesById = new Map(examples.filter(({ id }) => id).map((example) => [example.id, example]));
    for (const example of examples) {
      const match = exampleMatch(example);
      add(8, [example.text], match);
      add(7, [example.citation, ...materialNumbers([example.citation])], match);
    }

    for (const sense of entry.meanings ?? []) {
      if (!sense.searchMatch) continue;
      const example = examplesById.get(sense.examples?.[0]) ?? (sense.example && examples.find(({ text, sourceId, frame }) =>
        sourceId === sense.sourceId && frame === sense.frame && normalize(text) === normalize(sense.example)));
      add(6, sense.searchMatch.terms ?? [], {
        ...(example ? exampleMatch(example) : { frame: sense.frame, highlight: sense.highlight, sourceId: sense.sourceId }),
        note: sense.searchMatch.label
      }, true);
    }

    const glyphKeys = entry.witnesses ?? frames.map(({ glyph }) => glyph).filter(Boolean);
    for (const key of new Set(glyphKeys)) {
      if (!Object.hasOwn(glyphs, key)) continue;
      const { label, source, alt } = glyphs[key];
      const terms = [label, source, alt];
      add(isMaterial ? 4 : 9, [...terms, ...materialNumbers(terms)], {
        note: `字形 · ${label}`, frame: frames.findIndex(({ glyph }) => glyph === key), witness: key
      });
    }

    for (const [archiveId, references] of entry.archiveRefs ?? []) {
      for (const [witness, number, book] of references) {
        const terms = [number, book].filter(Boolean);
        const sourceId = witness.slice(witness.indexOf('-') + 1);
        const expanded = number?.startsWith('合') && /^合\d/.test(number) ? `甲骨文合集${number.slice(1)}`
          : number?.startsWith('集成') ? `殷周金文集成${number.slice(2)}` : '';
        add(11, [...terms, expanded, sourceId, sourceId.replace('_', '.'), ...materialNumbers(terms)], {
          note: `字形材料 · ${terms.join(' · ')}`, archiveId, witness
        });
      }
    }

    for (const label of entry.materialIds ?? []) {
      const term = normalize(label);
      const frame = frames.findIndex((item) => [item.evidence, item.title].some((value) => normalize(value).includes(term)));
      const evidence = frames[frame]?.evidence;
      add(isMaterial ? 4 : 12, [label], evidence
        ? { note: `文例 · ${evidence.replace(/。$/, '')}`, frame }
        : { note: `资料编号 · ${label}` });
    }

    for (const relation of relations) {
      add(10, [relation.label, relation.materialId], { note: `${relation.type} · ${relation.label}`, relation });
    }
    for (const reading of entry.readings ?? []) {
      add(11, [reading.label], { note: `释读 · ${reading.label}`, frame: reading.frame, sourceId: reading.sourceId });
    }
    for (const pinyin of entry.pinyin?.split('·') ?? []) {
      add(13, [pinyin], { note: `读音 · ${pinyin.trim()}` });
    }
    for (const part of parts) add(14, [part], { note: `部件 · ${part}` });
    for (const alias of entry.aliases ?? []) add(15, [alias], { note: `相关检索词 · ${alias}` });
    add(16, [entry.title]);

    return { entry, candidates, radical: radicals[entry.id]?.[1], parts: new Set(parts), periods: new Set(entry.periods) };
  }

  function bestMatch(candidates, term, raw) {
    let result;
    for (const { words, rank, match, exactOnly, exactHan } of candidates) {
      if (exactHan && raw !== exactHan) continue;
      const exact = words.includes(term);
      if (!exact && (exactOnly || !words.some((word) => word.includes(term)))) continue;
      const score = exact ? rank : rank + partialMatchPenalty;
      if (!result || score < result.score) result = { score, match };
    }
    return result;
  }

  function create(entries, glyphs, radicals) {
    const index = entries.map((entry) => indexEntry(entry, glyphs, radicals));
    return {
      query({ q = '', radical = '', part = '', period = '' } = {}) {
        const term = normalize(q);
        const radicalNumber = Number(radical);
        const hits = [];
        for (const record of index) {
          if ((radical && record.radical !== radicalNumber) || (part && !record.parts.has(part)) || (period && !record.periods.has(period))) continue;
          const result = term ? bestMatch(record.candidates, term, String(q).trim()) : { score: 0, match: {} };
          if (result) hits.push({ entry: record.entry, ...result });
        }
        if (term) hits.sort((left, right) => left.score - right.score);
        return hits.map(({ entry, match }) => ({ entry, match: { ...match } }));
      }
    };
  }

  return { create };
})();
