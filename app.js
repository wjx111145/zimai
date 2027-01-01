'use strict';

const entries = window.ANCIENT_ENTRIES;
const glyphs = window.ANCIENT_GLYPHS;
const exhibits = window.ANCIENT_EXHIBITS;
const radicals = window.ANCIENT_RADICALS;
const meaningCatalog = window.AncientMeaningCatalog;
const archive = window.ZimaiArchive;
const main = document.querySelector('#main-content');
const siteTitle = '字脉 · 古汉字交互字库';
const catalogPageSize = 36;
const sourceCatalogs = {
  甲骨文: 'https://xiaoxue.iis.sinica.edu.tw/jiaguwen/',
  金文: 'https://xiaoxue.iis.sinica.edu.tw/jinwen/',
  隶书: 'https://xiaoxue.iis.sinica.edu.tw/lishu/'
};
const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (text) => String(text ?? '').replace(/[&<>"']/g, (char) => escapeMap[char]);
const entryLink = (id) => `#/entry/${encodeURIComponent(id)}`;

let stopCurrentPlayback = () => {};
let catalogIndex;
let routeRevision = 0;
let indexedCatalogEntries;

function getEntry(id) {
  return entries.find((entry) => entry.id === id);
}

function entryGlyphKeys(entry) {
  const keys = entry.witnesses ?? entry.frames.map((frame) => frame.glyph).filter(Boolean);
  return [...new Set(keys)].filter((key) => Object.hasOwn(glyphs, key));
}

function entryGlyphs(entry) {
  return entryGlyphKeys(entry).map((key) => glyphs[key]);
}

function glyphMarkup(glyph, fallback, alt = '', imageMode = '') {
  if (!glyph) return `<span class="glyph-character"${alt ? ` aria-label="${escapeHtml(alt)}"` : ''}>${escapeHtml(fallback)}</span>`;
  const source = imageMode === 'stage' ? 'data-stage-image' : imageMode === 'fallback' ? 'data-scene-image' : 'src';
  const loading = imageMode === 'lazy' ? ' loading="lazy"' : '';
  return `<img class="glyph-picture" ${source}="${escapeHtml(glyph.image)}" alt="${escapeHtml(alt)}"${loading}>`;
}

function externalLink(url, label, cssClass = '') {
  return `<a class="${cssClass}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}

function routeCatalog(filters = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  return `#/catalog${params.size ? `?${params}` : ''}`;
}

function searchForm(id, query = '', hasLabel = false) {
  return `<form class="search-form" role="search" autocomplete="off">
    <span class="search-icon" aria-hidden="true"></span>
    ${hasLabel ? '' : `<label class="sr-only" for="${id}">汉字、读音、文例或材料编号</label>`}
    <input id="${id}" name="q" type="search" value="${escapeHtml(query)}" placeholder="字头、读音、文例或材料编号" maxlength="64" enterkeyhint="search">
    <button type="submit">查字</button>
  </form>`;
}

function entryCard(entry, match, lazyImage = false) {
  const params = new URLSearchParams();
  if (match?.example) params.set('example', match.example);
  else if (match?.relation) params.set('form', match.relation.label);
  else if (entry.kind !== 'material' || !match?.witness) {
    if (Number.isInteger(match?.frame) && match.frame >= 0) {
      const chapter = entry.frames[match.frame]?.id;
      params.set(chapter ? 'chapter' : 'frame', chapter ?? String(match.frame));
    }
    if (match?.witness) params.set('witness', match.witness);
  }
  const href = `${entryLink(match?.archiveId ?? entry.id)}${params.size ? `?${params}` : ''}`;
  const glyph = glyphs[match?.witness] ?? entryGlyphs(entry)[0] ?? (entry.thumbnail && { image: entry.thumbnail });
  const representative = !glyph && entry.kind === 'archive' ? archive.representatives(entry.title)[0] : null;
  const art = representative && Number.isInteger(representative[0]) && archive.periods[representative[0]]
    ? `<span class="glyph-character archive-script-${representative[0]}">${escapeHtml(entry.title)}</span>`
    : glyphMarkup(glyph, entry.title, '', lazyImage ? 'lazy' : '');
  const summary = entry.kind === 'archive' ? `${entry.periods.join(' · ')} · ${entry.witnessCount} 条材料` : entry.shortGloss || entry.summary;
  return `<a class="entry-card" href="${escapeHtml(href)}">
    <div class="card-art" aria-hidden="true">${art}</div>
    <div class="card-copy">
      <div class="card-title">
        <h3>${escapeHtml(entry.title)}</h3>
        ${entry.pinyin ? `<span class="card-pinyin">${escapeHtml(entry.pinyin)}</span>` : ''}
      </div>
      <p>${escapeHtml(summary)}</p>
      ${match?.note ? `<p class="card-match"><span>匹配</span> ${escapeHtml(match.note)}</p>` : ''}
    </div>
  </a>`;
}

function dictionaryCard(record) {
  const label = record.wordReference ? `见词义 · 「${record.sourceHead}」` : record.relatedModern ? `现代字义 · 「${record.sourceHead}」` : record.classical ? `古今字义 · 对应字头「${record.sourceHead}」` : record.bilingual ? `现代释义 · CC-CEDICT「${record.sourceHead}」` : record.learner ? `辞典释义 · 简编本「${record.sourceHead}」` : record.reference ? `辞典互见 · 「${record.sourceHead}」` : record.sourceHead === record.head ? '辞典释义' : `辞典释义 · 对应繁体「${record.sourceHead}」`;
  return `<a class="entry-card" href="#/dictionary/${record.id}">
    <div class="card-art" aria-hidden="true"><span class="glyph-character">${escapeHtml(record.head)}</span></div>
    <div class="card-copy"><div class="card-title"><h3>${escapeHtml(record.head)}</h3></div>
      <p>${escapeHtml(label)} · ${record.wordReference ? "白话释读与出处" : (record.bilingual || record.classical) ? "白话释读与原文" : "阅读辞典原文"}</p></div></a>`;
}

function learnerDictionaryPage(record, rows) {
  const fields = ['字詞名','字詞號','部首字','總筆畫數','部首外筆畫數','多音排序','注音一式','變體類型 1:變 2:又音 3:語音 4:讀音','變體注音','漢語拼音','變體漢語拼音','相似詞','相反詞','釋義','多音參見訊息'];
  const originalDownload = 'https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html';
  return `<section class="wrap inner" aria-labelledby="dictionary-heading">
    <p><a class="text-link" href="${escapeHtml(routeCatalog({q: record.head}))}">回查字结果</a></p>
    <h1 id="dictionary-heading">${escapeHtml(record.head)}</h1>
    <p class="inner-desc">现代用字查阅 · 《國語辭典簡編本》 · ${escapeHtml(record.sourceHeads.join('、'))}</p>
    <section class="archive-definitions" aria-labelledby="dictionary-definition-heading">
      <h2 id="dictionary-definition-heading">辞典原文</h2>
      <ul class="archive-definition-list">${rows.map(row => `<li>
        <h3>${escapeHtml(row[0])}${row[9] ? ` · ${escapeHtml(row[9])}` : ''}</h3>
        <p class="archive-modern-text">${escapeHtml(row[13].replace(/_x000D_/g,''))}</p>
        <p>字詞號 ${escapeHtml(row[1])} · ${externalLink('https://dict.concised.moe.edu.tw/', '中華民國教育部《國語辭典簡編本》')}</p>
        <details><summary>原始资料字段</summary><dl>${fields.map((field,i)=>`<dt>${escapeHtml(field)}</dt><dd class="archive-modern-text">${escapeHtml(row[i] == null ? '' : String(row[i]))}</dd>`).join('')}</dl></details>
      </li>`).join('')}</ul>
      <p class="inner-desc">版本 2014_20260929 · ${externalLink(originalDownload, '原始资料下载')} · ${externalLink('https://creativecommons.org/licenses/by-nd/3.0/tw/', 'CC BY-ND 3.0 臺灣')} · ${externalLink('archive/dictionary-learner/MOE-usage.pdf', '原版授权说明')}</p>
    </section></section>`;
}

function bilingualDictionaryPage(record, data) {
  return `<section class="wrap inner" aria-labelledby="dictionary-heading">
    <p><a class="text-link" href="${escapeHtml(routeCatalog({q: record.head}))}">回查字结果</a></p>
    <h1 id="dictionary-heading">${escapeHtml(record.head)}</h1>
    <p class="inner-desc">现代用字查阅 · CC-CEDICT · ${escapeHtml(record.sourceHeads.join('、'))}</p>
    <section class="archive-definitions" aria-labelledby="dictionary-definition-heading">
      <h2 id="dictionary-definition-heading">现代释义</h2>
      <ul class="archive-definition-list">${data.glosses.map(([reading,text]) => `<li>
        <h3>${escapeHtml(record.head)} · ${escapeHtml(reading)}</h3>
        <p class="archive-modern-text">${escapeHtml(text)}</p>
      </li>`).join('')}</ul>
      <p class="inner-desc">据 CC-CEDICT 英文释义整理的中文释读。</p>
      <details><summary>辞典原文（全部音读与字形记录）</summary>
        <ul class="archive-definition-list">${data.sourceRows.map(line=>`<li><p class="archive-modern-text dictionary-source-line" lang="en">${escapeHtml(line)}</p></li>`).join('')}</ul>
      </details>
      <p class="inner-desc">${externalLink('https://cc-cedict.org/wiki/start', 'CC-CEDICT（MDBG 及贡献者）')} · 1.0 · 2026-12-28T09:15:13Z · ${externalLink('https://www.mdbg.net/chinese/dictionary?page=cc-cedict', '原始资料下载')} · ${externalLink('archive/dictionary-bilingual/source-extract.txt','原始记录摘录')} · 原文及中文释读均按 ${externalLink('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0')} 授权。</p>
    </section></section>`;
}

function classicalDictionaryPage(record, data) {
  return `<section class="wrap inner" aria-labelledby="dictionary-heading">
    <p><a class="text-link" href="${escapeHtml(routeCatalog({q: record.head}))}">回查字结果</a></p>
    <h1 id="dictionary-heading">${escapeHtml(record.head)}</h1>
    <p class="inner-desc">${record.relatedModern ? "现代用字参考" : "古今字义"} · ${escapeHtml(record.sourceHead)}</p>
    <section class="archive-definitions" aria-labelledby="dictionary-definition-heading">
      <h2 id="dictionary-definition-heading">白话释读</h2>
      <ul class="archive-definition-list">${data.glosses.map(([reading,kind,text]) => `<li>
        <h3>${escapeHtml(record.head)} · ${escapeHtml(reading)} · ${escapeHtml(kind)}</h3>
        <p class="archive-modern-text">${escapeHtml(text)}</p>
      </li>`).join('')}</ul>
      <h2>出处</h2>
      <ul class="archive-definition-list dictionary-classical-sources">${data.sources.map(([label,url,quote,kind])=>`<li>
        <h3>${externalLink(url,label)}</h3>
        ${quote ? `<p class="archive-modern-text">${escapeHtml(quote)}</p>` : ''}
        <p>${escapeHtml(kind)}</p>
      </li>`).join('')}</ul>
      <p class="inner-desc">${externalLink('archive/dictionary-classical/SOURCES.md','来源与整理说明')}</p>
    </section></section>`;
}

function wordReferencePage(record, data) {
  return `<section class="wrap inner" aria-labelledby="dictionary-heading">
    <p><a class="text-link" href="${escapeHtml(routeCatalog({q:record.head}))}">回查字结果</a></p>
    <h1 id="dictionary-heading">${escapeHtml(record.head)}</h1>
    <p class="inner-desc">见词义 · ${escapeHtml(record.sourceHead)}</p>
    <section class="archive-definitions" aria-labelledby="dictionary-definition-heading">
      <h2 id="dictionary-definition-heading">词语释义</h2>
      <ul class="archive-definition-list word-reference-list">${data.words.map(w=>`<li><h3>${escapeHtml(w.word)} · ${escapeHtml(w.reading)}</h3>
        <p class="archive-modern-text">${escapeHtml(w.gloss)}</p>
        <p>${externalLink(w.url,'《重編國語辭典修訂本》 · '+w.traditional)}</p>
        ${w.historical?`<p>${externalLink(w.historical.url,w.historical.label)} · ${escapeHtml(w.historical.quote||'')}`+'</p>':''}</li>`).join('')}</ul>
      ${data.regional?.length?`<h2>地域字义</h2><ul class="archive-definition-list word-regional-list">${data.regional.map(r=>`<li><h3>${escapeHtml(r.region)} · ${escapeHtml(r.reading)}</h3><p class="archive-modern-text">${escapeHtml(r.gloss)}</p>${r.sources.map(s=>`<p>${externalLink(s.url,s.label)}${s.quote?' · '+escapeHtml(s.quote):''}</p>`).join('')}</li>`).join('')}</ul>`:''}
      <p class="inner-desc">${externalLink('archive/dictionary-word/SOURCES.md','来源与整理说明')}</p>
    </section></section>`;
}

function dictionaryPage(record, rows) {
  if (record.wordReference) return wordReferencePage(record, rows);
  if (record.classical) return classicalDictionaryPage(record, rows);
  if (record.bilingual) return bilingualDictionaryPage(record, rows);
  if (record.learner) return learnerDictionaryPage(record, rows);
  const sourceUrl = head => 'https://dict.revised.moe.edu.tw/search.jsp?md=1&word=' + encodeURIComponent('=' + head);
  return `<section class="wrap inner" aria-labelledby="dictionary-heading">
    <p><a class="text-link" href="${escapeHtml(routeCatalog({q: record.head}))}">回查字结果</a></p>
    <h1 id="dictionary-heading">${escapeHtml(record.head)}</h1>
    <p class="inner-desc">${record.reference ? `辞典互见 · 「${escapeHtml(record.head)}」与「${escapeHtml(record.sourceHead)}」的原文` : `辞典释义${record.head === record.sourceHead ? '' : ` · 对应繁体「${escapeHtml(record.sourceHead)}」`}`}</p>
    <section class="archive-definitions" aria-labelledby="dictionary-definition-heading">
      <h2 id="dictionary-definition-heading">辞典原文</h2>
      <ul class="archive-definition-list">${rows.map(row => `<li>
        <h3>${escapeHtml(row[0])}${row[11] ? ` · ${escapeHtml(row[11])}` : ''}</h3>
        <p class="archive-modern-text">${escapeHtml(row[15])}</p>
        <p>${externalLink(sourceUrl(row[0]), '中華民國教育部《重編國語辭典修訂本》')}</p></li>`).join('')}</ul>
      <p class="inner-desc">版本 2015_20260929 · ${externalLink('https://creativecommons.org/licenses/by-nd/3.0/tw/', 'CC BY-ND 3.0 臺灣')} · ${externalLink('archive/modern-definitions/MOE-usage.pdf', '原版授权说明')}</p>
    </section></section>`;
}

function flowIllustration() {
  return `<div class="flow-diagram" role="img" aria-label="水字构形示意，中间是水流，两侧是水滴">
    <span class="flow-line"></span><span class="flow-drop"></span><span class="flow-drop"></span><span class="flow-drop"></span><span class="flow-drop"></span>
  </div>`;
}

function exhibitMarkup(exhibit) {
  const { id, title, stages, quiz, artifact } = exhibit;
  const suffix = id === 'mo' ? '' : `-${id}`;
  return `<section class="hero-exhibit dark" data-exhibit="${id}" data-photo-layout="${artifact.layout ?? 'isolated'}" aria-label="${escapeHtml(title)}">
    <div class="exhibit-top"><strong>${escapeHtml(title)}</strong>
      ${quiz ? `<button type="button" id="quiz-toggle${suffix}" class="quiet-button" aria-controls="quiz${suffix}" aria-expanded="false">${escapeHtml(quiz.action)}</button>` : ''}
    </div>
    <div class="exhibit-stage">
      <img class="hero-artifact" src="${escapeHtml(artifact.image)}" alt="${escapeHtml(artifact.label)}">
      <div class="exhibit-readout" id="exhibit-readout${suffix}"><div class="glyph-grid exhibit-grid"></div><span class="exhibit-caption" aria-live="polite"></span></div>
      <span class="exhibit-art-label">${escapeHtml(artifact.label)}</span>
    </div>
    <div class="exhibit-periods" style="--count:${stages.length}">
      ${stages.map((stage, index) => `<button type="button" data-period-index="${index}" aria-pressed="${index === 0}">${escapeHtml(stage.label)}</button>`).join('')}
    </div>
    <label class="sr-only" for="exhibit-range${suffix}">${escapeHtml(title)}的示意进度</label>
    <input class="timeline-range" id="exhibit-range${suffix}" type="range" min="0" max="${stages.length - 1}" value="0" step="1">
    <div class="exhibit-bottom"><span class="exhibit-position" id="exhibit-position${suffix}"></span><a href="${entryLink(id)}">看完整讲解</a></div>
    ${quiz ? `<section class="quiz" id="quiz${suffix}" hidden aria-labelledby="quiz-title${suffix}">
      <h2 id="quiz-title${suffix}">${escapeHtml(quiz.prompt)}</h2>
      <div class="options">${quiz.choices.map((choice, index) => `<button type="button" data-answer="${index}">${escapeHtml(choice)}</button>`).join('')}</div>
      <div class="quiz-feedback" aria-live="polite"></div>
      <a class="text-link" href="${entryLink(id)}">直接看讲解</a>
    </section>` : ''}
  </section>`;
}

function bindHomeExhibit(panel, exhibit) {
  const { stages, quiz: question } = exhibit;
  const range = panel.querySelector('.timeline-range');
  const readout = panel.querySelector('.exhibit-readout');
  const position = panel.querySelector('.exhibit-position');
  const periodButtons = [...panel.querySelectorAll('[data-period-index]')];
  const caption = readout.querySelector('.exhibit-caption');
  const images = window.AncientMotion.createDeck(readout.firstElementChild, stages.map((stage) => {
    if (stage.visual === 'flow') return flowIllustration();
    if (stage.partner) return `<div class="exhibit-pair">
      <span>${glyphMarkup(stage.image, '', stage.image.alt)}<b>其部件</b></span>
      <span>${glyphMarkup(stage.partner, '', stage.partner.alt)}<b>箕</b></span>
    </div>`;
    return glyphMarkup(stage.image, '', stage.image.alt);
  }), 'exhibit');
  let displayedIndex = -1;

  function showStage(value, scrubbing) {
    images.mix(value, scrubbing);
    const index = Math.round(value);
    if (index === displayedIndex) return;
    displayedIndex = index;
    const stage = stages[index];
    images.select(index);
    caption.textContent = stage.caption;
    position.textContent = `${stage.label}   ${index + 1} / ${stages.length}`;
    range.setAttribute('aria-valuetext', `${stage.label}，${stage.caption}`);
    periodButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  }

  const selectStage = window.AncientMotion.bindTimeline(range, stages.length, { update: showStage });
  periodButtons.forEach((button, index) => button.addEventListener('click', () => selectStage(index)));
  selectStage(0);

  if (!question) return;
  const quiz = panel.querySelector('.quiz');
  const quizToggle = panel.querySelector('.exhibit-top button');
  const choices = [...quiz.querySelectorAll('[data-answer]')];
  function setQuizOpen(open) {
    quiz.hidden = !open;
    quizToggle.setAttribute('aria-expanded', String(open));
    quizToggle.textContent = open ? '收起猜字' : question.action;
    if (open) choices[0].focus();
    else quizToggle.focus();
  }
  quizToggle.addEventListener('click', () => setQuizOpen(quiz.hidden));
  quiz.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setQuizOpen(false);
  });
  choices.forEach((button) => button.addEventListener('click', () => {
    const answer = choices[question.correct];
    choices.forEach((choice) => {
      choice.classList.toggle('is-answer', choice === answer);
      choice.classList.toggle('is-selected', choice === button);
    });
    quiz.querySelector('.quiz-feedback').innerHTML = `<div class="quiz-reveal"><span class="mini-sunset" aria-hidden="true"></span>
      <p><strong>${button === answer ? '猜对了。' : `本义是「${escapeHtml(answer.textContent)}」。`}</strong> ${escapeHtml(question.explanation)}</p></div>`;
  }));
}

