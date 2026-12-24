'use strict';

window.ZimaiArchive = (() => {
  const periods = ['甲骨文', '金文', '小篆', '隶书'];
  const fontFamilies = ['Zimai Oracle', 'Zimai Bronze', 'Zimai Seal', 'Zimai Clerical'];
  const requests = new Map();
  const idFor = (character) => `u${character.codePointAt(0).toString(16)}`;
  let catalog;
  let fontStyles;

  function script(path) {
    if (!requests.has(path)) {
      requests.set(path, new Promise((resolve, reject) => {
        const tag = document.createElement('script');
        tag.src = path;
        tag.onload = resolve;
        tag.onerror = () => {
          requests.delete(path);
          tag.remove();
          reject(new Error(`Cannot load ${path}`));
        };
        document.head.append(tag);
      }));
    }
    return requests.get(path);
  }

  function compile({ rows, meta }, curated) {
    const byId = new Map();
    const byCharacter = new Map();
    const radicalMap = {};
    const names = new Map((meta.radicals ?? []).map(([number, name]) => [Number(number), name]));
    for (const [title, radical, pinyin, mask, witnessCount, chunk, thumbnail, materialRefs, variants] of rows) {
      const id = idFor(title);
      const number = title.codePointAt(0).toString(16).toUpperCase();
      const reading = window.ZimaiArchiveExplanations?.[id]?.reading ?? pinyin;
      const record = { id, kind: 'archive', title, pinyin: reading, chunk, thumbnail, witnessCount, variants,
        periods: periods.filter((_, index) => mask & (1 << index)),
        aliases: [`U+${number}`], parts: [], materialIds: [], relations: [], frames: [],
        archiveRefs: [[id, materialRefs ?? []]] };
      byId.set(id, record);
      byCharacter.set(title, record);
      if (radical >= 1 && radical <= 214) {
        radicalMap[id] = [names.get(radical) || String.fromCodePoint(0x2eff + radical).normalize('NFKC'), radical];
      }
    }

    const grouped = new Map();
    const owners = new Map();
    for (const entry of curated) {
      if (entry.kind !== 'material') owners.set(entry.title, entry.id);
    }
    for (const entry of curated) {
      if (entry.kind === 'material') continue;
      const related = entry.relations.filter((item) => item.type === '繁体').map((item) => item.label);
      for (const character of related) if (!owners.has(character)) owners.set(character, entry.id);
      const candidates = [...new Set([entry.title, ...related])].filter((character) => owners.get(character) === entry.id);
      grouped.set(entry.id, candidates.map((character) => byCharacter.get(character)).filter(Boolean));
    }
    const searchable = curated.map((entry) => {
      const related = grouped.get(entry.id);
      if (!related?.length) return entry;
      return { ...entry,
        periods: [...new Set([...entry.periods, ...related.flatMap((record) => record.periods)])],
        archiveRefs: related.flatMap((record) => record.archiveRefs) };
    });
    for (const record of byId.values()) {
      record.curatedId = owners.get(record.title);
      if (!record.curatedId) searchable.push(record);
    }
    return { byId, grouped, searchable, radicalMap, meta };
  }

  async function load(curated) {
    await Promise.all([script('archive/index.js'), loadTypography()]);
    catalog ??= compile(window.ZimaiArchiveIndex, curated);
    return catalog;
  }

  function stylesheet() {
    fontStyles ??= new Promise((resolve, reject) => {
      const style = document.createElement('link');
      style.rel = 'stylesheet';
      style.href = 'archive/typography/fonts.css';
      style.dataset.archiveFonts = '';
      style.onload = resolve;
      style.onerror = () => {
        fontStyles = undefined;
        style.remove();
        reject(new Error('Cannot load archive fonts'));
      };
      document.head.append(style);
    });
    return fontStyles;
  }

  async function loadTypography() {
    // Typography is optional. Cache successful resources, not failed attempts.
    await Promise.allSettled([script('archive/typography/index.js'), stylesheet()]);
  }

  function representatives(character) {
    return window.ZimaiArchiveFontRepresentatives?.[character] ?? [];
  }

  async function definitions({ title: character, chunk }) {
    await Promise.allSettled([
      script(`archive/modern-definitions/${chunk}.js`), script('archive/definitions.js'), script('archive/supplemental-definitions.js')
    ]);
    const modern = window.ZimaiModernDefinitions?.[character] ?? [];
    const sources = window.ZimaiArchiveDefinitions?.[character] ?? [];
    const supplement = window.ZimaiArchiveSupplementalDefinitions?.[character] ?? [];
    const forms = sources.filter((item) => item.section.includes('重文'));
    const meanings = sources.filter((item) => !item.section.includes('重文'));
    const related = supplement.map(([text, label, section, url]) => ({ text, label, section, url }));
    return { modern, forms, meanings,
      references: related.filter(({ section }) => section.startsWith('字书互见')),
      supplement: related.filter(({ section }) => !section.startsWith('字书互见')) };
  }

  async function witnessFonts(record) {
    try {
      await script('archive/witness-fonts.js');
    } catch {
      return { slots: {}, availablePeriods: [] };
    }
    const slots = window.ZimaiWitnessFonts?.[record.title] ?? {};
    if (!Object.keys(slots).length || !document.fonts) return { slots, availablePeriods: [] };
    const available = await Promise.allSettled(periods.map((period, index) => record.periods.includes(period)
      ? document.fonts.load(`1em "${fontFamilies[index]}"`, record.title)
      : []));
    const availablePeriods = available.flatMap((result, index) =>
      result.status === 'fulfilled' && result.value.length ? [index] : []);
    return { slots, availablePeriods };
  }

  const archiveMeaningBundles = new Set(['nature', 'animals', 'objects', 'materials', 'human']);

  async function meaningPlayer(id) {
    const bundle = window.ZimaiArchiveExplanations?.[id]?.bundle;
    if (bundle !== undefined && !archiveMeaningBundles.has(bundle)) {
      throw new Error(`Unknown archive animation bundle ${bundle}`);
    }
    const artwork = bundle === undefined ? script('meaning-scenes-archive.js')
      : script('meaning-scenes-archive-bulk-shared.js').then(() => script(`meaning-scenes-archive-bulk-${bundle}.js`));
    await Promise.all([script('meaning-scene-player.js'), artwork]);
    const scene = window.ANCIENT_MEANING_SCENES?.[id];
    if (!scene?.draw || !window.AncientMeaningPlayer) throw new Error(`Missing archive scene ${id}`);
    return scene;
  }

  async function witnesses(record) {
    await script(`archive/shards/${record.chunk}.js`);
    const rows = window.ZimaiArchiveShards?.[record.chunk]?.[record.title];
    if (!Array.isArray(rows) || !rows.length) throw new Error(`Missing archive records for ${record.id}`);
    return rows;
  }

  return { periods, load, witnesses, witnessFonts, representatives, definitions, meaningPlayer, get data() { return catalog; } };
})();
