'use strict';

window.ZimaiArchiveView = (() => {
  const scripts = ['甲骨文', '金文', '小篆', '隶书'];
  const forms = ['繁体', '简体', '异体关联'];
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => entities[char]);

  function sourceLink(url, label) {
    if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
      return `<a class="text-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
    }
    return '';
  }

  function internalHref(url, fallback) {
    return escape(typeof url === 'string' && url.startsWith('#/') ? url : fallback);
  }

  function localGlyph(path) {
    if (typeof path !== 'string') return '';
    return /^(?:assets|archive\/illustrations)\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|png|webp|jpe?g|avif)$/i.test(path) ? path : '';
  }

  function witnessCard(row, title, script, witnessFonts) {
    const [id, period, sourceBook, sourceNumber, era, sourceId, url, image] = row;
    const continuation = /^續\d+$/.test(sourceNumber) && /^(\.\d+\.\d+)(合\d+)$/.exec(sourceBook);
    const book = continuation ? sourceNumber + continuation[1] : sourceBook;
    const number = continuation ? continuation[2] : sourceNumber;
    const material = book || number || sourceId;
    const description = [book, number].filter(Boolean).join(' ');
    const local = localGlyph(image);
    const slot = witnessFonts?.slots[id];
    const hasFont = witnessFonts?.availablePeriods.includes(period) && Number.isInteger(slot) && slot >= 0 && slot <= 9;
    const hasGlyph = local || hasFont;
    const glyphLabel = `${script}「${title}」摹本${description ? ` · ${description}` : ''}`;
    const label = material ? `${script} · ${material}` : script;
    const meta = [
      ['材料编号', book && number ? number : ''],
      ['原目录年代', era],
      ['来源编号', sourceId && sourceId !== material && sourceId !== number ? sourceId : '']
    ].filter(([, value]) => value);
    return `<li class="archive-witness${hasGlyph ? ' archive-witness-with-image' : ''}" data-archive-witness="${escape(id)}" tabindex="-1" aria-label="${escape(label)}">
      ${local ? `<a class="archive-glyph" href="${escape(local)}" target="_blank" rel="noopener" aria-label="${escape(`放大${title}字的${script}摹本`)}">
        <img src="${escape(local)}" alt="${escape(glyphLabel)}" width="120" height="120" loading="lazy" decoding="async">
      </a>` : hasFont ? `<span class="archive-glyph archive-glyph-font archive-script-${period}" role="img" aria-label="${escape(glyphLabel)}" data-witness-font-slot="${slot}"${slot ? ` style="font-feature-settings:'ss0${slot}' 1"` : ''}><span aria-hidden="true">${escape(title)}</span></span>` : ''}
      <div class="archive-witness-info">
        <h3>${escape(material || script)}</h3>
        ${meta.length ? `<dl class="archive-witness-data">${meta.map(([name, value]) => `<div><dt>${name}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>` : ''}
        ${sourceLink(url, hasGlyph ? '查看出处' : '在来源网站查看字形')}
      </div>
    </li>`;
  }

  function unidentified(witnesses) {
    return `<article class="wrap inner archive-entry" aria-labelledby="archive-unidentified-heading">
      <div class="breadcrumbs"><a href="#/sources">素材说明</a><span aria-hidden="true">/</span><span>未归字材料</span></div>
      <h1 id="archive-unidentified-heading">未归字甲骨材料</h1>
      <p class="inner-desc">来源记录暂未对应到字头，按数据集编号保留。</p>
      <section class="archive-gallery" aria-label="未归字甲骨材料">${witnesses.length ? `<ul class="archive-witness-list">${witnesses.map((row) => witnessCard(row, '未归字', '甲骨文')).join('')}</ul>` : '<p>当前没有可显示的材料。</p>'}</section>
    </article>`;
  }

  function definitionRows(rows) {
    return `<ul class="archive-definition-list">${rows.map(({ text, label, section, url }) => `<li>
      <p class="archive-definition-text">${escape(text)}</p>
      <span class="archive-definition-credit">${sourceLink(url, label)}${section ? ` · ${escape(section)}` : ''}</span>
    </li>`).join('')}</ul>`;
  }

  function modernDefinitionRows(rows, headReading) {
    return `<ul class="archive-modern-list">${rows.map(({ text, label, url, reading }) => `<li>
      ${reading && (rows.length > 1 || reading !== headReading) ? `<span class="archive-modern-reading">${escape(reading)}</span>` : ''}
      <p class="archive-modern-text">${escape(text)}</p>
      <span class="archive-definition-credit">${sourceLink(url, label)}</span>
    </li>`).join('')}</ul>`;
  }

  function definitionsMarkup(definitions = {}, explanation, reading) {
    const { modern = [], meanings = [], supplement = [], forms = [], references = [],
      historicalGlosses = [], historicalGlossStatus, definitionsUnavailable } = definitions;
    const main = meanings.length ? meanings : supplement;
    const additional = meanings.length ? supplement : [];
    const hasModern = modern.length > 0 || Boolean(explanation);
    const hasHistorical = historicalGlosses.length > 0;
    if (!main.length && !forms.length && !references.length && !hasModern && !hasHistorical && !definitionsUnavailable) return '';
    return `<section class="archive-definitions" aria-labelledby="archive-definition-heading">
      <h2 id="archive-definition-heading">${main.length || hasModern || hasHistorical ? '字义' : '字书字形记载'}</h2>
      ${explanation ? `<div class="archive-original"><strong>${explanation.kind === 'meaning' ? '本义' : '《说文》释义'}</strong>
        <p>${escape(explanation.gloss)}</p>${sourceLink(explanation.readingSource ?? explanation.source, explanation.readingSource ? '教育部《异体字字典》' : '香港中文大学《汉语多功能字库》')}
      </div>` : ''}
      ${modern.length ? explanation
        ? `<details class="archive-definition-more"><summary>现代释义</summary>${modernDefinitionRows(modern, reading)}</details>`
        : `<div class="archive-modern"><h3>现代释义</h3>${modernDefinitionRows(modern, reading)}</div>` : ''}
      ${hasHistorical ? `<div class="archive-modern archive-historical-gloss"><h3>古义白话释读</h3>
        <p class="archive-entry-status">据古字书原文独立整理，仅解释所载古义，不等同现代释义。</p>
        ${definitionRows(historicalGlosses.map(({ text, source }) => ({ text, label: `据${source.label}`, section: source.section, url: source.url })))}
      </div>` : ''}
      ${main.length && !hasModern && !hasHistorical ? historicalGlossStatus === 'unavailable'
        ? '<p class="archive-entry-status" role="status">古义白话释读暂时无法载入，可再次进入本页重试。</p>'
        : !definitionsUnavailable ? '<p class="archive-entry-status">白话释义待补</p>' : '' : ''}
      ${definitionsUnavailable ? '<p class="archive-entry-status" role="status">部分字书释文暂时无法载入，可再次进入本页重试。</p>' : ''}
      ${main.length ? `<details class="archive-definition-more"${hasModern ? '' : ' open'}><summary>古字书原文</summary>${definitionRows(main)}
        ${additional.length ? `<details class="archive-definition-more"><summary>其他古字书释文</summary>${definitionRows(additional)}</details>` : ''}
      </details>` : ''}
      ${forms.length ? main.length || hasModern
        ? `<details class="archive-definition-more"><summary>重文字形记载</summary>${definitionRows(forms)}</details>`
        : definitionRows(forms) : ''}
      ${references.length ? `<details class="archive-definition-more"><summary>字书互见记载</summary>${definitionRows(references)}</details>` : ''}
    </section>`;
  }

  function comparisonControls(labels) {
    return `<div class="archive-comparison-controls" role="group" aria-label="字形对照播放控制">
      <button type="button" class="pill" data-comparison-prev disabled>上一段</button>
      <button type="button" class="pill" data-comparison-toggle>暂停</button>
      <button type="button" class="pill" data-comparison-replay>重播</button>
      <button type="button" class="pill" data-comparison-next>下一段</button>
      <span class="archive-comparison-status" data-comparison-status role="status">1 / ${labels.length} · ${escape(labels[0])}</span>
    </div>`;
  }

  function sequenceMarkup(panels, labels, className = '') {
    const comparison = className === 'archive-form-sequence';
    return `<div class="archive-sequence ${className}" data-archive-sequence>
      <div class="archive-sequence-stage">${panels.map((panel, index) => `<figure class="archive-sequence-panel${index === 0 ? ' is-current' : ''}" data-archive-panel aria-hidden="${index !== 0}"${comparison && index !== 0 ? ' inert' : ''}>${panel}</figure>`).join('')}</div>
      ${comparison ? comparisonControls(labels) : ''}
      <div class="archive-sequence-steps" role="group" aria-label="选择查看的字形或部件">${labels.map((label, index) => `<button type="button" data-archive-step aria-pressed="${index === 0}">${escape(label)}</button>`).join('')}</div>
    </div>`;
  }

  function explanationMarkup(explanation, title) {
    if (!explanation) return '';
    const image = localGlyph(explanation.image);
    const glyphCredit = sourceLink(explanation.glyphUrl, explanation.glyphLabel);
    if (explanation.kind === 'meaning') return `<section class="archive-explanation" aria-labelledby="archive-motion-heading">
      <h2 id="archive-motion-heading">本义动画</h2>
      <div class="archive-meaning-screen dark">
        <canvas class="meaning-canvas" width="900" height="450" role="img" data-archive-meaning aria-label="${escape(explanation.label)}">${escape(explanation.label)}</canvas>
        <div class="archive-scene-fallback" aria-hidden="true"><img src="${escape(image)}" alt="" loading="lazy"></div>
        <span class="archive-motion-source">${glyphCredit}</span>
      </div>
    </section>`;
    const panels = explanation.parts.map(([part, note, layer]) => `<div class="archive-component-shape" aria-label="${escape(title)}的小篆，标出${escape(part)}">
      <img src="${escape(image)}" alt="" loading="lazy">
      <img class="archive-component-highlight" src="${escape(localGlyph(layer))}" alt="" loading="lazy">
      </div><figcaption><strong>${escape(part)}</strong><span>${escape(note)}</span></figcaption>`);
    return `<section class="archive-explanation" aria-labelledby="archive-motion-heading">
      <h2 id="archive-motion-heading">小篆构形动画</h2>
      ${sequenceMarkup(panels, explanation.parts.map(([part]) => part), 'archive-structure-sequence')}
      <p class="archive-motion-credit">${glyphCredit} · ${sourceLink(explanation.source, '《说文解字》构形原文')}</p>
    </section>`;
  }

  function representativeShape(stage, title) {
    const { period, citation, sourceUrl, sourceLabel, slot, fontAvailable } = stage;
    const image = localGlyph(stage.image);
    const label = `${scripts[period]}「${title}」摹本`;
    const unavailable = '<span class="archive-representative-unavailable">字形暂不可显示</span>';
    let glyph = unavailable;
    if (image) {
      glyph = `<div class="archive-representative-picture">
        <img data-comparison-image src="${escape(image)}" alt="${escape(label)}" width="120" height="120" decoding="async">
        <span class="archive-representative-unavailable" hidden>字形暂不可显示</span>
      </div>`;
    } else if (fontAvailable === true && (slot === undefined || Number.isInteger(slot) && slot >= 0 && slot <= 9)) {
      glyph = `<span class="archive-representative-shape archive-script-${period}" role="img" aria-label="${escape(label)}"${slot ? ` style="font-feature-settings:'ss0${slot}' 1"` : ''}>${escape(title)}</span>`;
    }
    return `${glyph}
      <figcaption><strong>${scripts[period]}</strong>${citation ? `<span>${escape(citation)}</span>` : ''}
        ${sourceLink(sourceUrl, sourceLabel || '查看出处')}</figcaption>`;
  }

  function representativesMarkup(items, title) {
    if (!items.length) return '';
    const shapes = items.map((stage) => representativeShape(stage, title));
    return `<section class="archive-representatives" aria-labelledby="archive-representatives-heading">
      <h2 id="archive-representatives-heading">${items.length > 1 ? '跨书体字形对照' : '代表字形'}</h2>
      <p class="archive-comparison-note">按书体排列已收录的字形实例，仅作对照，不代表连续的演变过程。</p>
      ${items.length > 1 ? sequenceMarkup(shapes, items.map(({ period }) => scripts[period]), 'archive-form-sequence')
      : `<div class="archive-representative-list"><figure>${shapes[0]}</figure></div>`}
    </section>`;
  }

  function entry(record, witnesses, options = {}) {
    const selected = options.selectedWitness;
    const groups = new Map(scripts.map((script, index) => [index, { script, rows: [] }]));
    for (const row of witnesses) {
      if (!groups.has(row[1])) groups.set(row[1], { script: '其他书体', rows: [] });
      groups.get(row[1]).rows.push(row);
    }
    const matches = [...groups.values()].filter(({ rows }) => rows.length);
    const hasSelected = selected != null && witnesses.some(([id]) => String(id) === String(selected));
    const back = internalHref(options.backUrl, '#/catalog');
    const curator = internalHref(options.curatorUrl, '');
    const total = record.witnessCount ?? witnesses.length;
    const sampleGlyphs = (Array.isArray(options.comparisonStages) ? options.comparisonStages
      : (options.representatives ?? []).map(([period, citation]) => ({ period, citation, fontAvailable: true })))
      .filter((stage) => Number.isInteger(stage?.period) && scripts[stage.period])
      .sort((left, right) => left.period - right.period);
    const codepoint = record.title.codePointAt(0)?.toString(16).toUpperCase();
    const { explanation, definitions = {} } = options;
    const hasDefinition = Boolean(definitions.modern?.length || definitions.meanings?.length || definitions.supplement?.length || definitions.historicalGlosses?.length || explanation);
    const reading = explanation?.reading ?? record.pinyin;
    return `<article class="wrap inner archive-entry" aria-labelledby="entry-heading">
      <div class="breadcrumbs"><a href="${back}">字库</a><span aria-hidden="true">/</span><span>材料档案</span></div>
      <header class="archive-entry-header">
        <div class="entry-heading">
          <h1 id="entry-heading">${escape(record.title)}</h1>
          ${reading ? `<span class="entry-pinyin">${escape(reading)}</span>` : ''}
          ${codepoint ? `<span class="archive-codepoint">U+${codepoint}</span>` : ''}
        </div>
        ${curator || !hasDefinition ? `<p class="archive-entry-status">${curator ? `<a href="${curator}" class="text-link">查看讲解</a>` : definitions.definitionsUnavailable ? '字库释义暂时无法载入' : '字库释义待补'}</p>` : ''}
      </header>
      ${options.modernRelated ? `<p class="archive-entry-status"><a class="text-link" href="#/dictionary/${escape(options.modernRelated.id)}">查看现代字义 · 卤（鹵、滷）</a></p>` : ''}
      ${definitionsMarkup(definitions, explanation, reading)}
      ${explanationMarkup(explanation, record.title)}
      ${representativesMarkup(sampleGlyphs, record.title)}
      <section class="archive-gallery" aria-labelledby="archive-gallery-heading">
        <div class="archive-gallery-heading">
          <h2 id="archive-gallery-heading">字形材料</h2>
          <span>${escape(total)} 件</span>
        </div>
        ${matches.length ? matches.map(({ script, rows }, index) => {
          const isSelected = selected != null && rows.some(([id]) => String(id) === String(selected));
          const open = witnesses.length <= 12 || isSelected || !hasSelected && index === 0;
          return `<details class="archive-group"${open ? ' open' : ''}>
            <summary><span>${script}</span><span class="archive-group-count">${rows.length} 件</span></summary>
            <ul class="archive-witness-list">${rows.map((row) => witnessCard(row, record.title, script, options.witnessFonts)).join('')}</ul>
          </details>`;
        }).join('') : '<p class="archive-entry-empty">暂无可显示的字形材料。</p>'}
      </section>
      ${record.variants?.length ? `<section class="entry-extra" aria-labelledby="archive-variants-heading">
        <h2 id="archive-variants-heading">相关字形</h2>
        <ul class="relations-list">${record.variants.map(([type, character]) => `<li><div><a class="text-link relation-word" href="#/entry/u${character.codePointAt(0).toString(16)}">${escape(character)}</a><span class="relation-type">${escape(forms[type])}</span></div><p>见 Unicode Unihan。</p></li>`).join('')}</ul>
      </section>` : ''}
    </article>`;
  }

  function sources(meta = {}) {
    const snapshot = meta.snapshot ?? {};
    const revision = meta.snapshotRef ?? meta.snapshotCommit ?? snapshot.ref ?? snapshot.commit;
    const date = meta.snapshotDate ?? meta.latestSnapshotDate ?? snapshot.date;
    const snapshotUrl = meta.snapshotUrl ?? snapshot.url;
    const doi = meta.zenodoUrl ?? 'https://doi.org/10.5281/zenodo.22467946';
    const counts = [
      ['字头', meta.headwordCount ?? meta.headCount],
      ['字形记录', meta.witnessCount],
      ['独立摹本图档', meta.localImageCount ?? meta.localWitnessCount]
    ].filter(([, value]) => Number.isInteger(value) && value >= 0);
    const revisionDescription = [revision && `版本 ${revision}`, date && `记录日期 ${date}`].filter(Boolean).join('，');
    return `<section class="reference-section archive-sources" aria-labelledby="archive-sources-heading">
      <h2 id="archive-sources-heading">材料档案的来源与授权</h2>
      <p class="archive-source-intro">档案按字头和书体汇集有出处的字形记录。每件材料保留来源链接与授权。部分材料可直接看摹本，其余材料可在来源网站查阅。</p>
      ${counts.length ? `<dl class="archive-source-counts">${counts.map(([name, value]) => `<div><dt>${name}</dt><dd>${value.toLocaleString('zh-CN')}</dd></div>`).join('')}</dl>` : ''}
      <ul class="source-list">
        <li><strong>现代释义</strong>
          <p>《重編國語辭典修訂本》释义由中華民國教育部提供，版本 2015_20260929。站内按原字头及读音摘录，保留释义原文与书证。</p>
          <div class="source-actions">${sourceLink('https://dict.revised.moe.edu.tw/', '辞典原站')}${sourceLink('https://creativecommons.org/licenses/by-nd/3.0/tw/', 'CC BY-ND 3.0 台湾')}
            <a class="text-link" href="archive/modern-definitions/MOE-usage.pdf" target="_blank" rel="noopener">原版授权说明</a></div>
        </li>
        <li><strong>古字书释文</strong>
          <p>《说文解字》取 Shuowen.org 的 Apache 2.0 数据，按原字头或明确重文摘引。《康熙字典》取 Samson Hoi 的 MIT 转录，依据 Simon Wiles 的页位索引定位原书影印。</p>
          <div class="source-actions">${sourceLink('https://github.com/shuowenjiezi/shuowen', 'Shuowen.org 数据')}${sourceLink('https://github.com/samsonhoi/kangxi-dictionary/tree/40f3e0d1b543c8d51af25a62f89c8108e8bf55fb', '《康熙字典》数字转录')}${sourceLink('https://simonwiles.net/projects/kangxi-zidian/', '同文书局本页位索引')}${sourceLink('https://www.kangxizidian.com/', '原书影印')}</div>
        </li>
        <li><strong>古义白话释读</strong>
          <p>字脉依据上述古字书原文独立整理白话释读，逐条保留原文出处，不改写教育部现代辞典原文，也不将古义视为现代通行含义。字书互见或繁体对应的来源关系仍以所引字书标注为准。</p>
        </li>
        <li><strong>汉典与中研院小學堂</strong>
          <p>档案中标为 CC0 1.0 的摹本及字形属性依据各来源的授权声明。小學堂的授权范围为通过检索取得的字形图片及字形属性。</p>
          <div class="source-actions">${sourceLink('https://www.zdic.net/terms/', '汉典服务条款')}${sourceLink('https://xiaoxue.iis.sinica.edu.tw/License/License', '小學堂授权声明')}${sourceLink('https://creativecommons.org/publicdomain/zero/1.0/', 'CC0 1.0')}</div>
        </li>
        <li><strong>Unicode Unihan</strong>
          <p>字头读音、部首索引和相关字形参考 Unicode Unihan 数据。字形记录保留各件材料的原始著录。</p>
          <div class="source-actions">${sourceLink('https://www.unicode.org/reports/tr38/', 'Unihan 数据说明')}${sourceLink('https://www.unicode.org/license.txt', 'Unicode 数据许可')}</div>
        </li>
        <li><strong>Qing-sheng Li、Yu-lin Bian</strong>
          <p>《Oracle Bone Glyphs: Parametric Vector Dataset (v0.3)》的甲骨文字形数据采用 CC BY 4.0。上游档案记录源矢量与由其派生的轮廓。</p>
          <div class="source-actions">${sourceLink(doi, 'Zenodo 数据集')}${sourceLink('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0')}</div>
        </li>
        <li><strong>字形字体</strong>
          <p>代表字形和材料卡中的部分摹本采用 Glyph Atlas 准备的历史书体字体。材料卡按原始著录和来源编号匹配各件摹本，授权按底层书体与来源区分。</p>
          <div class="source-actions">${sourceLink('https://github.com/InkStain258/glyph-atlas/blob/ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9/LICENSES/THIRD-PARTY.md', '字体来源与授权')}</div>
        </li>
        <li><strong>上游数据快照</strong>
          <p>本档案据 hanzi-glyphs-svg 数据快照整理。搜索和站内摹本使用本站随版本发布的文件。${revisionDescription ? ` ${escape(revisionDescription)}。` : ''}</p>
          ${snapshotUrl ? `<div class="source-actions">${sourceLink(snapshotUrl, '查看上游快照')}</div>` : ''}
          <a class="text-link" href="#/unidentified">查看未归字材料</a>
        </li>
      </ul>
    </section>`;
  }

  return { entry, sources, unidentified };
})();
