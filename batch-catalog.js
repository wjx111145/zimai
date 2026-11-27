'use strict';

(() => {
  const glyphs = window.ANCIENT_GLYPHS;
  const records = window.ANCIENT_BATCH;
  const dictionaryUrl = 'https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/search.php?word=';
  const dictionarySourceId = 'form-and-meaning';

  function createEntry(record) {
    const lookup = record.lookup ?? record.title;
    const url = dictionaryUrl + encodeURIComponent(lookup);
    const character = `「${record.title}」`;
    const witnesses = record.witnesses ?? [];
    const keys = witnesses.filter((key) => Object.hasOwn(glyphs, key));
    const sources = [
      { id: dictionarySourceId, label: `香港中文大学《汉语多功能字库》· ${lookup}`, url, note: '形义解说和古文字用例。' },
      ...(record.sources ?? [])
    ];
    const periodCounts = new Map();
    for (const key of keys) {
      const { period } = glyphs[key];
      periodCounts.set(period, (periodCounts.get(period) ?? 0) + 1);
    }
    const frames = keys.map((key, index) => ({
      id: `glyph-${key}`,
      title: periodCounts.get(glyphs[key].period) > 1 ? glyphs[key].label : `${glyphs[key].period}里的${character}`,
      phase: index === 0 ? '构形' : '字形',
      description: index === 0 ? record.shape : '',
      glyph: key, visual: 'character',
      shapeMarks: record.shapeMarks?.glyph === key ? record.shapeMarks : undefined,
      compareWith: index === 0 ? undefined : keys[index - 1],
      compareCaption: index === 0 ? undefined : `${glyphs[keys[index - 1]].period}与${glyphs[key].period}字形对照`,
      evidence: glyphs[key].label,
      sourceIds: [dictionarySourceId]
    }));
    if (!frames.length) {
      frames.push({ id: 'structure', title: `${character}的构形`, phase: '构形', description: record.shape, visual: 'character', display: lookup,
        evidence: '构形据形义资料整理。', sourceIds: [dictionarySourceId] });
    }
    const authoredExamples = record.examples ?? (record.example ? [{ id: 'ancient-example', ...record.example }] : []);
    const examples = authoredExamples.map((example) => {
      const { id, text, description, citation, url: exampleUrl, note } = example;
      const sourceId = example.sourceId ?? id;
      if (!example.sourceId) {
        sources.push({ id: sourceId, label: citation, url: exampleUrl ?? url,
          note: note ?? (exampleUrl ? '引文或释读参见所链接资料。' : `引文及释读见香港中文大学《汉语多功能字库》「${lookup}」条。`) });
      }
      const frame = frames.length;
      frames.push({ id: `example-${id}`, title: example.title ?? `文例里的${character}`, phase: '字义', description,
        display: text, visual: 'text', highlightChar: text.includes(lookup) ? lookup : record.title, evidence: citation,
        citations: [{ label: citation, sourceId }], sourceIds: [sourceId] });
      return { id, text, citation, sourceId, frame, highlight: text };
    });

    const examplesById = new Map(examples.map((example) => [example.id, example]));
    const meanings = (record.meanings ?? [
      { id: 'definition', label: '释义', gloss: record.shortGloss, frame: 0 },
      ...authoredExamples.map((example) => ({ id: `usage-${example.id}`, label: '文例', gloss: example.description,
        sourceId: examplesById.get(example.id).sourceId, examples: [example.id] }))
    ]).map((sense) => {
      const firstExample = examplesById.get(sense.examples?.[0]);
      return { sourceId: dictionarySourceId,
        frame: firstExample?.frame,
        highlight: sense.frame === undefined ? firstExample?.highlight : undefined,
        ...sense };
    });
    const relations = [
      ...(lookup !== record.title ? [{ label: lookup, type: '繁体', note: `简体写作${character}。`, sourceId: dictionarySourceId }] : []),
      ...(record.relations ?? []).map((relation) => ({ sourceId: dictionarySourceId, ...relation }))
    ];

    return {
      id: record.id, title: record.title, pinyin: record.pinyin, shortGloss: record.shortGloss,
      summary: record.shape, meanings,
      aliases: [...new Set([record.title, lookup, record.pinyin, ...(record.aliases ?? [])])],
      parts: record.parts ?? [], periods: [...new Set([...(record.periods ?? []), ...keys.map((key) => glyphs[key].period)])],
      materialIds: [...new Set([...(record.materialIds ?? []), ...examples.map((example) => example.citation)])],
      witnesses, frames, examples, relations, sources
    };
  }

  window.ANCIENT_ENTRIES.push(...records.map(createEntry));
})();
