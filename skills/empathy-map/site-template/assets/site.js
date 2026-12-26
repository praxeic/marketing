/* Empathy Map local website. Works from file:// with no server, no network and no dependencies.
   Load order on every page: assets/site.js, then data/*.js. Rendering starts on DOMContentLoaded. */
(function (root) {
  'use strict';

  const PAGES = [
    { id: 'overview', file: 'index.html', num: '', title: 'Overview' },
    { id: '00', file: '00-icp.html', num: '00', title: 'ICP', question: 'Who exactly are we researching?' },
    { id: '01', file: '01-category-spend.html', num: '01', title: 'Category spend', question: 'What do they already pay for, and how much?' },
    { id: '02', file: '02-loves.html', num: '02', title: 'Loves', question: 'What do they love about what they pay for?' },
    { id: '03', file: '03-hates.html', num: '03', title: 'Hates', question: 'What do they hate about it?' },
    { id: '04', file: '04-wants.html', num: '04', title: 'Wants & meaning', question: 'What do they actually want, and why does it matter to them?' },
    { id: '05', file: '05-obstacle.html', num: '05', title: 'Obstacle & pain', question: 'What keeps them from getting it, and how does that feel?' },
    { id: '05b', file: '05b-transformation.html', num: '05b', title: 'Transformation', question: 'From what, to what, in their own words?' },
    { id: '07', file: '07-market-gap.html', num: '07', title: 'Market gap', question: 'What is missing that would get them past the obstacle?' },
    { id: '08', file: '08-usp.html', num: '08', title: 'USP, topic & offer', question: 'What must the solution be, and how do we say it?' },
    { id: '09', file: '09-content-topics.html', num: '09', title: 'Content topics', question: 'What should they publish first?' },
    { id: 'quotes', file: 'quotes.html', num: '', title: 'All quotes' }
  ];

  const CREDIT = {
    href: 'https://free-ai-employee.praxeic.com/?utm_source=empathy_map_site',
    text: 'Want an AI employee to act on this map? Praxeic sets one up free.'
  };

  class Html {
    static esc(value) {
      return String(value == null ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    static safeUrl(value) {
      const url = String(value || '').trim();
      return /^https?:\/\//i.test(url) ? url : '';
    }

    static plural(n, word) { return `${n} ${word}${n === 1 ? '' : 's'}`; }

    static hostOf(url) {
      const m = /^https?:\/\/([^/?#]+)/i.exec(url || '');
      return m ? m[1].replace(/^www\./, '') : '';
    }
  }

  class MapStore {
    constructor() {
      this.overviewData = {};
      this.stepData = {};
    }

    overview(data) { this.overviewData = data || {}; }

    step(data) { if (data && data.id) this.stepData[String(data.id)] = data; }

    get(id) { return this.stepData[id] || { id: id, themes: [], sections: [] }; }

    quotesFor(id) {
      const out = [];
      for (const theme of this.get(id).themes || []) {
        for (const q of theme.quotes || []) out.push(Object.assign({ step: id, theme: theme.title || '' }, q));
      }
      return out;
    }

    allQuotes() {
      let out = [];
      for (const page of PAGES) if (/^\d\db?$/.test(page.id)) out = out.concat(this.quotesFor(page.id));
      return out;
    }

    speakers(quotes) {
      return new Set(quotes.map((q) => (q.author || q.url || q.id || '').toLowerCase())).size;
    }
  }

  class TextRenderer {
    constructor(store) {
      this.index = {};
      for (const q of store.allQuotes()) this.index[q.id] = q.step;
    }

    /** Escapes plain text and links (03 H04)-style references to the quote they cite. */
    inline(text) {
      return Html.esc(text).replace(/\b(0[0-9]b?)\s([SLHWOT]\d{1,3})\b/g, (all, step, id) => {
        const page = PAGES.find((p) => p.id === (this.index[id] || step));
        return page ? `<a class="ref" href="${page.file}#${id}">${step} ${id}</a>` : all;
      });
    }

    paragraphs(text) {
      return String(text || '').split(/\n\s*\n/).filter((p) => p.trim())
        .map((p) => `<p>${this.inline(p).replace(/\n/g, '<br>')}</p>`).join('');
    }

    list(items, ordered) {
      if (!items || !items.length) return '';
      const tag = ordered ? 'ol' : 'ul';
      return `<${tag}>${items.map((i) => `<li>${this.inline(i)}</li>`).join('')}</${tag}>`;
    }
  }

  class QuoteCard {
    constructor(text) { this.text = text; }

    render(q, showStep) {
      const url = Html.safeUrl(q.url);
      const meta = [q.platform, q.author, q.date, q.context].filter(Boolean).map(Html.esc).join(' · ');
      const step = showStep ? `<span class="tag">${Html.esc(q.step)} · ${Html.esc(q.theme)}</span>` : '';
      const source = url
        ? `<a class="source" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">Source: ${Html.esc(Html.hostOf(url))}</a>`
        : '<span class="source missing">No source link</span>';
      const haystack = [q.id, q.text, q.platform, q.author, q.theme, q.context].join(' ').toLowerCase();
      return `<article class="quote" id="${Html.esc(q.id)}" data-step="${Html.esc(q.step)}" data-search="${Html.esc(haystack)}">
  <div class="quote-head"><span class="qid">${Html.esc(q.id)}</span>${step}</div>
  <blockquote>${Html.esc(q.text)}</blockquote>
  <div class="quote-meta">${meta}</div>
  ${source}
</article>`;
    }
  }

  class Evidence {
    constructor(store) {
      this.byId = {};
      for (const q of store.allQuotes()) this.byId[q.id] = q;
    }

    /** Short list of cited quotes, each linking to its card on the step page. */
    render(ids) {
      const items = (ids || []).map((id) => {
        const key = String(id).trim().split(/\s+/).pop();
        const q = this.byId[key];
        if (!q) return `<li class="missing">${Html.esc(id)}: quote not found in this map</li>`;
        const page = PAGES.find((p) => p.id === q.step);
        return `<li><a class="ref" href="${page ? page.file : ''}#${Html.esc(q.id)}">${Html.esc(q.step)} ${Html.esc(q.id)}</a> <q>${Html.esc(q.text)}</q></li>`;
      }).join('');
      return items ? `<ul class="evidence">${items}</ul>` : '<p class="missing">No quote cited.</p>';
    }
  }

  class EmotionRenderer {
    constructor(store, text) { this.evidence = new Evidence(store); this.text = text; }

    rows(entries, keyField, keyLabel, valueField, valueLabel) {
      return entries.map((e) => `<div class="emotion">
  <div class="emotion-key"><div class="label">${keyLabel}</div><strong>${this.text.inline(e[keyField])}</strong></div>
  <div class="emotion-value"><div class="label">${valueLabel}${e.inference ? ' <span class="inference">inference</span>' : ''}</div><p>${this.text.inline(e[valueField])}</p>${this.evidence.render(e.quotes)}</div>
</div>`).join('');
    }

    meanings(list) {
      if (!list || !list.length) return '';
      return `<section class="card emotional" id="why-it-matters"><h2>Why it matters to them</h2><p class="muted">The emotional driver under each want, in their own words.</p>${this.rows(list, 'desire', 'Desire', 'meaning', 'Why it matters')}</section>`;
    }

    pains(list) {
      if (!list || !list.length) return '';
      return `<section class="card emotional" id="emotional-pain"><h2>Emotional pain</h2><p class="muted">How each obstacle feels, in their own words.</p>${this.rows(list, 'obstacle', 'Obstacle', 'pain', 'How it feels')}</section>`;
    }

    transformation(t, withQuotes) {
      if (!t || !t.from || !t.to) return '';
      const side = (cls, label, x) => `<div class="tx-side ${cls}"><div class="label">${label}</div><p class="tx-situation">${this.text.inline(x.situation)}</p>${x.feeling ? `<p class="tx-feeling">Feels: ${this.text.inline(x.feeling)}</p>` : ''}${withQuotes ? this.evidence.render(x.quotes) : ''}</div>`;
      return `<section class="transformation" id="transformation"><div class="label">The transformation</div>
  <div class="tx-grid">${side('tx-from', 'From', t.from)}<div class="tx-arrow" aria-hidden="true">→</div>${side('tx-to', 'To', t.to)}</div>
  ${t.statement ? `<p class="tx-statement">${this.text.inline(t.statement)}</p>` : ''}
  ${withQuotes ? '' : '<p class="muted"><a href="05b-transformation.html">See the quotes behind it</a></p>'}
</section>`;
    }
  }

  class Layout {
    constructor(store) { this.store = store; }

    title() {
      const o = this.store.overviewData;
      return o.audience || o.business || 'Empathy map';
    }

    header() {
      const o = this.store.overviewData;
      const sub = [o.business, o.created ? `Built ${o.created}` : ''].filter(Boolean).map(Html.esc).join(' · ');
      return `<header class="top"><div class="wrap">
  <a class="brand" href="index.html"><span class="brand-kicker">Empathy map</span><span class="brand-name">${Html.esc(this.title())}</span></a>
  ${sub ? `<div class="brand-sub">${sub}</div>` : ''}
</div></header>`;
    }

    nav(current) {
      const links = PAGES.map((p) => {
        const label = p.num ? `<span class="num">${p.num}</span> ${Html.esc(p.title)}` : Html.esc(p.title);
        const cls = p.id === current ? ' class="active" aria-current="page"' : '';
        return `<a href="${p.file}"${cls}>${label}</a>`;
      }).join('');
      return `<nav class="steps" aria-label="Map sections"><div class="wrap">${links}</div></nav>`;
    }

    pager(current) {
      const i = PAGES.findIndex((p) => p.id === current);
      const prev = PAGES[i - 1], next = PAGES[i + 1];
      const left = prev ? `<a href="${prev.file}">← ${Html.esc(prev.num ? prev.num + ' ' + prev.title : prev.title)}</a>` : '<span></span>';
      const right = next ? `<a href="${next.file}">${Html.esc(next.num ? next.num + ' ' + next.title : next.title)} →</a>` : '<span></span>';
      return `<div class="pager">${left}${right}</div>`;
    }

    footer() {
      return `<footer class="foot"><div class="wrap">
  <span class="made"><span class="px-wordmark" aria-label="Praxeic">praxe<span class="px-i">ı</span>c</span> Made by Praxeic</span>
  <a class="credit" href="${CREDIT.href}" target="_blank" rel="noopener">${Html.esc(CREDIT.text)}</a>
</div></footer>`;
    }
  }

  class PageRenderer {
    constructor(store) {
      this.store = store;
      this.text = new TextRenderer(store);
      this.cards = new QuoteCard(this.text);
      this.emotion = new EmotionRenderer(store, this.text);
    }

    render(id) {
      if (id === 'overview') return this.overview();
      if (id === 'quotes') return this.quotes();
      return this.step(id);
    }

    /** Counts distinct quotes cited by a transformation (it reuses quotes from earlier steps). */
    citedIn(tx) {
      if (!tx) return 0;
      const ids = [].concat((tx.from || {}).quotes || [], (tx.to || {}).quotes || [], tx.quotes || []);
      return new Set(ids.map((id) => String(id).trim().split(/\s+/).pop())).size;
    }

    overview() {
      const o = this.store.overviewData, t = this.text;
      const total = this.store.allQuotes();
      const rows = PAGES.filter((p) => p.num).map((p) => {
        const n = p.id === '05b' ? this.citedIn(this.store.get('05b').transformation) : this.store.quotesFor(p.id).length;
        return `<tr><td class="num">${p.num}</td><td><a href="${p.file}">${Html.esc(p.title)}</a></td><td>${Html.esc(p.question)}</td><td class="count">${n ? Html.plural(n, 'quote') : (['00', '07', '08', '09'].includes(p.id) ? 'synthesis' : '0 quotes')}</td></tr>`;
      }).join('');
      const chain = (o.chain || []).map((c) => `<li><span class="num">${Html.esc(c.step)}</span> ${t.inline(c.text)}</li>`).join('');
      const statement = (label, value) => value ? `<div class="statement"><div class="label">${label}</div><p>${t.inline(value)}</p></div>` : '';
      return `<section class="hero">
  <h1>${Html.esc(o.audience || 'Empathy map')}</h1>
  ${o.intro ? `<p class="lead">${t.inline(o.intro)}</p>` : ''}
  <div class="stats"><span>${Html.plural(total.length, 'verbatim quote').replace(/^(\d+)/, '<b>$1</b>')}</span><span>${Html.plural(this.store.speakers(total), 'speaker').replace(/^(\d+)/, '<b>$1</b>')}</span><span><b>${new Set(total.map((q) => Html.hostOf(q.url))).size}</b> source sites</span></div>
</section>
${this.emotion.transformation(this.store.get('05b').transformation, false)}
${o.usp ? `<section class="usp"><div class="label">USP</div><p>${t.inline(o.usp)}</p></section>` : ''}
<section class="card"><h2>The essence</h2>${t.paragraphs(o.essence)}${o.topThree && o.topThree.length ? '<h3>Top three</h3>' + t.list(o.topThree, true) : ''}</section>
<section class="grid2">${statement('Topic', o.topic)}${statement('Offer', o.offer)}${statement('Five-second test', o.fiveSecond)}</section>
${chain ? `<section class="card"><h2>The chain in one screen</h2><ol class="chain">${chain}</ol></section>` : ''}
<section class="card"><h2>Read it in order</h2><table class="toc"><thead><tr><th>#</th><th>Step</th><th>What it answers</th><th>Evidence</th></tr></thead><tbody>${rows}</tbody></table><p class="muted">There's no 06, same as the method.</p></section>
${o.method ? `<section class="card"><h2>Method</h2>${t.paragraphs(o.method)}</section>` : ''}
${o.gaps && o.gaps.length ? `<section class="card honesty"><h2>Gaps and honesty notes</h2>${t.list(o.gaps)}</section>` : ''}`;
    }

    step(id) {
      const page = PAGES.find((p) => p.id === id) || PAGES[1];
      const s = this.store.get(page.id), t = this.text;
      const quotes = this.store.quotesFor(page.id);
      const themes = (s.themes || []).filter((th) => (th.quotes || []).length);
      const ranking = themes.length ? `<section class="card"><h2>Theme ranking</h2><table class="toc"><thead><tr><th>#</th><th>Theme</th><th>Excerpts</th><th>Speakers</th></tr></thead><tbody>${themes.map((th, i) => `<tr><td class="num">${i + 1}</td><td><a href="#theme-${i + 1}">${Html.esc(th.title)}</a></td><td class="count">${th.quotes.length}</td><td class="count">${this.store.speakers(th.quotes)}</td></tr>`).join('')}</tbody></table></section>` : '';
      const themeHtml = themes.map((th, i) => `<section class="theme" id="theme-${i + 1}"><h2>${i + 1}. ${Html.esc(th.title)} <span class="muted">${Html.plural(th.quotes.length, 'excerpt')}</span></h2>${th.note ? `<p class="muted">${t.inline(th.note)}</p>` : ''}${th.quotes.map((q) => this.cards.render(Object.assign({ step: page.id, theme: th.title }, q), false)).join('')}</section>`).join('');
      const sections = (s.sections || []).map((sec) => `<section class="card"><h2>${Html.esc(sec.heading)}</h2>${t.paragraphs(sec.text)}</section>`).join('');
      const table = s.table && s.table.rows ? `<section class="card"><table class="toc"><thead><tr>${(s.table.columns || []).map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${t.inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>` : '';
      const empty = !s.essence && !quotes.length && !sections && !s.transformation ? '<section class="card"><p class="muted">This step hasn\'t been written yet.</p></section>' : '';
      return `<section class="hero"><div class="kicker">Step ${page.num}${s.status ? ' · ' + Html.esc(s.status) : ''}</div><h1>${Html.esc(page.title)}</h1><p class="lead">${Html.esc(page.question)}</p>${quotes.length ? `<div class="stats"><span>${Html.plural(quotes.length, 'quote').replace(/^(\d+)/, '<b>$1</b>')}</span><span>${Html.plural(this.store.speakers(quotes), 'speaker').replace(/^(\d+)/, '<b>$1</b>')}</span></div>` : ''}</section>
${s.essence ? `<section class="card"><h2>The essence</h2>${t.paragraphs(s.essence)}${s.topThree && s.topThree.length ? '<h3>Top three</h3>' + t.list(s.topThree, true) : ''}</section>` : ''}
${s.summary && s.summary.length ? `<section class="card"><h2>Summary</h2>${t.list(s.summary, true)}</section>` : ''}
${this.emotion.transformation(s.transformation, true)}${this.emotion.pains(s.pains)}${this.emotion.meanings(s.meanings)}
${empty}${sections}${table}${ranking}${themeHtml}`;
    }

    quotes() {
      const all = this.store.allQuotes();
      const options = PAGES.filter((p) => this.store.quotesFor(p.id).length)
        .map((p) => `<option value="${p.id}">${p.num} ${Html.esc(p.title)}</option>`).join('');
      return `<section class="hero"><h1>All quotes</h1><p class="lead">Every verbatim quote in the map, with its source. Search by any word, or filter by step.</p></section>
<section class="filters" role="search">
  <input id="q" type="search" placeholder="Search quotes, sources, themes…" aria-label="Search quotes">
  <select id="step" aria-label="Filter by step"><option value="">All steps</option>${options}</select>
  <span id="count" class="muted">${Html.plural(all.length, 'quote')}</span>
</section>
<section id="quote-list">${all.map((q) => this.cards.render(q, true)).join('')}</section>`;
    }
  }

  class QuoteFilter {
    constructor(doc) { this.doc = doc; }

    bind() {
      const input = this.doc.getElementById('q'), select = this.doc.getElementById('step');
      if (!input || !select) return;
      const apply = () => this.apply(input.value, select.value);
      input.addEventListener('input', apply);
      select.addEventListener('change', apply);
    }

    apply(query, step) {
      const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const card of this.doc.querySelectorAll('#quote-list .quote')) {
        const hay = card.getAttribute('data-search') || '';
        const ok = (!step || card.getAttribute('data-step') === step) && words.every((w) => hay.includes(w));
        card.hidden = !ok;
        if (ok) shown += 1;
      }
      const count = this.doc.getElementById('count');
      if (count) count.textContent = `${shown} quote${shown === 1 ? '' : 's'}`;
    }
  }

  class EmpathySite {
    constructor(store, doc) {
      this.store = store;
      this.doc = doc;
      this.layout = new Layout(store);
    }

    /** Returns the full HTML for one page; used by mount() and by scripts/validate.mjs. */
    render(pageId) {
      const body = new PageRenderer(this.store).render(pageId);
      return `${this.layout.header()}${this.layout.nav(pageId)}<main class="wrap">${body}${this.layout.pager(pageId)}</main>${this.layout.footer()}`;
    }

    mount() {
      const pageId = this.doc.body.getAttribute('data-page') || 'overview';
      const app = this.doc.getElementById('app');
      app.innerHTML = this.render(pageId);
      const page = PAGES.find((p) => p.id === pageId);
      this.doc.title = `${page && page.id !== 'overview' ? page.title + ' · ' : ''}${this.layout.title()} · Empathy map`;
      if (pageId === 'quotes') new QuoteFilter(this.doc).bind();
      const hash = (root.location && root.location.hash || '').slice(1);
      const target = hash && this.doc.getElementById(decodeURIComponent(hash));
      if (target && target.scrollIntoView) target.scrollIntoView();
    }
  }

  const store = new MapStore();
  root.EmpathyMap = store;
  root.EmpathySiteKit = { PAGES, CREDIT, MapStore, EmpathySite, Html };
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => new EmpathySite(store, root.document).mount());
  }
})(typeof window !== 'undefined' ? window : globalThis);