let lastHomeExhibit = '';

function randomExhibit(cases) {
  try { lastHomeExhibit = sessionStorage.getItem('zimai:last-exhibit') ?? lastHomeExhibit; } catch { /* File previews can disable storage. */ }
  const candidates = cases.length > 1 ? cases.filter((exhibit) => exhibit.id !== lastHomeExhibit) : cases;
  const selected = candidates[Math.floor(Math.random() * candidates.length)];
  lastHomeExhibit = selected.id;
  try { sessionStorage.setItem('zimai:last-exhibit', lastHomeExhibit); } catch { /* Continue with the in-memory value. */ }
  return selected;
}

function homeExamples(primary) {
  const pool = entries.filter((entry) => entry.kind !== 'material' && entry.id !== primary.id);
  const examples = [primary];
  while (examples.length < 3 && pool.length) {
    const index = Math.floor(Math.random() * pool.length);
    examples.push(pool.splice(index, 1)[0]);
  }
  return examples;
}

function renderHome() {
  const cases = exhibits.map((exhibit) => {
    const stages = exhibit.stages.filter((stage) => {
      return (!stage.glyph || Object.hasOwn(glyphs, stage.glyph)) && (!stage.partner || Object.hasOwn(glyphs, stage.partner));
    }).map((stage) => ({
      visual: stage.visual, image: glyphs[stage.glyph], partner: glyphs[stage.partner],
      label: stage.label ?? glyphs[stage.glyph].period, caption: stage.caption ?? glyphs[stage.glyph].label
    }));
    return { ...exhibit, stages };
  }).filter((exhibit) => exhibit.stages.length && getEntry(exhibit.id));

  const selected = randomExhibit(cases);
  const featured = homeExamples(getEntry(selected.id));
  const shortcuts = [...new Set([selected.id, 'water', 'person', 'dui'])].map(getEntry).filter(Boolean);
  main.innerHTML = `
    <section class="wrap home-search" aria-labelledby="hero-title">
      <h1 id="hero-title">古汉字字库</h1>
      <p class="hero-intro">查字义、古代用法和历代字形。</p>
      ${searchForm('hero-query')}
      <div class="search-shortcuts">
        <span>试试</span>
        ${shortcuts.map((entry) => `<a href="${entryLink(entry.id)}">${escapeHtml(entry.title)}</a>`).join('')}
        <a class="hint-link" href="${routeCatalog({ focus: 'radical' })}">按字部找字</a>
      </div>
    </section>
    <div class="wrap home-explore">
      <section class="home-exhibit" aria-labelledby="exhibit-heading">
        <div class="section-head"><h2 id="exhibit-heading">字形示意</h2></div>
        ${exhibitMarkup(selected)}
      </section>
      <section class="intro-catalog" aria-labelledby="sample-heading">
        <div class="section-head"><h2 id="sample-heading">字例</h2><a class="text-link" href="#/catalog">浏览字库</a></div>
        <div class="sample-grid">${featured.map((entry) => entryCard(entry)).join('')}</div>
      </section>
    </div>`;

  bindHomeExhibit(main.querySelector('.hero-exhibit'), selected);

  main.querySelector('.search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const q = main.querySelector('#hero-query').value.trim();
    location.hash = routeCatalog({ q });
  });
}

