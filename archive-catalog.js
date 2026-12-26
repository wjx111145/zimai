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
    // These are search-only correspondences, never aliases of the stored headword.
    // Recheck ownership each time the catalog is built so later exact heads win.
    const curatedTerms = new Set(curated.filter((entry) => entry.kind !== 'material').flatMap((entry) =>
      [entry.title, ...(entry.aliases ?? []), ...entry.relations.map((item) => item.label)]));
    for (const [from, to] of window.ZimaiCommonSearchAliases ?? []) {
      if (!/^\p{Script=Han}$/u.test(from) || !/^\p{Script=Han}$/u.test(to) || from === to ||
          byCharacter.has(from) || curatedTerms.has(from) || owners.has(to) || curatedTerms.has(to)) continue;
      const target = byCharacter.get(to);
      if (target) (target.lookupAliases ??= []).push(from);
    }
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

  const periodKeys = ['oracle', 'bronze', 'seal', 'clerical'];
  const atlasMeta = 'https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/data/meta/';
  const jgwSource = 'https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/';

  function comparisonWitness(row, period) {
    if (!Array.isArray(row) || row[1] !== period || !row[0]?.startsWith(periodKeys[period] + '-')) return null;
    const [id, , book, number, era, sourceId, sourceUrl, path, license] = row;
    const jgw = /^oracle-(\d{4})$/.exec(id);
    let sourceLabel;
    if (jgw && license === 'CC-BY-4.0' && sourceId === jgw[1] && sourceUrl === jgwSource + sourceId + '.svg') {
      sourceLabel = 'JGW v0.3 · CC BY 4.0';
    } else if (!jgw && license === 'CC0-1.0' && /^https:\/\/xiaoxue\.iis\.sinica\.edu\.tw\//.test(sourceUrl)) {
      sourceLabel = '中央研究院小學堂 · CC0 1.0';
    } else if (!jgw && license === 'CC0-1.0' && /^https:\/\/www\.zdic\.net\//.test(sourceUrl)) {
      sourceLabel = '汉典 · CC0 1.0';
    } else return null;
    // Paths are from the exact witness row, not from a character/name guess.
    let image = typeof path === 'string' && /^(?:assets\/glyphs|archive\/illustrations)\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|png|webp|jpe?g|avif)$/i.test(path) ? path : undefined;
    if (jgw && image !== 'archive/illustrations/jgw-1203/' + sourceId + '.svg') image = undefined;
    const citation = jgw ? '档案归字摹本 · JGW ' + sourceId
      : [...new Set([era, book, number].filter(Boolean))].join(' · ') || sourceId || id;
    return { period, citation, sourceUrl, sourceLabel, witnessId: id, image, jgw: Boolean(jgw) };
  }

  // One attested form per available script, in chronological script order.
  // Prefer the existing default font glyph when it has an exact witness mapping;
  // otherwise use a raw JGW image or a verified OpenType alternate. Don't
  // silently fall back to the modern system font if an old-script font fails.
  function comparisonStages(record, witnesses, witnessFonts = {}) {
    const defaults = new Map(representatives(record.title));
    const slots = witnessFonts.slots ?? {};
    const availablePeriods = witnessFonts.availablePeriods ?? [];
    return periods.flatMap((name, period) => {
      if (!record.periods.includes(name)) return [];
      const candidates = witnesses.map(row => comparisonWitness(row, period)).filter(Boolean);
      const available = availablePeriods.includes(period);
      const verified = candidates.flatMap(witness => {
        const slot = slots[witness.witnessId];
        return Number.isInteger(slot) && slot >= 0 && slot <= 9 ? [{ witness, slot }] : [];
      }).sort((a, b) => a.slot - b.slot);
      const zero = verified.filter(({ slot }) => slot === 0);
      const exactDefault = zero.length === 1 ? zero[0] : undefined;
      const alternate = verified.find(({ slot }) => slot > 0 && verified.filter(item => item.slot === slot).length === 1);
      const local = candidates.filter(witness => witness.image);
      const localDefault = local.find(witness => witness.image === record.thumbnail) ?? local[0];
      const rawJgw = local.find(witness => witness.jgw && witness.image === record.thumbnail)
        ?? local.find(witness => witness.jgw);
      const stage = (witness, slot) => ({
        period, citation: witness.citation, sourceUrl: witness.sourceUrl, sourceLabel: witness.sourceLabel,
        witnessId: witness.witnessId,
        ...(witness.image ? { image: witness.image } : {}),
        ...(Number.isInteger(slot) ? { slot } : {}),
        fontAvailable: !witness.image && available && Number.isInteger(slot)
      });
      // A failed font must not hide an available original material image.
      if (!available && localDefault) return [stage(localDefault)];
      if (exactDefault) return [stage(exactDefault.witness, exactDefault.slot)];
      if (rawJgw) return [stage(rawJgw)];
      if (alternate) return [stage(alternate.witness, alternate.slot)];
      if (localDefault) return [stage(localDefault)];
      if (defaults.has(period)) {
        // The atlas caption describes this default glyph, but no exact witness
        // ID has been matched. Credit the pinned atlas metadata itself.
        return [{
          period, citation: defaults.get(period) || '識印字库代表字形',
          sourceUrl: atlasMeta + periodKeys[period] + '.js',
          sourceLabel: '識印字库 · 代表字形题记', slot: 0, fontAvailable: available
        }];
      }
      // The archive still has a record for this script even when resources
      // fail to load. Keep the stage with its material credit, without ink.
      return candidates.length ? [stage(candidates[0])] : [];
    });
  }

  // A missing manifest/shard is not evidence that a gloss has not been written.
  // Failed network requests and scripts that did not register valid data retry
  // on the next detail navigation (successful loads remain cached).
  async function historicalResource(path, read, validate) {
    try {
      await script(path);
      const value = read();
      if (validate(value)) return value;
      throw new Error(`Invalid historical gloss resource ${path}`);
    } catch (error) {
      requests.delete(path);
      throw error;
    }
  }

  async function historicalGlosses(character, chunk, sources) {
    const pending = { historicalGlosses: [], historicalGlossStatus: 'pending' };
    try {
      const chunks = await historicalResource(
        'archive/historical-glosses/index.js', () => window.ZimaiHistoricalGlossIndex?.chunks,
        value => Array.isArray(value) && value.every(item => typeof item === 'string' && /^c\d+$/u.test(item))
      );
      if (!chunks.includes(chunk)) return pending;
      const shardPath = `archive/historical-glosses/${chunk}.js`;
      const rows = await historicalResource(
        shardPath, () => window.ZimaiHistoricalGlossShards?.[chunk],
        value => value && typeof value === 'object' && !Array.isArray(value)
      );
      if (!Object.prototype.hasOwnProperty.call(rows, character)) return pending;
      const glosses = rows[character];
      const fields = ['text', 'label', 'section', 'url'];
      if (!Array.isArray(glosses) || !glosses.length || !glosses.every(row =>
        typeof row?.text === 'string' && row.text.trim() && typeof row.source?.url === 'string' &&
        /^https:\/\//u.test(row.source.url) &&
        Object.prototype.hasOwnProperty.call(sources, row.source.kind) &&
        sources[row.source.kind].some(original => fields.every(field => original[field] === row.source[field])))) {
        requests.delete(shardPath);
        throw new Error(`Unverified historical gloss for ${character}`);
      }
      return { historicalGlosses: glosses, historicalGlossStatus: 'present' };
    } catch {
      return { historicalGlosses: [], historicalGlossStatus: 'unavailable' };
    }
  }

  async function definitions({ title: character, chunk }) {
    const loaded = await Promise.allSettled([
      script(`archive/modern-definitions/${chunk}.js`), script('archive/definitions.js'), script('archive/supplemental-definitions.js'), script('archive/reviewed-supplemental-definitions.js')
    ]);
    const modern = window.ZimaiModernDefinitions?.[character] ?? [];
    const sources = window.ZimaiArchiveDefinitions?.[character] ?? [];
    const supplement = window.ZimaiReviewedSupplementalDefinitions?.[character] ?? window.ZimaiArchiveSupplementalDefinitions?.[character] ?? [];
    const forms = sources.filter((item) => item.section.includes('重文'));
    const meanings = sources.filter((item) => !item.section.includes('重文'));
    const related = supplement.map(([text, label, section, url]) => ({ text, label, section, url }));
    const references = related.filter(({ section }) => section.startsWith('字书互见'));
    const supplemental = related.filter(({ section }) => !section.startsWith('字书互见'));
    const definitionsUnavailable = loaded.some(result => result.status === 'rejected');
    // This layer supplements historical records, never modifies or replaces official modern rows.
    const historical = !modern.length && (meanings.length || supplemental.length)
      ? await historicalGlosses(character, chunk, { shuowen: meanings, supplemental })
      : { historicalGlosses: [], historicalGlossStatus: 'not-applicable' };
    return { modern, forms, meanings, references, supplement: supplemental, definitionsUnavailable, ...historical };
  }

  async function witnessFonts(record) {
    try {
      await script('archive/witness-fonts.js');
    } catch { /* Default atlas representatives may still be available. */ }
    const slots = window.ZimaiWitnessFonts?.[record.title] ?? {};
    if (!document.fonts) return { slots, availablePeriods: [] };
    const available = await Promise.allSettled(periods.map((period, index) => record.periods.includes(period)
      ? document.fonts.load(`1em "${fontFamilies[index]}"`, record.title)
      : []));
    const availablePeriods = available.flatMap((result, index) =>
      result.status === 'fulfilled' && result.value.length ? [index] : []);
    return { slots, availablePeriods };
  }

  async function meaningPlayer(id) {
    await Promise.all([script('meaning-scene-player.js'), script('meaning-scenes-archive.js')]);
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

  return { periods, load, witnesses, witnessFonts, representatives, comparisonStages, definitions, meaningPlayer, get data() { return catalog; } };
})();
