/* Empathy Map local website. Works from file:// with no server, no network and no dependencies.
   Load order on every page: assets/site.js, then data/*.js. Rendering starts on DOMContentLoaded. */
(function (root) {
  'use strict';

  const STAGES = [
    'Totally Unaware',
    'Problem Aware',
    'Solution Aware',
    'Niche Aware',
    'Offer Aware'
  ];

  const MARKETING = [
    { id: 'mission', pageId: 'mk-mission', file: 'marketing-mission.html', dataFile: 'data/mk-mission.js', title: 'Mission statement', question: 'Why does this business exist, in the customer\'s words?' },
    { id: 'pitch', pageId: 'mk-pitch', file: 'marketing-pitch.html', dataFile: 'data/mk-pitch.js', title: 'Elevator pitch', question: 'How do you explain what you do in one sentence?' },
    { id: 'story', pageId: 'mk-story', file: 'marketing-story.html', dataFile: 'data/mk-story.js', title: 'Marketing story', question: 'What is the full story that earns trust?' },
    { id: 'cta', pageId: 'mk-cta', file: 'marketing-cta.html', dataFile: 'data/mk-cta.js', title: 'Call to action', question: 'What are the three simple steps to get started?' },
    { id: 'icp', pageId: 'mk-icp', file: 'marketing-icp.html', dataFile: 'data/mk-icp.js', title: 'ICP description', question: 'Who is the exact person we are writing for?' },
    { id: 'journey', pageId: 'mk-journey', file: 'marketing-journey.html', dataFile: 'data/mk-journey.js', title: 'Buyer\'s journey', question: 'What do they think and need at each of the five stages?' },
    { id: 'ad', pageId: 'mk-ad', file: 'marketing-ad.html', dataFile: 'data/mk-ad.js', title: 'Problem-aware ad', question: 'How do we stop someone who feels the problem right now?' },
    { id: 'landing', pageId: 'mk-landing', file: 'marketing-landing.html', dataFile: 'data/mk-landing.js', title: 'Sales landing page', question: 'How does the full page turn a visitor into a lead?' },
    { id: 'social', pageId: 'mk-social', file: 'marketing-social.html', dataFile: 'data/mk-social.js', title: 'A week of posts', question: 'What seven posts speak to them across the awareness stages?' },
    { id: 'emails', pageId: 'mk-emails', file: 'marketing-emails.html', dataFile: 'data/mk-emails.js', title: 'Welcome emails', question: 'How do we move a new contact from Problem Aware to Offer Aware?' }
  ];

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
  ].concat(MARKETING.map((m) => ({
    id: m.pageId,
    mkId: m.id,
    file: m.file,
    num: '',
    title: m.title,
    question: m.question,
    group: 'marketing'
  })));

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

    static safeInputType(value) {
      const allowed = ['text', 'email', 'tel', 'url', 'number', 'textarea'];
      const v = String(value || 'text').toLowerCase().trim();
      return allowed.includes(v) ? v : 'text';
    }

    static safeComment(value) {
      return Html.esc(value).replace(/-{2,}/g, ' - ').replace(/^-|-$/g, '');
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
      this.marketingData = {};
      this.marketingPages = {};
    }

    overview(data) { this.overviewData = data || {}; }

    step(data) { if (data && data.id) this.stepData[String(data.id)] = data; }

    marketing(data) { this.marketingData = data || {}; }

    marketingPage(data) {
      if (data && data.id) this.marketingPages[String(data.id)] = data;
    }

    get(id) { return this.stepData[id] || { id: id, themes: [], sections: [] }; }

    getMarketing(id) { return this.marketingPages[String(id)] || null; }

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

    quoteById() {
      const map = {};
      for (const q of this.allQuotes()) map[q.id] = q;
      return map;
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
      this.byId = store.quoteById();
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

    /** Renders cited quotes when present, or a clean source note when a flag explains why there are none. */
    renderWithFlag(ids, flag) {
      if (ids && ids.length) return this.render(ids);
      if (flag) return `<p class="muted">Source: ${Html.esc(flag)}.</p>`;
      return '<p class="missing">No quote cited.</p>';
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
      const m = this.store.marketingData;
      if (o.audience && o.audience !== 'Your audience') return o.audience;
      return m.business || m.audience || o.audience || o.business || 'Empathy map';
    }

    header() {
      const o = this.store.overviewData;
      const m = this.store.marketingData;
      const biz = o.business || m.business || '';
      const created = o.created || m.created || '';
      const sub = [biz, created ? `Built ${created}` : ''].filter(Boolean).map(Html.esc).join(' · ');
      return `<header class="top"><div class="wrap">
  <a class="brand" href="index.html"><span class="brand-kicker">Empathy map</span><span class="brand-name">${Html.esc(this.title())}</span></a>
  ${sub ? `<div class="brand-sub">${sub}</div>` : ''}
</div></header>`;
    }

    navLink(p, current) {
      const label = p.num ? `<span class="num">${p.num}</span> ${Html.esc(p.title)}` : Html.esc(p.title);
      const cls = p.id === current ? ' class="active" aria-current="page"' : '';
      return `<a href="${p.file}"${cls}>${label}</a>`;
    }

    nav(current) {
      const mapLinks = PAGES.filter((p) => p.group !== 'marketing').map((p) => this.navLink(p, current)).join('');
      const mkLinks = PAGES.filter((p) => p.group === 'marketing').map((p) => this.navLink(p, current)).join('');
      return `<nav class="steps" aria-label="Map and marketing sections"><div class="wrap">
  <div class="nav-row">${mapLinks}</div>
  <div class="nav-row nav-marketing" aria-label="Marketing"><span class="nav-group-label">Marketing</span>${mkLinks}</div>
</div></nav>`;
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

  class MarketingRenderer {
    static JOURNEY_FIELDS = [
      { key: 'mindset', label: 'Where they are mentally (objections)' },
      { key: 'info', label: 'What info they need' },
      { key: 'create', label: 'Content to create' },
      { key: 'test', label: 'Content to test' },
      { key: 'terms', label: 'Key terms' },
      { key: 'where', label: 'Where to advertise' }
    ];

    constructor(store, text) {
      this.store = store;
      this.text = text;
      this.evidence = new Evidence(store);
    }

    badge(flag) {
      if (!flag) return '';
      const cls = String(flag).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      return ` <span class="badge badge-${Html.esc(cls)}">${Html.esc(flag)}</span>`;
    }

    hero(page, data) {
      const m = this.store.marketingData || {};
      const parts = ['Marketing'];
      if (data && data.built) parts.push(`Built ${data.built}`);
      const metaPills = [];
      if (m.business) metaPills.push(`<span><b>Business</b> ${Html.esc(m.business)}</span>`);
      if (m.source === 'answers') metaPills.push('<span class="badge badge-from-your-answers">from your answers</span>');
      else if (m.source === 'map') metaPills.push('<span><b>Source</b> Empathy map quotes</span>');
      return `<section class="hero">
  <div class="kicker">${Html.esc(parts.join(' · '))}</div>
  <h1>${Html.esc(page.title)}</h1>
  <p class="lead">${data && data.intro ? this.text.inline(data.intro) : Html.esc(page.question || '')}</p>
  ${metaPills.length && data ? `<div class="stats">${metaPills.join('')}</div>` : ''}
</section>`;
    }

    notes(data) {
      if (!data || !Array.isArray(data.notes) || !data.notes.length) return '';
      return `<section class="card honesty"><h2>Notes</h2>${this.text.list(data.notes)}</section>`;
    }

    slotsSection(slots, heading) {
      const list = Array.isArray(slots) ? slots : [];
      if (!list.length) return '';
      const rows = list.map((s) => `<div class="emotion">
  <div class="emotion-key"><div class="label">${Html.esc(s.slot || 'Slot')}${this.badge(s.flag)}</div></div>
  <div class="emotion-value"><p>${this.text.inline(s.text)}</p>${this.evidence.renderWithFlag(s.quotes, s.flag)}</div>
</div>`).join('');
      return `<section class="card"><h2>${Html.esc(heading || 'Evidence by slot')}</h2>${rows}</section>`;
    }

    statementCard(label, text, extraHtml) {
      return `<section class="usp"><div class="label">${Html.esc(label)}</div><div class="mk-copy">${this.text.paragraphs(text)}</div>${extraHtml || ''}</section>`;
    }

    notBuilt(page) {
      return `${this.hero(page, null)}<section class="card"><p class="muted">Not built yet. Run <code>/marketing</code> to write this page.</p></section>`;
    }

    render(pageId) {
      const page = PAGES.find((p) => p.id === pageId);
      if (!page || !page.mkId) return '';
      const data = this.store.getMarketing(page.mkId);
      if (!data) return this.notBuilt(page);
      const builders = {
        mission: () => this.mission(page, data),
        pitch: () => this.pitch(page, data),
        story: () => this.story(page, data),
        cta: () => this.cta(page, data),
        icp: () => this.icp(page, data),
        journey: () => this.journey(page, data),
        ad: () => this.ad(page, data),
        landing: () => this.landing(page, data),
        social: () => this.social(page, data),
        emails: () => this.emails(page, data)
      };
      const fn = builders[page.mkId];
      return fn ? fn() : this.notBuilt(page);
    }

    mission(page, data) {
      return `${this.hero(page, data)}
<section class="card owner-note"><div class="label">Owner note</div><p>This is for you, the owner, not for customers.</p></section>
${this.statementCard('Mission statement', data.statement)}
${this.slotsSection(data.slots, 'Behind each slot')}
${this.notes(data)}`;
    }

    pitch(page, data) {
      return `${this.hero(page, data)}
${this.statementCard('Elevator pitch', data.statement)}
${this.slotsSection(data.slots, 'Behind each slot')}
${this.notes(data)}`;
    }

    story(page, data) {
      return `${this.hero(page, data)}
${this.statementCard('Marketing story', data.statement)}
${this.slotsSection(data.slots, 'Behind each slot')}
${this.notes(data)}`;
    }

    cta(page, data) {
      const steps = Array.isArray(data.steps) && data.steps.length
        ? `<ol class="cta-steps">${data.steps.map((s) => `<li>${this.text.inline(s)}</li>`).join('')}</ol>`
        : '';
      return `${this.hero(page, data)}
<section class="usp"><div class="label">Call to action</div>${steps}<div class="mk-copy">${this.text.paragraphs(data.statement)}</div></section>
${this.slotsSection(data.slots, 'Behind each slot')}
${this.notes(data)}`;
    }

    icp(page, data) {
      return `${this.hero(page, data)}
${this.statementCard('ICP description', data.statement)}
${this.slotsSection(data.slots, 'Profile slots')}
${this.notes(data)}`;
    }

    journey(page, data) {
      const stages = Array.isArray(data.stages) ? data.stages : [];
      const toc = stages.length
        ? `<section class="card"><h2>The five stages</h2><ol class="chain">${stages.map((st, i) => `<li><span class="num">0${i + 1}</span> <a href="#stage-${i + 1}">${Html.esc(st.stage || '')}</a></li>`).join('')}</ol></section>`
        : '';
      const cards = stages.map((st, i) => {
        const rows = MarketingRenderer.JOURNEY_FIELDS.map((f) => {
          const item = st[f.key] || {};
          return `<div class="emotion">
  <div class="emotion-key"><div class="label">${Html.esc(f.label)}${this.badge(item.flag)}</div></div>
  <div class="emotion-value"><p>${this.text.inline(item.text || '')}</p>${this.evidence.renderWithFlag(item.quotes, item.flag)}</div>
</div>`;
        }).join('');
        return `<section class="card" id="stage-${i + 1}"><div class="label">Stage ${i + 1} of ${stages.length}</div><h2>${Html.esc(st.stage || '')}</h2>${rows}</section>`;
      }).join('');
      return `${this.hero(page, data)}${toc}${cards}${this.notes(data)}`;
    }

    ad(page, data) {
      const script = data.script
        ? `<div class="mk-script"><div class="label">CTA script</div>${this.text.paragraphs(data.script)}</div>`
        : '';
      return `${this.hero(page, data)}
${this.statementCard('Problem-aware ad copy', data.statement, script)}
${this.slotsSection(data.slots, 'Behind each slot')}
${this.notes(data)}`;
    }

    landing(page, data) {
      const byId = this.store.quoteById();
      const storyParagraphs = Array.isArray(data.story) ? data.story : (data.story ? [data.story] : []);
      const proofIds = Array.isArray(data.proof) ? data.proof : [];
      const proofCards = proofIds.map((id) => {
        const key = String(id).trim().split(/\s+/).pop();
        const q = byId[key];
        if (!q) return '';
        return `<article class="quote"><blockquote>${Html.esc(q.text)}</blockquote><div class="quote-meta">${Html.esc(q.platform || 'Public post')}</div></article>`;
      }).filter(Boolean).join('');
      const objections = Array.isArray(data.objections) ? data.objections : [];
      const objRows = objections.map((o) => `<div class="emotion">
  <div class="emotion-key"><div class="label">${Html.esc(o.stage || 'Objection')}${this.badge(o.flag)}</div><strong>${this.text.inline(o.objection || '')}</strong></div>
  <div class="emotion-value"><p>${this.text.inline(o.answer || '')}</p>${this.evidence.renderWithFlag(o.quotes, o.flag)}</div>
</div>`).join('');
      const cta = data.cta || {};
      const ctaSteps = Array.isArray(cta.steps) && cta.steps.length
        ? `<ol class="cta-steps">${cta.steps.map((s) => `<li>${this.text.inline(s)}</li>`).join('')}</ol>`
        : '';
      const form = data.form || {};
      const fields = Array.isArray(form.fields) ? form.fields : [];
      const formPreview = fields.map((f) => {
        const t = Html.safeInputType(f.type);
        const name = Html.esc(f.name || 'field');
        const label = Html.esc(f.label || f.name || 'Field');
        const control = t === 'textarea'
          ? `<textarea name="${name}" rows="3" disabled></textarea>`
          : `<input type="${t}" name="${name}" disabled>`;
        return `<label class="mk-field"><span>${label}</span>${control}</label>`;
      }).join('');
      return `${this.hero(page, data)}
<section class="card mk-export-bar">
  <div><div class="label">Publishable standalone page</div><p>The ready-to-publish HTML file uses inline CSS, zero scripts, and zero external requests.</p></div>
  <a class="mk-btn" href="landing.html">Open landing.html →</a>
</section>
<section class="usp"><div class="label">Transformation headline</div><p>${this.text.inline(data.headline || '')}</p>${data.subhead ? `<p class="mk-subhead">${this.text.inline(data.subhead)}</p>` : ''}</section>
${storyParagraphs.length ? `<section class="card"><h2>Story</h2>${storyParagraphs.map((p) => this.text.paragraphs(p)).join('')}</section>` : ''}
<section class="card"><h2>In their own words</h2><p class="muted">Public audience quotes (quote text and platform only).</p>${proofCards || '<p class="muted">No public quotes attached yet.</p>'}</section>
${objRows ? `<section class="card"><h2>Objections answered</h2>${objRows}</section>` : ''}
<section class="card"><h2>${Html.esc(cta.heading || 'How to get started')}</h2>${ctaSteps}${cta.button ? `<p class="muted">Primary button: <strong>${Html.esc(cta.button)}</strong></p>` : ''}</section>
<section class="card"><h2>Lead form</h2><div class="mk-form-preview">${formPreview}${form.button ? `<p><span class="mk-btn-static">${Html.esc(form.button)}</span></p>` : ''}</div>${data.connectNote ? `<div class="owner-note mk-connect"><div class="label">How to connect this form</div>${this.text.paragraphs(data.connectNote)}</div>` : ''}</section>
${this.notes(data)}`;
    }

    social(page, data) {
      const posts = Array.isArray(data.posts) ? data.posts : [];
      const cards = posts.map((p) => `<section class="card">
  <div class="quote-head"><span class="qid">Day ${Html.esc(p.day)}</span><span class="tag">${Html.esc(p.stage || '')}</span>${this.badge(p.flag)}</div>
  <div class="mk-copy">${this.text.paragraphs(p.text || '')}</div>
  ${this.evidence.renderWithFlag(p.quotes, p.flag)}
</section>`).join('');
      return `${this.hero(page, data)}${cards}${this.notes(data)}`;
    }

    emails(page, data) {
      const list = Array.isArray(data.emails) ? data.emails : [];
      const cards = list.map((e) => `<section class="card">
  <div class="quote-head"><span class="qid">Email ${Html.esc(e.n)}</span><span class="tag">${Html.esc(e.stage || '')}</span>${this.badge(e.flag)}</div>
  <p class="mk-subject"><span class="label">Subject</span> ${this.text.inline(e.subject || '')}</p>
  <div class="mk-copy">${this.text.paragraphs(e.body || '')}</div>
  <div class="mk-email-cta"><div class="label">Call to action</div><p>${this.text.inline(e.cta || '')}</p></div>
  ${this.evidence.renderWithFlag(e.quotes, e.flag)}
</section>`).join('');
      return `${this.hero(page, data)}${cards}${this.notes(data)}`;
    }
  }

  class LandingPage {
    static CSS = `
:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f6f7f8;--line:#e1e3e5;--lime:#ccf541;--lime-soft:#f3fccf;--radius:14px;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--font)}
.wrap{max-width:780px;margin:0 auto;padding:0 20px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.hero{background:var(--paper);border-bottom:1px solid var(--line);padding:56px 0 48px}
.kicker,.label{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
h1{font-family:var(--display);font-size:clamp(32px,6vw,48px);line-height:1.1;letter-spacing:-.03em;margin:10px 0 16px}
h2{font-family:var(--display);font-size:clamp(22px,4vw,28px);line-height:1.2;letter-spacing:-.02em;margin:0 0 14px}
h3{font-size:18px;line-height:1.35;margin:0 0 6px}
.subhead{font-size:19px;color:var(--ink-2);margin:0 0 24px;max-width:640px}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:16px;padding:12px 22px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
main{padding:28px 0 40px}
.section{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:24px 24px;margin:18px 0}
.section p{margin:0 0 12px}
.section p:last-child{margin-bottom:0}
.proof-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:12px}
.quote{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:16px;margin:0}
.quote blockquote{margin:0 0 8px;font-size:16px;line-height:1.55}
.quote blockquote::before{content:"\\201C"}
.quote blockquote::after{content:"\\201D"}
.quote cite{display:block;font-style:normal;font-size:13px;font-weight:600;color:var(--muted)}
.objection{padding:14px 0;border-top:1px solid var(--line)}
.objection:first-of-type{border-top:0;padding-top:4px}
.cta-box{background:var(--lime-soft);border-color:#dcef9c}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;list-style:none;margin:16px 0 22px;padding:0;counter-reset:step}
.steps li{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:14px 16px;counter-increment:step}
.steps li::before{content:"Step " counter(step);display:block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
form{display:grid;gap:14px;margin-top:14px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}
.connect-note{margin-top:18px;padding:12px 14px;border-radius:10px;background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f59e0b;font-size:14px;color:var(--ink-2)}
.foot{border-top:1px solid var(--line);background:var(--paper);margin-top:28px}
.foot .wrap{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding-top:16px;padding-bottom:20px;font-size:13px;color:var(--muted)}
.made{display:inline-flex;align-items:baseline;gap:8px}
.foot .credit{color:var(--ink-2);text-decoration-thickness:2px}
.px-wordmark{display:inline-flex;align-items:baseline;color:var(--ink);font-family:var(--display);font-weight:800;font-size:16px;letter-spacing:-.045em;line-height:1}
.px-wordmark .px-i{position:relative;display:inline-block}
.px-wordmark .px-i::after{content:"";position:absolute;left:50%;top:-.06em;width:.27em;height:.27em;transform:translateX(-50%);background:var(--lime);border-radius:.05em;box-shadow:inset 0 0 0 .035em var(--ink)}
@media (max-width:640px){.hero{padding:36px 0 32px}.section{padding:18px 16px}.steps{grid-template-columns:1fr}}
`.trim();

    constructor(store) {
      this.store = store;
    }

    footer() {
      return `<!-- You may remove this footer credit before publishing. -->
<footer class="foot"><div class="wrap">
  <span class="made"><span class="px-wordmark" aria-label="Praxeic">praxe<span class="px-i">ı</span>c</span> Made by Praxeic</span>
  <a class="credit" href="${CREDIT.href}" target="_blank" rel="noopener">${Html.esc(CREDIT.text)}</a>
</div></footer>`;
    }

    paragraphs(items) {
      const list = Array.isArray(items) ? items : (items ? [items] : []);
      return list.filter((p) => String(p || '').trim())
        .map((p) => `<p>${Html.esc(p).replace(/\n/g, '<br>')}</p>`).join('\n');
    }

    proofSection(proofIds) {
      const byId = this.store.quoteById();
      const cards = (Array.isArray(proofIds) ? proofIds : []).map((id) => {
        const key = String(id).trim().split(/\s+/).pop();
        const q = byId[key];
        if (!q) return '';
        return `<figure class="quote"><blockquote>${Html.esc(q.text)}</blockquote><cite>${Html.esc(q.platform || 'Public post')}</cite></figure>`;
      }).filter(Boolean);
      if (!cards.length) return '';
      return `<section class="section" aria-labelledby="proof-heading">
  <h2 id="proof-heading">In their own words</h2>
  <div class="proof-grid">${cards.join('\n')}</div>
</section>`;
    }

    objectionsSection(objections) {
      const list = Array.isArray(objections) ? objections : [];
      if (!list.length) return '';
      const items = list.map((o) => `<div class="objection">
  <h3>${Html.esc(o.objection || '')}</h3>
  <p>${Html.esc(o.answer || '')}</p>
</div>`).join('\n');
      return `<section class="section" aria-labelledby="objections-heading">
  <h2 id="objections-heading">Common questions</h2>
  ${items}
</section>`;
    }

    formSection(data) {
      const cta = data.cta || {};
      const form = data.form || {};
      const steps = (Array.isArray(cta.steps) ? cta.steps : [])
        .map((s) => `<li>${Html.esc(s)}</li>`).join('');
      const fields = Array.isArray(form.fields) && form.fields.length ? form.fields : [
        { name: 'name', label: 'Your name', type: 'text' },
        { name: 'email', label: 'Email address', type: 'email' },
        { name: 'message', label: 'How can we help?', type: 'textarea' }
      ];
      const inputs = fields.map((f, idx) => {
        const id = `field-${idx + 1}`;
        const name = Html.esc(f.name || id);
        const label = Html.esc(f.label || f.name || 'Field');
        const type = Html.safeInputType(f.type);
        const ctrl = type === 'textarea'
          ? `<textarea id="${id}" name="${name}" rows="4"></textarea>`
          : `<input id="${id}" name="${name}" type="${type}">`;
        return `<label class="field" for="${id}"><span>${label}</span>${ctrl}</label>`;
      }).join('\n');
      const note = data.connectNote || 'Connect this form before publishing: set the form action attribute to a form handler or your email tool, then remove this note.';
      const btnText = form.button || cta.button || 'Get in touch';
      return `<section class="section cta-box" id="get-started" aria-labelledby="cta-heading">
  <h2 id="cta-heading">${Html.esc(cta.heading || 'How to get started')}</h2>
  ${steps ? `<ol class="steps">${steps}</ol>` : ''}
  <!-- HOW TO CONNECT THIS FORM: ${Html.safeComment(note)} -->
  <form method="post">
    ${inputs}
    <div><button class="btn" type="submit">${Html.esc(btnText)}</button></div>
  </form>
  <aside class="connect-note"><strong>Owner note (remove before publishing):</strong> ${Html.esc(note)}</aside>
</section>`;
    }

    render() {
      const data = this.store.getMarketing('landing');
      const m = this.store.marketingData || {};
      const o = this.store.overviewData || {};
      const business = m.business || o.business || '';
      if (!data) {
        return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sales landing page</title>
  <link rel="icon" href="data:,">
  <style>${LandingPage.CSS}</style>
</head>
<body>
  <main class="wrap"><section class="section"><h1>Sales landing page</h1><p>Not built yet. Run /marketing to write this page.</p></section></main>
  ${this.footer()}
</body>
</html>`;
      }
      const ctaBtn = (data.cta && data.cta.button) || (data.form && data.form.button) || 'Get in touch';
      const title = [data.headline, business].filter(Boolean).join(' · ') || 'Sales landing page';
      return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${Html.esc(title)}</title>
  <link rel="icon" href="data:,">
  <style>${LandingPage.CSS}</style>
</head>
<body>
  <header class="hero"><div class="wrap">
    ${business ? `<div class="kicker">${Html.esc(business)}</div>` : ''}
    <h1>${Html.esc(data.headline || '')}</h1>
    ${data.subhead ? `<p class="subhead">${Html.esc(data.subhead)}</p>` : ''}
    <a class="btn" href="#get-started">${Html.esc(ctaBtn)}</a>
  </div></header>
  <main class="wrap">
    ${data.story ? `<section class="section" aria-label="Story">${this.paragraphs(data.story)}</section>` : ''}
    ${this.proofSection(data.proof)}
    ${this.objectionsSection(data.objections)}
    ${this.formSection(data)}
  </main>
  ${this.footer()}
</body>
</html>`;
    }
  }

  class PageRenderer {
    constructor(store) {
      this.store = store;
      this.text = new TextRenderer(store);
      this.cards = new QuoteCard(this.text);
      this.emotion = new EmotionRenderer(store, this.text);
      this.marketing = new MarketingRenderer(store, this.text);
    }

    render(id) {
      if (id === 'overview') return this.overview();
      if (id === 'quotes') return this.quotes();
      if (String(id).startsWith('mk-')) return this.marketing.render(id);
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
      const mkRows = MARKETING.map((m) => `<tr><td><a href="${m.file}">${Html.esc(m.title)}</a></td><td>${Html.esc(m.question)}</td></tr>`).join('');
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
<section class="card"><h2>Marketing kit</h2><p class="muted">Ten marketing pages built from this map. Run <code>/marketing</code> to build or refresh them.</p><table class="toc"><thead><tr><th>Page</th><th>What it covers</th></tr></thead><tbody>${mkRows}</tbody></table></section>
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
  root.EmpathySiteKit = { PAGES, MARKETING, STAGES, CREDIT, MapStore, EmpathySite, LandingPage, MarketingRenderer, Html };
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => new EmpathySite(store, root.document).mount());
  }
})(typeof window !== 'undefined' ? window : globalThis);