function normalize(value) {
  return value.normalize('NFKD').toLowerCase().replace(/[\p{M}\s·《》／、，,。]/gu, '');
}

function matchesHeadword(entry, query) {
  return entry.kind !== 'material' && (
    normalize(entry.title) === query ||
    entry.relations.some((relation) => relation.type === '繁体' && normalize(relation.label) === query)
  );
}

function meaningOpening(entry) {
  const scene = meaningCatalog.get(entry.id);
  // Keep a curated lesson's original opening when its authored frame already hosts the Canvas.
  if (scene && entry.frames[0]?.visual === 'meaning-scene') return null;
  if (scene) return {
    title: scene.gloss,
    phase: scene.phase ?? '本义',
    description: scene.description ?? '',
    visual: 'meaning-scene',
    sourceIds: [scene.sourceId ?? entry.meanings?.find((sense) => sense.label === '本义')?.sourceId ?? entry.frames[0].sourceIds[0]]
  };
  if (entry.id === 'mu') return {
    title: '日落时分', phase: '本义', description: entry.shortGloss,
    visual: 'sunset', sourceIds: ['cuhk-mu']
  };
  return null;
}

function meaningSceneGlyph(entry) {
  const key = meaningCatalog.get(entry.id)?.glyph;
  return key && entryGlyphKeys(entry).includes(key) ? glyphs[key] : undefined;
}

function showSceneFallback(canvas) {
  const image = canvas.nextElementSibling.querySelector('[data-scene-image]');
  if (image) image.src = image.dataset.sceneImage;
  canvas.dataset.phase = 'unavailable';
}

function watchRadicalScene(canvas, entry) {
  let disposed = false;
  let stop = () => {};
  const observer = new IntersectionObserver(([item]) => {
    if (item.intersectionRatio < .25) return;
    observer.disconnect();
    meaningCatalog.load(entry.id).then((scene) => {
      if (!disposed) stop = window.AncientMeaningPlayer.preview(canvas, scene, meaningSceneGlyph(entry));
    }).catch(() => { if (!disposed) showSceneFallback(canvas); });
  }, { threshold: .25 });
  observer.observe(canvas);
  return () => {
    disposed = true;
    observer.disconnect();
    stop();
  };
}

function renderRadicalPreview(container, entry, group, period, stopPreview) {
  const frame = entry && (
    entry.frames.find((item) => period && glyphs[item.glyph]?.period === period) ??
    meaningOpening(entry) ??
    entry.frames.find((item) => item.shapeMarks || item.annotation || item.addedPart) ??
    entry.frames.find((item) => item.glyph)
  );
  const key = frame ? `${entry.id}:${entry.frames.indexOf(frame)}` : '';
  container.hidden = !frame;
  if (container.dataset.preview === key) return;
  stopPreview();
  container.dataset.preview = key;
  container.innerHTML = frame ? `
    <div class="player-stage dark radical-stage">${renderStage(frame, entry)}</div>
    <div class="radical-preview-copy">
      <h2 id="radical-preview-title">${escapeHtml(group)}字例 · ${escapeHtml(entry.title)}</h2>
      <p>${escapeHtml(frame.description || entry.shortGloss || entry.summary)}</p>
      <a class="text-link" href="${entryLink(entry.id)}">看完整讲解</a>
    </div>` : '';
  const canvas = container.querySelector('.meaning-canvas');
  return canvas ? watchRadicalScene(canvas, entry) : () => {};
}

function renderCatalog(params) {
  const catalogEntries = archive.data?.searchable ?? entries;
  const catalogRadicals = { ...archive.data?.radicalMap, ...radicals };
  if (indexedCatalogEntries !== catalogEntries) {
    catalogIndex = window.AncientCatalogSearch.create(catalogEntries, glyphs, catalogRadicals);
    indexedCatalogEntries = catalogEntries;
  }
  const parts = [...new Set(entries.flatMap((entry) => entry.parts))];
  const periods = [...new Set([...archive.periods, ...entries.flatMap((entry) => entry.periods)])];
  const radicalGroups = new Map(Object.values(catalogRadicals).reverse()
    .map(([name, number]) => [String(number), `${name}部`])
    .sort(([left], [right]) => Number(left) - Number(right)));
  if (archive.data) {
    const familiarRadicals = new Set(Object.values(radicals).map(([, number]) => number));
    for (const [number, name] of archive.data.meta.radicals ?? []) {
      if (!familiarRadicals.has(number) && radicalGroups.has(String(number))) radicalGroups.set(String(number), `${name}部`);
    }
  }
  const options = (values) => values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join('');
  main.innerHTML = `<section class="wrap inner" aria-labelledby="catalog-heading">
    <h1 id="catalog-heading">查字</h1>
    <p class="inner-desc">输入汉字、读音、文例或材料编号，也可以按字部、部件或书体浏览。</p>
    ${!archive.data ? '<p class="inner-desc" role="status">材料索引暂时无法载入，目前仅显示精选字条。 <button type="button" class="pill" data-archive-retry>重试</button></p>' : ''}
    <div class="catalog-controls">
      <div class="field-search"><label for="catalog-query">搜索</label>${searchForm('catalog-query', params.get('q') || '', true)}</div>
      <div class="field"><label for="radical-filter">字部</label><select id="radical-filter"><option value="">全部字部</option>${[...radicalGroups].map(([number, name]) => `<option value="${number}">${escapeHtml(name)}</option>`).join('')}</select></div>
      <div class="field"><label for="parts-filter">部件</label><select id="parts-filter"><option value="">全部部件</option>${options(parts)}</select></div>
      <div class="field"><label for="period-filter">书体</label><select id="period-filter"><option value="">不限书体</option>${options(periods)}</select></div>
    </div>
    <p class="results-count" role="status" tabindex="-1"></p>
    <section class="radical-preview" aria-labelledby="radical-preview-title" hidden></section>
    <div class="catalog-results" aria-label="字头结果"></div>
    <section class="catalog-materials" aria-labelledby="materials-heading" hidden>
      <h2 id="materials-heading">材料记录</h2>
      <div class="material-results"></div>
    </section>
    <nav class="catalog-pagination" aria-label="查字结果分页" hidden>
      <button type="button" class="pill" data-page-step="-1">上一页</button>
      <span class="catalog-page-position"></span>
      <button type="button" class="pill" data-page-step="1">下一页</button>
    </nav>
    <div class="empty-state" hidden><p>字库里没有符合这些条件的字。</p><button class="pill" type="button" id="reset-search">查看全部字头</button></div>
  </section>`;
  const input = main.querySelector('#catalog-query');
  const radical = main.querySelector('#radical-filter');
  const part = main.querySelector('#parts-filter');
  const period = main.querySelector('#period-filter');
  const count = main.querySelector('.results-count');
  const preview = main.querySelector('.radical-preview');
  let stopPreview = () => {};
  stopCurrentPlayback = () => stopPreview();
  const results = main.querySelector('.catalog-results');
  const materials = main.querySelector('.catalog-materials');
  const pagination = main.querySelector('.catalog-pagination');
  const [previousPage, nextPage] = pagination.querySelectorAll('button');
  const pagePosition = pagination.querySelector('.catalog-page-position');
  const empty = main.querySelector('.empty-state');
  const requestedPage = params.get('page');
  let page = /^[1-9]\d*$/.test(requestedPage ?? '') ? Number(requestedPage) : 1;
  if (radicalGroups.has(params.get('radical'))) radical.value = params.get('radical');
  if (parts.includes(params.get('part'))) part.value = params.get('part');
  if (periods.includes(params.get('period'))) period.value = params.get('period');

  function updateResults() {
    const q = normalize(input.value);
    const matched = catalogIndex.query({ q: input.value, radical: radical.value, part: part.value, period: period.value });
    const dictionaryRecord = !radical.value && !part.value && !period.value
      ? window.ZimaiDictionaryOnly?.lookup(input.value, archive.data, entries) : undefined;
    const relatedModern = !radical.value && !part.value && !period.value ? window.ZimaiDictionaryOnly?.modernRelated?.(input.value, archive.data) : undefined;
    const heads = matched.filter(({ entry }) => entry.kind !== 'material');
    const recordCount = matched.length - heads.length;
    const found = radical.value ? [radicalGroups.get(radical.value)] : [];
    found.push(`${heads.length} 个字头`);
    if (dictionaryRecord?.wordReference) found.push('1 个词义入口');
    else if (dictionaryRecord || relatedModern) found.push('1 个辞典释义入口');
    if (recordCount) found.push(`${recordCount} 条材料记录`);
    count.textContent = found.join(' · ');
    const representative = radical.value && (
      heads.find(({ entry }) => matchesHeadword(entry, q)) ??
      heads.find(({ entry }) => entry.title === catalogRadicals[entry.id]?.[0] && entry.kind !== 'archive') ?? heads[0]
    );
    stopPreview = renderRadicalPreview(preview, representative?.entry, radicalGroups.get(radical.value), period.value, stopPreview) ?? stopPreview;
    const totalPages = Math.max(1, Math.ceil(matched.length / catalogPageSize));
    page = Math.min(page, totalPages);
    const start = (page - 1) * catalogPageSize;
    const visible = matched.slice(start, start + catalogPageSize);
    const materialHits = visible.filter(({ entry }) => entry.kind === 'material');
    const resultCard = ({ entry, match }) => entryCard(entry, match, true);
    results.innerHTML = (dictionaryRecord && page === 1 ? dictionaryCard(dictionaryRecord) : '') + visible.filter(({ entry }) => entry.kind !== 'material').map(resultCard).join('') + (relatedModern && page === 1 ? dictionaryCard(relatedModern) : '');
    materials.hidden = materialHits.length === 0;
    materials.querySelector('.material-results').innerHTML = materialHits.map(resultCard).join('');
    pagination.hidden = totalPages === 1;
    previousPage.disabled = page === 1;
    nextPage.disabled = page === totalPages;
    pagePosition.textContent = `第 ${page} 页，共 ${totalPages} 页`;
    empty.hidden = matched.length !== 0 || Boolean(dictionaryRecord);
  }

  function saveFilters() {
    history.replaceState(null, '', routeCatalog({ q: input.value.trim(), radical: radical.value, part: part.value, period: period.value, page: page > 1 ? page : '' }));
  }
  function applySearch() {
    page = 1;
    updateResults();
    saveFilters();
  }
  pagination.addEventListener('click', (event) => {
    const button = event.target.closest('[data-page-step]');
    if (!button || button.disabled) return;
    page += Number(button.dataset.pageStep);
    updateResults();
    saveFilters();
    revealEntryPart(count);
  });
  main.querySelector('form').addEventListener('submit', (event) => {
    event.preventDefault();
    applySearch();
  });
  input.addEventListener('input', applySearch);
  for (const filter of [radical, part, period]) {
    filter.addEventListener('change', applySearch);
  }
  main.querySelector('#reset-search').addEventListener('click', () => {
    input.value = '';
    radical.value = '';
    part.value = '';
    period.value = '';
    applySearch();
    input.focus();
  });
  updateResults();
  if (params.get('focus') === 'radical') radical.focus();
  else if (params.get('focus') === 'parts') part.focus();
  else if (params.get('focus') === 'search') input.focus();
}

function renderComparedGlyph(glyph, annotation, imageMode) {
  return `<figure class="compared-glyph">
    <div class="glyph-grid">${glyphMarkup(glyph, '', glyph.alt, imageMode)}${annotation === 'lower' ? '<span class="annotation-band" aria-hidden="true"></span>' : ''}</div>
    <figcaption><strong>${escapeHtml(glyph.period)}</strong>${externalLink(glyph.url, glyph.label)}</figcaption>
  </figure>`;
}

// Keep labels on the outside of the original glyph, reserving room for
// neighbouring labels without changing the actual highlighted rectangles.
function layoutShapeLabels(boxes) {
  const gap = 28; // percent of glyph height; clears one line even in compact previews
  const lanes = { left: [], right: [] };
  const labels = boxes.map((box, index) => {
    const x = box.x + box.w / 2;
    return { index, x, y: box.y + box.h / 2,
      preferred: x < 40 || (x <= 60 && index % 2 === 1) ? 'left' : 'right' };
  });
  // Give strongly left/right features priority; flexible central features can
  // move to the opposite side when their preferred lane is occupied.
  for (const item of [...labels].sort((a, b) => Math.abs(b.x - 50) - Math.abs(a.x - 50))) {
    const other = item.preferred === 'left' ? 'right' : 'left';
    const clear = side => lanes[side].every(label => Math.abs(label.y - item.y) >= gap);
    item.side = !clear(item.preferred) && clear(other) ? other : item.preferred;
    lanes[item.side].push(item);
  }
  for (const lane of Object.values(lanes)) {
    lane.sort((a, b) => a.y - b.y);
    if (!lane.length) continue;
    const spacing = Math.min(gap, 100 / Math.max(1, lane.length - 1));
    let previous = -spacing;
    for (const item of lane) {
      item.top = Math.max(item.y, previous + spacing);
      previous = item.top;
    }
    // Center any displaced group, staying within the original glyph height.
    const adjustment = lane.reduce((sum, item) => sum + item.y - item.top, 0) / lane.length;
    const shift = Math.max(-lane[0].top, Math.min(100 - lane.at(-1).top, adjustment));
    for (const item of lane) item.top = Math.round((item.top + shift) * 1000) / 1000;
  }
  return labels;
}

function renderShapeMarks(glyph, marks, imageMode) {
  const labels = layoutShapeLabels(marks.boxes);
  const image = escapeHtml(glyph.image);
  const mask = imageMode === 'stage' ? '' : `;--ink-mask:url('${image}')`;
  return `<div class="shape-evidence" style="--ink-ratio:${marks.ratio}${mask}"${imageMode === 'stage' ? ` data-stage-mask="${image}"` : ''}>
    ${glyphMarkup(glyph, '', glyph.alt, imageMode)}
    ${marks.boxes.map(({ label, x, y, w, h }, index) => {
      const { side, top } = labels[index];
      return `<span class="shape-mark${side === 'left' ? ' mark-label-left' : ''}" aria-hidden="true" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%;--label-y:${top}%;--mark-order:${index}">
        <span class="shape-mark-outline"></span>
        <span class="shape-mark-label">${escapeHtml(label)}</span>
      </span>`;
    }).join('')}
  </div>`;
}

function renderStage(frame, entry, imageMode = '') {
  if (frame.visual === 'meaning-scene') {
    const { label } = meaningCatalog.get(entry.id);
    const target = meaningSceneGlyph(entry);
    return `<div class="meaning-scene">
      <canvas class="meaning-canvas" width="900" height="450" role="img" aria-label="${escapeHtml(label)}">${escapeHtml(label)}</canvas>
      <div class="meaning-scene-fallback">${glyphMarkup(target, entry.title, target?.alt, 'fallback')}</div>
      ${target ? `<span class="meaning-scene-source">摹本 · ${externalLink(target.url, target.label)}</span>` : ''}
    </div>`;
  }
  const glyph = glyphs[frame.glyph];
  const comparison = glyphs[frame.compareWith];
  if (frame.visual === 'sunset') {
    const reeds = Array.from({ length: 20 }, (_, i) => {
      const lean = (i * 13 % 31) - 15;
      const height = 36 - ((i * 19) % 31);
      return `<span class="rush" style="--left:${3 + i * 4.9}%;--height:${height}%;--tilt:${lean}deg"></span>`;
    }).join('');
    return `<div class="stage-figure"><div class="sunset-scene" aria-hidden="true"><span class="sun-disc"></span><div class="rushes">${reeds}</div></div><span class="stage-caption">${frame.phase === '本义' ? '本义' : '构形'}示意 · 日落草木间</span></div>`;
  }
  if (glyph && comparison) {
    return `<div class="stage-figure">
      <div class="glyph-comparison">${renderComparedGlyph(comparison, frame.compareFocus, imageMode)}${renderComparedGlyph(glyph, frame.compareFocus, imageMode)}</div>
      <span class="stage-caption">${escapeHtml(frame.compareCaption ?? '字形对照')}</span>
    </div>`;
  }
  if (glyph) {
    const reading = frame.readingLabel;
    const annotations = frame.annotation === 'mo-components' ? `<span class="glyph-outline outline-plants" aria-hidden="true"><span>草木</span></span>
      <span class="glyph-outline outline-sun" aria-hidden="true"><span>日</span></span>` : '';
    return `<div class="stage-figure">
      ${frame.shapeMarks ? renderShapeMarks(glyph, frame.shapeMarks, imageMode) : `<div class="glyph-grid">${glyphMarkup(glyph, '', glyph.alt, imageMode)}${annotations}</div>`}
      ${reading ? `<span class="reading-label">${escapeHtml(reading)}</span>` : ''}
      <span class="stage-caption">字形摹本 · ${externalLink(glyph.url, glyph.label)}</span>
    </div>`;
  }
  if (frame.visual === 'comparison' && frame.addedPart) {
    const [before, after] = frame.display.split('→').map((value) => value.trim());
    return `<div class="stage-figure">
      <div class="addition-scene" role="img" aria-label="${escapeHtml(before)}加${escapeHtml(frame.addedPart)}成为${escapeHtml(after)}">
        <div class="addition-start" aria-hidden="true">${escapeHtml(before)}<span>＋${escapeHtml(frame.addedPart)}</span></div>
        <span class="addition-equals" aria-hidden="true">＝</span>
        <div class="addition-result" data-added-part="${escapeHtml(frame.addedPart)}" aria-hidden="true">${escapeHtml(after)}</div>
      </div>
      <span class="stage-caption">构形示意 · 楷字对照</span>
    </div>`;
  }
  const lines = String(frame.display || entry.title).split('\n');
  const highlightChar = frame.highlightChar ?? entry.title;
  return `<div class="stage-figure">
    <div class="word-pair">${lines.map((line, index) => {
      const marked = line.split(highlightChar).map(escapeHtml).join(`<mark>${escapeHtml(highlightChar)}</mark>`);
      const citation = frame.citations?.[index];
      const source = entry.sources.find((item) => item.id === citation?.sourceId);
      const cite = citation && (source?.url
        ? externalLink(source.url, citation.label, 'excerpt-citation')
        : `<span class="excerpt-citation">${escapeHtml(citation.label)}</span>`);
      return `<div class="excerpt-item"><span class="excerpt-line" data-excerpt="${escapeHtml(line)}">${marked}</span>${cite || ''}</div>`;
    }).join('')}</div>
    ${frame.citations ? '' : `<span class="stage-caption">${frame.visual === 'comparison' ? '楷字对照' : '字义用例'}</span>`}
  </div>`;
}

function witnessGallery(entry) {
  const keys = entryGlyphKeys(entry);
  if (!keys.length) return '';
  return `<section class="entry-extra" aria-labelledby="witness-heading">
    <h2 id="witness-heading">字形对照</h2><div class="witness-list">
      ${keys.map((key) => {
        const glyph = glyphs[key];
        return `<article class="witness-item" id="witness-${key}" tabindex="-1" aria-label="${escapeHtml(glyph.label)}">
        <a href="${escapeHtml(glyph.image)}" target="_blank" rel="noopener" aria-label="放大${escapeHtml(glyph.label)}字形">
          <img class="witness-image" src="${escapeHtml(glyph.image)}" alt="${escapeHtml(glyph.alt)}" loading="lazy">
        </a>
        <strong>${escapeHtml(glyph.period)}</strong><span>${escapeHtml(glyph.label)}</span>
        <div class="source-actions">${externalLink(glyph.url, '字形出处', 'text-link')}
          ${glyph.assetSource ? externalLink(glyph.assetSource, '摹本来源') : ''}</div>
      </article>`;
      }).join('')}
    </div>
  </section>`;
}

function exampleMarkup(entry, example, inPlayer = false) {
  const source = entry.sources.find((item) => item.id === example.sourceId);
  const quote = `「${escapeHtml(example.text)}」`;
  const cite = source?.url ? externalLink(source.url, example.citation, 'meaning-citation') : escapeHtml(example.citation);
  if (inPlayer) return `<span class="frame-example" data-excerpt="${escapeHtml(example.highlight || example.text)}">${quote} ${cite}</span>`;
  const location = `${entryLink(entry.id)}?${new URLSearchParams({ example: example.id })}`;
  return `<span class="meaning-example" data-example-id="${escapeHtml(example.id)}" tabindex="-1"><a class="meaning-quote" href="${escapeHtml(location)}">${quote}</a> ${cite}</span>`;
}

function meaningPanel(entry, opening) {
  const readings = entry.kind === 'material';
  const senses = readings ? entry.readings : entry.meanings;
  if (!senses?.length) return `<p class="inner-desc">${escapeHtml(entry.summary)}</p>`;
  const sectionTitle = readings ? '释读意见' : '字义';
  const examples = new Map((entry.examples ?? []).map((example) => [example.id, example]));
  return `<section class="meaning-panel" aria-labelledby="meaning-heading">
    <h2 id="meaning-heading">${sectionTitle}</h2>
    <dl class="meaning-list">${senses.map((sense, index) => {
      const relatedExamples = (sense.examples ?? []).map((id) => examples.get(id)).filter(Boolean);
      const gloss = escapeHtml(sense.gloss);
      const sourceFrame = sense.frame ?? relatedExamples[0]?.frame;
      const startsWithScene = opening && !sense.highlight && index === 0 && ['本义', '释义'].includes(sense.label);
      const explain = startsWithScene || Number.isInteger(sourceFrame) && entry.frames[sourceFrame];
      const position = startsWithScene ? 0 : sourceFrame + Number(Boolean(opening));
      return `<div class="meaning-row">
        <dt>${escapeHtml(sense.label)}</dt>
        <dd><p>${explain ? `<button type="button" class="meaning-jump" data-meaning-frame="${position}" data-highlight="${escapeHtml(sense.highlight)}" aria-pressed="false" aria-label="看讲解，${escapeHtml(sense.label)}，${gloss}">${gloss}</button>` : gloss}</p>${relatedExamples.map((example) => exampleMarkup(entry, example)).join('')}</dd>
      </div>`;
    }).join('')}</dl>
  </section>`;
}

function revealEntryPart(target, animate = false) {
  const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start', behavior: animate && motionAllowed ? 'smooth' : 'instant' });
}

function renderEntry(entry, params) {
  const opening = meaningOpening(entry);
  const frames = opening ? [opening, ...entry.frames] : entry.frames;
  const exampleId = params.get('example');
  const selectedExample = entry.examples?.find((example) => example.id === exampleId);
  const selectedForm = entry.relations.find((relation) => relation.label === params.get('form'));
  const relatedArchive = archive.data?.grouped.get(entry.id) ?? [];
  main.innerHTML = `<article class="wrap inner" aria-labelledby="entry-heading">
    <div class="breadcrumbs"><a href="#/catalog">字库</a><span aria-hidden="true">/</span><span>${escapeHtml(entry.title)}</span></div>
    <div class="entry-intro${entry.kind === 'material' ? ' material-intro' : ''}">
      <div class="entry-heading">
        <h1 id="entry-heading">${escapeHtml(entry.title)}</h1>
        ${entry.pinyin ? `<span class="entry-pinyin">${escapeHtml(entry.pinyin)}</span>` : ''}
      </div>
      ${meaningPanel(entry, opening)}
    </div>
    <section class="player" id="entry-player" tabindex="-1" aria-label="${escapeHtml(entry.title)}字源讲解">
      <div class="player-controls">
        <div class="player-control-row">
          <label class="sr-only" for="frame-range">讲解进度</label>
          <input id="frame-range" type="range" min="0" max="${frames.length - 1}" value="0" step="1" title="聚焦后按空格暂停或继续" aria-describedby="player-keyboard-hint">
          <span id="player-keyboard-hint" class="sr-only">方向键切换段落，空格暂停或继续。</span>
          <span class="frame-position"></span>
        </div>
      </div>
      <div class="player-stage dark" id="player-stage"></div>
      <div class="player-copy" id="player-copy" aria-live="polite"></div>
      <div class="frame-tabs" role="group" aria-label="讲解段落">
        ${frames.map((frame, index) => `<button type="button" data-frame-index="${index}" aria-pressed="${index === 0}">${escapeHtml(frame.title)}</button>`).join('')}
      </div>
    </section>
    ${witnessGallery(entry)}
    ${relatedArchive.length ? `<section class="entry-extra" aria-labelledby="related-archive-heading">
      <h2 id="related-archive-heading">更多字形材料</h2>
      <ul class="source-list">${relatedArchive.map((record) => `<li><a class="text-link" href="${entryLink(record.id)}">${escapeHtml(record.title)} · ${record.witnessCount} 条材料</a></li>`).join('')}</ul>
    </section>` : ''}
    ${entry.relations.length ? `<section class="entry-extra" aria-labelledby="relations-heading">
      <h2 id="relations-heading">相关写法与释读</h2>
      <ul class="relations-list">${entry.relations.map((relation) => {
        const label = escapeHtml(relation.label);
        const target = relation.id && getEntry(relation.id);
        const source = entry.sources.find((item) => item.id === relation.sourceId);
        const url = relation.url ?? source?.url;
        return `<li data-form="${label}" tabindex="-1"><div>${target ? `<a class="relation-word text-link" href="${entryLink(target.id)}">${label}</a>` : `<span class="relation-word">${label}</span>`}
          <span class="relation-type">${escapeHtml(relation.type)}</span></div><p>${escapeHtml(relation.note)}
            ${url ? externalLink(url, relation.materialId ? `出处 ${relation.materialId}` : '异体与释读出处', 'relation-source') : ''}</p></li>`;
      }).join('')}</ul>
    </section>` : ''}
    <section class="reference-section entry-references" aria-labelledby="reference-heading">
      <h2 id="reference-heading">释义与文例出处</h2>
      <ul class="source-list">${entry.sources.map((source) => `<li tabindex="-1" id="ref-${escapeHtml(source.id)}">
        ${source.url ? externalLink(source.url, source.label) : escapeHtml(source.label)}
        <p>${escapeHtml(source.note)}</p>
      </li>`).join('')}</ul>
    </section>
  </article>`;

  const player = main.querySelector('#entry-player');
  const stage = main.querySelector('#player-stage');
  const copy = main.querySelector('#player-copy');
  const position = main.querySelector('.frame-position');
  const range = main.querySelector('#frame-range');
  const chapterList = player.querySelector('.frame-tabs');
  const tabs = [...chapterList.querySelectorAll('[data-frame-index]')];
  const finalIndex = frames.length - 1;
  const witness = params.get('witness');
  const validWitness = entryGlyphKeys(entry).includes(witness);
  const requested = params.get('frame');
  const chapterFrame = entry.frames.findIndex((frame) => frame.id === params.get('chapter'));
  const numericFrame = /^\d+$/.test(requested || '') ? Number(requested) : null;
  const legacyFrameId = numericFrame === null ? undefined : entry.legacyFrameIds?.[numericFrame];
  const legacyFrame = legacyFrameId ? entry.frames.findIndex((frame) => frame.id === legacyFrameId) : -1;
  const sourceFrame = selectedExample?.frame ?? (chapterFrame >= 0 ? chapterFrame : legacyFrame >= 0 ? legacyFrame : numericFrame);
  const frameIndex = Number.isInteger(sourceFrame) && sourceFrame >= 0 && sourceFrame < entry.frames.length
    ? sourceFrame + Number(Boolean(opening)) : null;
  const visuals = window.AncientMotion.createDeck(stage, frames.map((frame) => renderStage(frame, entry, 'stage')), 'frame');
  const copyPanels = window.AncientMotion.createDeck(copy, frames.map((frame, i) => {
    const examples = !frame.citations && entry.examples?.filter((example) => example.frame === i - Number(Boolean(opening)));
    return `<p class="frame-phase">${escapeHtml(frame.phase)}</p>
      <h2>${escapeHtml(frame.title)}</h2>
      ${frame.description ? `<p class="frame-description">${escapeHtml(frame.description)}</p>` : ''}
      ${frame.evidence && !frame.citations ? `<p class="frame-evidence">${escapeHtml(frame.evidence)}</p>` : ''}
      ${examples?.length ? `<div class="frame-examples">${examples.map((example) => exampleMarkup(entry, example, true)).join('')}</div>` : ''}
      <button type="button" class="frame-link" data-ref="${escapeHtml(frame.sourceIds[0])}">${frame.citations ? '查看文例出处' : '查看释义出处'}</button>`;
  }), 'copy');
  copy.removeAttribute('aria-live');
  const updateStatus = document.createElement('span');
  updateStatus.className = 'sr-only';
  updateStatus.setAttribute('role', 'status');
  copy.after(updateStatus);
  let index = 0;
  let displayedIndex = -1;
  let timer = null;
  let inView = false;
  let playback = validWitness || frameIndex !== null || selectedExample || selectedForm ? 'paused' : 'auto';
  let resumeMode = 'auto';
  let pauseVisuals = false;
  let remaining = null;
  let scheduledAt = 0;
  let activeMeaning = null;
  let activeExcerpt = null;
  const canvas = stage.querySelector('.meaning-canvas');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let scenePlayer = null;
  let sceneRequest = null;
  let loadedScene = null;
  let sceneComplete = false;
  let sceneUnavailable = false;
  let disposed = false;

  function openingScene() {
    return Boolean(canvas && index === 0);
  }

  function prepareScene() {
    if (scenePlayer || sceneUnavailable) return;
    if (loadedScene) {
      scenePlayer = window.AncientMeaningPlayer.mount(canvas, loadedScene, meaningSceneGlyph(entry), {
        onComplete() {
          sceneComplete = true;
          synchronizePlayback();
        }
      });
      return;
    }
    sceneRequest ??= meaningCatalog.load(entry.id).then((scene) => {
      loadedScene = scene;
    }).catch(() => {
      sceneUnavailable = true;
      if (!disposed) showSceneFallback(canvas);
    }).then(() => {
      if (!disposed) synchronizePlayback();
    });
  }

  function resetOpening() {
    sceneComplete = false;
    scenePlayer?.reset();
  }

  function clearMeaning() {
    activeMeaning?.setAttribute('aria-pressed', 'false');
    activeExcerpt?.classList.remove('is-highlighted');
    activeMeaning = null;
    activeExcerpt = null;
  }

  function highlightExcerpt(text) {
    if (!text) return;
    const excerpts = player.querySelectorAll('.motion-layer.is-current [data-excerpt]');
    activeExcerpt = [...excerpts].find((excerpt) => excerpt.dataset.excerpt === text);
    activeExcerpt?.classList.add('is-highlighted');
  }

  function showFrame(value, scrubbing) {
    visuals.mix(value, scrubbing);
    index = Math.round(value);
    if (index === displayedIndex) return;
    clearMeaning();
    displayedIndex = index;
    const frame = frames[index];
    if (openingScene()) resetOpening();
    visuals.select(index);
    copyPanels.select(index);
    updateStatus.textContent = frame.title;
    range.setAttribute('aria-valuetext', frame.title);
    position.textContent = `${index + 1} / ${frames.length}`;
    tabs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    synchronizePlayback();
  }

  function stopTimer(rememberTime) {
    if (rememberTime && timer !== null) remaining = Math.max(0, scheduledAt - performance.now());
    clearTimeout(timer);
    timer = null;
  }

  function synchronizePlayback() {
    if (disposed) return;
    const visible = inView && !document.hidden;
    const canPlay = visible && !reducedMotion.matches && playback !== 'paused';
    stage.classList.toggle('is-paused', !visible || reducedMotion.matches || pauseVisuals);
    const opening = openingScene();
    if (opening && visible) prepareScene();
    scenePlayer?.setRunning(opening && canPlay && !sceneComplete);
    if (!canPlay) {
      stopTimer(true);
      return;
    }
    if (index === finalIndex || timer !== null) return;
    if (opening && !sceneUnavailable) {
      if (sceneComplete) selectFrame(index + 1);
      return;
    }
    const readTime = Math.max(4_200, (frames[index].description ?? '').length * 112);
    const delay = remaining ?? readTime;
    remaining = null;
    scheduledAt = performance.now() + delay;
    timer = setTimeout(() => {
      timer = null;
      if (!inView || playback !== 'auto' || document.hidden || reducedMotion.matches || disposed) return;
      selectFrame(index + 1);
    }, delay);
  }

  function holdPlayback() {
    if (playback !== 'paused') resumeMode = playback;
    playback = 'paused';
    pauseVisuals = true;
    synchronizePlayback();
  }

  function startSeek() {
    playback = 'paused';
    resumeMode = 'auto';
    pauseVisuals = false;
    stopTimer(false);
    remaining = null;
    clearMeaning();
    synchronizePlayback();
  }

  function commitSeek(target) {
    if (canvas && target === 0) {
      resetOpening();
      playback = resumeMode = 'auto';
    }
    synchronizePlayback();
  }

  const selectFrame = window.AncientMotion.bindTimeline(range, frames.length, {
    update: showFrame,
    startScrub: startSeek,
    commit: commitSeek
  });

  function seek(target) {
    startSeek();
    selectFrame(target);
    commitSeek(target);
  }

  const observer = new IntersectionObserver(([visible]) => {
    inView = visible.intersectionRatio >= 0.25;
    synchronizePlayback();
  }, { threshold: 0.25 });
  observer.observe(stage);
  document.addEventListener('visibilitychange', synchronizePlayback);
  reducedMotion.addEventListener('change', synchronizePlayback);
  stopCurrentPlayback = () => {
    disposed = true;
    observer.disconnect();
    document.removeEventListener('visibilitychange', synchronizePlayback);
    reducedMotion.removeEventListener('change', synchronizePlayback);
    stopTimer(false);
    scenePlayer?.dispose();
  };

  range.addEventListener('keydown', (event) => {
    if (event.key !== ' ') return;
    event.preventDefault();
    if (playback !== 'paused' && index !== finalIndex) {
      holdPlayback();
      return;
    }
    if (index === finalIndex) {
      remaining = null;
      resumeMode = 'auto';
      selectFrame(0);
    }
    playback = resumeMode;
    pauseVisuals = false;
    synchronizePlayback();
  });
  tabs.forEach((button, i) => button.addEventListener('click', () => seek(i)));
  main.querySelectorAll('[data-meaning-frame]').forEach((button) => button.addEventListener('click', () => {
    seek(Number(button.dataset.meaningFrame));
    activeMeaning = button;
    activeMeaning.setAttribute('aria-pressed', 'true');
    highlightExcerpt(button.dataset.highlight);
    revealEntryPart(player, true);
  }));
  stage.addEventListener('focusin', () => holdPlayback());
  copy.addEventListener('focusin', () => holdPlayback());
  chapterList.addEventListener('focusin', () => holdPlayback());
  copy.addEventListener('click', (event) => {
    const button = event.target.closest('[data-ref]');
    if (!button) return;
    holdPlayback();
    document.getElementById(`ref-${button.dataset.ref}`)?.focus();
  });
  if (validWitness) {
    const witnessFrame = frames.findIndex((frame) => frame.glyph === witness);
    if (witnessFrame >= 0) {
      const preferred = frameIndex !== null && frames[frameIndex].glyph === witness ? frameIndex : witnessFrame;
      selectFrame(preferred);
      return player;
    }
    selectFrame(0);
    return document.getElementById(`witness-${witness}`);
  }
  selectFrame(frameIndex ?? 0);
  if (selectedExample) {
    if (frameIndex !== null) {
      highlightExcerpt(selectedExample.highlight || selectedExample.text);
      return player;
    }
    return [...main.querySelectorAll('[data-example-id]')].find((item) => item.dataset.exampleId === selectedExample.id) ?? null;
  }
  if (selectedForm) {
    return [...main.querySelectorAll('[data-form]')].find((item) => item.dataset.form === selectedForm.label) ?? null;
  }
  return frameIndex !== null ? player : null;
}

function renderSources() {
  main.innerHTML = `<article class="wrap inner sources-page" aria-labelledby="sources-heading">
    <h1 id="sources-heading">素材来源与授权</h1>
    ${window.ZimaiArchiveView.sources(archive.data?.meta)}
    <section class="reference-section" aria-labelledby="asset-heading">
      <h2 id="asset-heading">展示图与字形</h2>
      <ul class="source-list">
        ${exhibits.map(({ artifact }) => `<li>${externalLink(artifact.url, artifact.label)}
          <p>${escapeHtml(artifact.source)}。馆藏图像为公有领域。</p></li>`).join('')}
        ${Object.values(glyphs).map((glyph) => `<li>${externalLink(glyph.url, `${glyph.period} · ${glyph.label}`)}
          <p>${escapeHtml(glyph.source)}。${escapeHtml(glyph.license)}。</p>
          ${glyph.assetSource ? `<div class="source-actions">${externalLink(glyph.assetSource, '数字摹本文件')}
            ${glyph.url.includes('xiaoxue.iis.sinica.edu.tw') ? externalLink(sourceCatalogs[glyph.period], '小學堂检索入口') : ''}</div>` : ''}</li>`).join('')}
      </ul>
    </section>
    <section class="reference-section" aria-labelledby="source-heading">
      <h2 id="source-heading">资料库</h2>
      <ul class="source-list">
        <li>${externalLink('https://xiaoxue.iis.sinica.edu.tw/License/License', '小學堂文字學資料庫授权声明')}<p>查询所得的字形图片及字形属性采用 CC0 1.0。</p></li>
        <li>${externalLink('https://zdic.net/terms/', '汉典版权说明')}<p>本站采用有来源记录的字形摹本。</p></li>
        <li>${externalLink('https://www.unicode.org/reports/tr38/#kRSUnicode', 'Unicode Unihan 部首资料')}<p>字部索引采用 Unihan 17.0 的部首编号。${externalLink('https://www.unicode.org/license.txt', 'Unicode 数据许可')}</p></li>
        <li>${externalLink('https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/index.php', '香港中文大学《汉语多功能字库》')}<p>参考形义源流、早期用例和释读。</p></li>
        <li>${externalLink('https://dict.variants.moe.edu.tw/', '教育部《异体字字典》')}<p>参考有字书或文献依据的异体关系。</p></li>
        <li>${externalLink('https://cc-cedict.org/wiki/start', 'CC-CEDICT（MDBG 及贡献者）')}<p>现代用字独立白话释读及英文原文，采用 2026-12-28 固定版。${externalLink('https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0')} · ${externalLink('archive/dictionary-bilingual/source-extract.txt','原始记录摘录')}</p></li>
      </ul>
    </section>
  </article>`;
}

function archiveError(message) {
  return `<section class="wrap inner"><h1>${message}</h1><p class="inner-desc"><button type="button" class="pill" data-archive-retry>重试</button> <a class="text-link" href="#/catalog">回字库查找</a></p></section>`;
}

async function renderRoute({ focus = false } = {}) {
  const revision = ++routeRevision;
  stopCurrentPlayback();
  stopCurrentPlayback = () => {};
  const [pathname, query] = (location.hash.slice(1) || '/').split('?');
  const [section, id] = pathname.split('/').filter(Boolean);
  const params = new URLSearchParams(query);
  let entry;
  let entryId;
  if (section === 'entry' && id) {
    try { entryId = decodeURIComponent(id); entry = getEntry(entryId); }
    catch (error) { if (!(error instanceof URIError)) throw error; }
  }
  let target = null;
  let dictionaryHead;
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const active = link.dataset.nav === (section === 'entry' || section === 'dictionary' ? 'catalog' : section || 'home');
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const archiveRoute = section === 'entry' && !entry && /^u[0-9a-f]{4,6}$/.test(entryId ?? '');
  const unidentifiedRoute = section === 'unidentified';
  const dictionaryRoute = section === 'dictionary';
  if (section === 'catalog' || archiveRoute || unidentifiedRoute) {
    if (!archive.data) main.innerHTML = '<section class="wrap inner" aria-busy="true"><p role="status">正在载入古汉字材料…</p></section>';
    try { await archive.load(entries); }
    catch { /* The next navigation or explicit retry can reload the index. */ }
    if (revision !== routeRevision) return;
  }
  const archiveEntry = archiveRoute && archive.data?.byId.get(entryId);
  if (section === 'catalog') renderCatalog(params);
  else if (section === 'sources') renderSources();
  else if ((archiveRoute || unidentifiedRoute) && !archive.data) main.innerHTML = archiveError('古汉字材料暂时无法载入');
  else if (unidentifiedRoute) main.innerHTML = window.ZimaiArchiveView.unidentified(archive.data.meta.unidentifiedWitnesses ?? []);
  else if (entry) target = renderEntry(entry, params);
  else if (dictionaryRoute) {
    const record = window.ZimaiDictionaryOnly?.fromRoute(id);
    dictionaryHead = record?.head;
    if (!record) main.innerHTML = '<section class="wrap inner"><h1>找不到这个辞典条目</h1><a class="text-link" href="#/catalog">回字库查找</a></section>';
    else {
      main.innerHTML = '<section class="wrap inner" aria-busy="true"><p role="status">正在载入辞典释义…</p></section>';
      try {
        const rows = await window.ZimaiDictionaryOnly.rows(record);
        if (revision !== routeRevision) return;
        main.innerHTML = dictionaryPage(record, rows);
      } catch {
        if (revision !== routeRevision) return;
        main.innerHTML = archiveError('辞典释义暂时无法载入');
      }
    }
  }
  else if (archiveEntry) {
    if (!main.querySelector('[aria-busy]')) main.innerHTML = '<section class="wrap inner" aria-busy="true"><p role="status">正在载入这个字的材料…</p></section>';
    try {
      const [witnesses, definitions, witnessFonts] = await Promise.all([
        archive.witnesses(archiveEntry), archive.definitions(archiveEntry), archive.witnessFonts(archiveEntry)
      ]);
      if (revision !== routeRevision) return;
      const curated = getEntry(archiveEntry.curatedId);
      const selectedWitness = params.get('witness');
      const explanation = window.ZimaiArchiveExplanations[archiveEntry.id];
      main.innerHTML = window.ZimaiArchiveView.entry(archiveEntry, witnesses, {
        selectedWitness, curatorUrl: curated && entryLink(curated.id), backUrl: routeCatalog(),
        representatives: archive.representatives(archiveEntry.title), definitions, explanation, witnessFonts,
        modernRelated: window.ZimaiDictionaryOnly?.modernRelated?.(archiveEntry.title, archive.data),
        comparisonStages: archive.comparisonStages(archiveEntry, witnesses, witnessFonts)
      });
      stopCurrentPlayback = window.ZimaiArchiveMotion.mount(main, archiveEntry.id, explanation);
      if (selectedWitness) target = [...main.querySelectorAll('[data-archive-witness]')].find((item) => item.dataset.archiveWitness === selectedWitness);
    } catch {
      if (revision !== routeRevision) return;
      main.innerHTML = archiveError('字形材料暂时无法载入');
    }
  }
  else if (section === 'entry') {
    main.innerHTML = '<section class="wrap inner"><h1>找不到这个字条</h1><p class="inner-desc"><a class="text-link" href="#/catalog">回字库查找</a></p></section>';
  } else renderHome();
  document.title = entry || archiveEntry || dictionaryHead ? `${(entry || archiveEntry)?.title ?? dictionaryHead} · 字脉` : siteTitle;
  if (target) {
    revealEntryPart(target);
    return;
  }
  window.scrollTo(0, 0);
  if (focus && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
}

document.getElementById('skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  main.focus();
});
main.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (event.target.closest('[data-archive-retry]')) {
    event.preventDefault();
    renderRoute({ focus: true });
    return;
  }
  const quote = event.target.closest('a.meaning-quote');
  if (quote?.hash !== location.hash) return;
  event.preventDefault();
  renderRoute({ focus: true });
});
window.addEventListener('hashchange', () => renderRoute({ focus: true }));
renderRoute();
