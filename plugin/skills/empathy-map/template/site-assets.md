# Site template: shared assets

This file holds the website's shared script and stylesheet, packed as text. The unpacker writes them into the user's `site/assets/` folder. They make no network requests and load no fonts or images.

Each `File:` line names a path relative to the folder the unpacker writes into, and the fenced block under it is that file's exact content. Write every block out verbatim with the unpacker described in `../SKILL.md` (section "Unpack the template and tools"); never edit, reformat, summarize or retype the content. If you have neither Node nor Python, create each file with your file-write tool using the block content exactly, ending with one newline. This file is generated from the plugin repository's template sources; do not edit it by hand.

File: assets/site.css

````
/* Empathy Map local website. Bright, light, offline. Praxeic ink + lime used sparingly for links and buttons. */
:root {
  --ink: #0c1015;
  --ink-2: #334155;
  --muted: #64748b;
  --paper: #ffffff;
  --bg: #f6f7f8;
  --line: #e1e3e5;
  --lime: #ccf541;
  --lime-soft: #f3fccf;
  --radius: 12px;
  --font: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --display: "Archivo", "Helvetica Neue", Arial, system-ui, sans-serif;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 16px/1.6 var(--font); overflow-x: clip; }
.wrap { max-width: 1020px; margin: 0 auto; padding: 0 20px; }
a { color: var(--ink); text-decoration: underline; text-decoration-color: var(--lime); text-decoration-thickness: 3px; text-underline-offset: 3px; }
a:hover { background: var(--lime-soft); }
a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, button:focus-visible { outline: 3px solid var(--lime); outline-offset: 2px; }
code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: .92em; background: var(--bg); padding: 1px 6px; border-radius: 6px; border: 1px solid var(--line); }

/* Header */
.top { background: var(--paper); border-bottom: 1px solid var(--line); }
.top .wrap { padding-top: 18px; padding-bottom: 14px; }
.brand { display: flex; flex-direction: column; text-decoration: none; }
.brand:hover { background: none; }
.brand-kicker { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.brand-name { font-family: var(--display); font-size: 24px; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; overflow-wrap: anywhere; }
.brand-sub { margin-top: 4px; color: var(--muted); font-size: 14px; overflow-wrap: anywhere; }

/* Navigation: left sidebar (Overview + 4 collapsible area groups, same links on every page) */
.site-nav { position: fixed; top: 0; left: 0; bottom: 0; z-index: 30; width: 260px; height: 100vh; overflow-y: auto; overscroll-behavior: contain; background: var(--paper); border-right: 1px solid var(--line); padding: 16px 12px 28px; }
.site-content { margin-left: 260px; min-width: 0; }
.sidebar-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 10px 10px; }
.sidebar-title { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.nav-close, .menu-toggle { font: inherit; font-size: 14px; font-weight: 700; color: var(--ink); background: var(--paper); border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px; cursor: pointer; }
.nav-close:hover, .menu-toggle:hover { background: var(--lime-soft); }
.nav-close { display: none; }
.site-nav a { display: block; padding: 6px 10px; border-radius: 8px; font-size: 14px; line-height: 1.35; text-decoration: none; color: var(--ink-2); overflow-wrap: anywhere; }
.site-nav a:hover { background: var(--bg); }
.site-nav a.active, .site-nav a[aria-current="page"] { background: var(--ink); color: #fff; }
.nav-group { border-top: 1px solid var(--line); margin-top: 8px; padding-top: 4px; }
.nav-group > summary { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border-radius: 8px; cursor: pointer; list-style: none; font-size: 11px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
.nav-group > summary::-webkit-details-marker { display: none; }
.nav-group > summary::after { content: "+"; font-size: 15px; font-weight: 700; letter-spacing: 0; }
.nav-group[open] > summary::after { content: "\2212"; }
.nav-group > summary:hover { background: var(--bg); color: var(--ink); }
.nav-links { list-style: none; margin: 2px 0 6px; padding: 0; }
.nav-sub { list-style: none; margin: 0 0 4px 12px; padding: 0 0 0 8px; border-left: 2px solid var(--line); }
.nav-sub a { display: block; padding: 3px 8px; font-size: 12px; line-height: 1.35; color: var(--muted); }
.nav-sub a:hover { color: var(--ink); }
.ppd-list { margin: 12px 0 0; padding-left: 22px; }
.post-card .post-text { margin-top: 10px; }
.post-card .post-text p { margin: 0 0 10px; white-space: pre-wrap; }
.post-outline { margin-top: 10px; font-size: 14px; }
.post-outline summary { cursor: pointer; font-weight: 700; }
.post-outline li { margin: 4px 0; }
.ppd-list li { margin: 0 0 10px; scroll-margin-top: 16px; }
.ppd-list h3 { font-size: 15px; }
.ppd-list p { margin: 2px 0 0; color: var(--ink-2); font-size: 14px; }
.menu-bar, .nav-overlay { display: none; }

/* Main & hero */
main { padding-top: 24px; padding-bottom: 36px; }
.hero { padding: 12px 0 8px; }
.hero h1 { font-family: var(--display); font-size: clamp(28px, 5vw, 40px); line-height: 1.12; letter-spacing: -.03em; margin: 4px 0 8px; overflow-wrap: anywhere; }
.kicker, .label { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.page-question { font-size: 15px; color: var(--muted); margin: 0 0 8px; max-width: 760px; overflow-wrap: anywhere; }
.lead { font-size: 18px; color: var(--ink-2); margin: 0 0 12px; max-width: 760px; overflow-wrap: anywhere; }
.stats { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }
.stats span { background: var(--paper); border: 1px solid var(--line); border-radius: 999px; padding: 4px 12px; font-size: 14px; color: var(--ink-2); overflow-wrap: anywhere; }
.stats b { color: var(--ink); }
.muted { color: var(--muted); font-size: 14px; font-weight: 400; }

/* Main statement (leads every content page) */
.main-statement { background: var(--lime-soft); border: 1px solid #dcef9c; border-radius: var(--radius); padding: 20px 22px; margin: 14px 0 20px; overflow-wrap: anywhere; }
.statement-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
.statement-text { font-family: var(--display); font-size: clamp(21px, 3vw, 26px); font-weight: 700; line-height: 1.32; letter-spacing: -.015em; margin: 0; color: var(--ink); }

/* Cards & section heads */
.card { background: var(--paper); border: 1px solid var(--line); border-radius: var(--radius); padding: 18px 20px; margin: 16px 0; overflow-wrap: anywhere; }
.card h2, .evidence-section h2, .block-cards h2 { font-family: var(--display); font-size: 20px; letter-spacing: -.01em; margin: 0; line-height: 1.3; }
.card h3, .item-card h3 { font-size: 17px; margin: 0; line-height: 1.35; }
.card p { margin: 0 0 10px; }
.card p:last-child { margin-bottom: 0; }
.section-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.honesty { border-left: 4px solid #f59e0b; }

/* Badges & tags */
.badge { display: inline-block; background: #fef3c7; color: #92400e; border-radius: 6px; padding: 2px 8px; font-size: 12px; font-weight: 700; text-transform: none; letter-spacing: 0; line-height: 1.4; }
.badge-from-your-answers { background: #e0f2fe; color: #075985; }
.badge-unproven { background: #ffedd5; color: #9a3412; }
.badge-estimate { background: #fef3c7; color: #92400e; }
.badge-inference { background: #fef3c7; color: #92400e; }
.badge-exploratory { background: #ede9fe; color: #5b21b6; }
.tag { display: inline-block; font-size: 12px; font-weight: 700; color: var(--ink-2); background: var(--bg); border: 1px solid var(--line); border-radius: 999px; padding: 1px 9px; line-height: 1.5; }

/* Evidence quotes */
.evidence-section { margin: 20px 0; }
.quote { background: var(--paper); border: 1px solid var(--line); border-radius: 10px; padding: 14px 16px; margin: 12px 0; overflow-wrap: anywhere; }
.quote:target { border-color: var(--ink); box-shadow: 0 0 0 3px var(--lime); }
.quote-head { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 6px; }
.qid { font-weight: 800; font-size: 12.5px; background: var(--ink); color: #fff; border-radius: 6px; padding: 1px 7px; font-variant-numeric: tabular-nums; }
.quote-origin { font-size: 13px; color: var(--muted); text-decoration-thickness: 2px; }
blockquote { margin: 0 0 8px; font-size: 16.5px; line-height: 1.55; }
blockquote::before { content: "\201C"; }
blockquote::after { content: "\201D"; }
.quote-meta { font-size: 13px; color: var(--muted); }
.source { display: inline-block; margin-top: 6px; font-size: 14px; font-weight: 600; }
.source.missing, .missing { color: #b45309; }

/* Inline & pill quote references */
.ref-list { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
a.ref { display: inline-block; font-weight: 600; white-space: nowrap; font-size: 13px; background: var(--bg); border: 1px solid var(--line); border-radius: 6px; padding: 1px 7px; text-decoration: none; color: var(--ink-2); }
a.ref:hover { background: var(--lime-soft); border-color: var(--ink); color: var(--ink); }
span.ref.missing { font-size: 13px; }

/* Block: fields */
.fields-list { display: flex; flex-direction: column; }
.field-row { display: grid; grid-template-columns: minmax(170px, 230px) minmax(0, 1fr); gap: 8px 18px; padding: 12px 0; border-top: 1px solid var(--line); }
.field-row:first-child { border-top: 0; padding-top: 2px; }
.field-label { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 6px; }
.field-value { min-width: 0; }
.field-value p { margin: 0 0 8px; }
.field-value p:last-child { margin-bottom: 0; }

/* Block: list */
.item-list { list-style: none; margin: 0; padding: 0; }
.list-item { padding: 12px 0; border-top: 1px solid var(--line); }
.list-item:first-child { border-top: 0; padding-top: 2px; }
.list-item-head { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 6px; }
.list-item-body p { margin: 0 0 8px; }
.list-item-body p:last-child { margin-bottom: 0; }

/* Block: cards */
.block-cards { margin: 20px 0; }
.cards-grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.item-card { background: var(--paper); border: 1px solid var(--line); border-radius: var(--radius); padding: 16px 18px; overflow-wrap: anywhere; }
.item-card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
.item-card-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.item-card-body p { margin: 0 0 10px; }
.item-card-body p:last-child { margin-bottom: 0; }
.item-card-meta { margin-top: 10px; padding: 8px 12px; border-radius: 8px; background: var(--lime-soft); border: 1px solid #dcef9c; font-size: 14.5px; font-weight: 600; }
.item-card-links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
.ext-link { font-size: 14px; font-weight: 600; word-break: break-word; }

/* Block: steps */
.step-list { list-style: none; margin: 0; padding: 0; }
.step-item { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 12px; padding: 12px 0; border-top: 1px solid var(--line); }
.step-item:first-child { border-top: 0; padding-top: 2px; }
.step-num { width: 28px; height: 28px; border-radius: 999px; background: var(--ink); color: var(--lime); font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; font-variant-numeric: tabular-nums; margin-top: 2px; }
.step-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 4px; }
.step-body p { margin: 0 0 8px; }
.step-body p:last-child { margin-bottom: 0; }
.step-link { margin-top: 4px; }

/* Block: table */
.table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
table.data-table { width: 100%; border-collapse: collapse; font-size: 15px; }
.data-table th { text-align: left; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); padding: 8px 10px 8px 0; border-bottom: 1px solid var(--line); white-space: nowrap; }
.data-table td { padding: 9px 10px 9px 0; border-bottom: 1px solid var(--line); vertical-align: top; }
.data-table tr:last-child td { border-bottom: 0; }

/* Worth exploring & Notes */
.explore-section { background: #faf9ff; border-color: #ddd6fe; border-left: 4px solid #7c3aed; }
.explore-list { margin: 0; padding-left: 20px; }
.explore-list li { margin: 0 0 10px; }
.explore-list li:last-child { margin-bottom: 0; }
.explore-list p { margin: 0 0 4px; }
.notes-list { margin: 0; padding-left: 20px; }
.notes-list li { margin: 0 0 8px; }
.notes-list li:last-child { margin-bottom: 0; }

/* Overview page */
.area-summary { font-size: 16px; color: var(--ink-2); margin: 0 0 14px; }
.overview-list { list-style: none; margin: 0; padding: 0; }
.overview-row { display: grid; grid-template-columns: minmax(170px, 230px) minmax(0, 1fr); gap: 6px 16px; padding: 10px 0; border-top: 1px solid var(--line); align-items: baseline; }
.overview-row:first-child { border-top: 0; padding-top: 2px; }
.overview-page-link { font-weight: 700; font-size: 15px; }
.overview-page-summary { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px; font-size: 15px; color: var(--ink-2); min-width: 0; }
.overview-stmt { color: var(--ink); }

/* Export bar (mc-landing -> landing.html) */
.export-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
.export-bar p { margin: 4px 0 0; color: var(--ink-2); font-size: 14px; }
.action-btn { display: inline-block; background: var(--lime); color: var(--ink); text-decoration: none; font-weight: 700; padding: 9px 16px; border-radius: 999px; border: 1px solid var(--ink); font-size: 14px; white-space: nowrap; }
.action-btn:hover { background: #bfe92f; }

/* Pager & Footer */
.pager { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin: 28px 0 8px; }
.pager a { background: var(--lime); color: var(--ink); text-decoration: none; font-weight: 700; padding: 9px 16px; border-radius: 999px; font-size: 15px; }
.pager a:hover { background: #bfe92f; }

.foot { border-top: 1px solid var(--line); background: var(--paper); }
.foot .wrap { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; padding-top: 16px; padding-bottom: 20px; font-size: 13px; color: var(--muted); }
.made { display: inline-flex; align-items: baseline; gap: 8px; }
.foot .credit { color: var(--ink-2); text-decoration-thickness: 2px; }

/* Praxeic wordmark, same construction as praxeic.com: "praxeıc" with a lime square for the i-dot. */
.px-wordmark { display: inline-flex; align-items: baseline; color: var(--ink); font-family: var(--display); font-weight: 800; font-size: 16px; letter-spacing: -.045em; line-height: 1; }
.px-wordmark .px-i { position: relative; display: inline-block; }
.px-wordmark .px-i::after { content: ""; position: absolute; left: 50%; top: -.06em; width: .27em; height: .27em; transform: translateX(-50%); background: var(--lime); border-radius: .05em; box-shadow: inset 0 0 0 .035em var(--ink); }

@media (max-width: 800px) {
  .site-content { margin-left: 0; }
  .menu-bar { display: flex; align-items: center; gap: 12px; position: sticky; top: 0; z-index: 20; background: var(--paper); border-bottom: 1px solid var(--line); padding: 8px 16px; }
  .menu-title { font-weight: 700; font-size: 15px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .site-nav { z-index: 40; width: min(300px, 86vw); transform: translateX(-100%); visibility: hidden; transition: transform .2s ease, visibility .2s; box-shadow: 0 0 0 1px var(--line); }
  body.nav-open .site-nav { transform: none; visibility: visible; }
  .nav-close { display: inline-block; }
  body.nav-open { overflow: hidden; }
  body.nav-open .nav-overlay { display: block; position: fixed; inset: 0; z-index: 35; background: var(--ink); opacity: .45; }
}

@media (prefers-reduced-motion: reduce) {
  .site-nav { transition: none; }
}

@media (max-width: 640px) {
  .wrap { padding: 0 14px; }
  .card, .main-statement, .item-card { padding: 16px; }
  .field-row, .overview-row { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .data-table th, .data-table td { font-size: 14px; }
}

@media print {
  .site-nav, .menu-bar, .nav-overlay, .pager { display: none; }
  .site-content { margin-left: 0; }
  body { background: #fff; }
  .card, .item-card, .quote, .main-statement { break-inside: avoid; }
}
.voice { display: inline-block; border-radius: 6px; padding: 1px 7px; font-size: 11px; font-weight: 700; background: #ecfdf5; color: #065f46; }
.voice-competitor { background: #f1f5f9; color: #334155; }
.confirm-before-publishing { background: #fffbeb; border-bottom: 2px dashed #f59e0b; padding: 0 3px; border-radius: 3px; }
````

File: assets/site.js

````
/* Empathy Map local website. Works from file:// with no server, no network and no dependencies.
   Load order on every page: assets/site.js, data/map.js, data/marketing.js, then data/<id>.js in table order. */
(function (root) {
  'use strict';

  const STAGES = [
    'Totally Unaware',
    'Problem Aware',
    'Solution Aware',
    'Niche Aware',
    'Offer Aware'
  ];

  // Who is speaking in a quote. Buyer's Journey and Offer evidence: buyer or prospect only. Competitive Analysis may also use competitor.
  const VOICES = ['buyer', 'prospect', 'competitor'];

  const AREAS = [
    { id: 'bj', title: "Buyer's Journey" },
    { id: 'ca', title: 'Competitive Analysis' },
    { id: 'offer', title: 'Offer' },
    { id: 'copy', title: 'Marketing Copy' }
  ];

  // Social post formats for the week of posts. Each post lists its parts in exactly this order.
  const POST_FORMATS = [
    { id: 'seven-question', title: '7-Question post', parts: ['hook', 'credibility', 'problem', 'fix', 'benefits', 'perfect-for', 'spacer', 'switch', 'close'],
      outline: ['What is the audience trying to accomplish?', 'What is the prevailing knowledge that is wrong?', 'Why is the prevailing knowledge wrong?', 'How will people object? (their objection, then Yea but...)', 'What is the proper solution?', 'What are the benefits and desires?', "What's the call to action?"] },
    { id: 'backwards', title: 'I had it backwards', parts: ['hook', 'authority', 'struggle', 'turning-point', 'reveal', 'prevailing', 'instead', 'cta'] },
    { id: 'problem-solution-story', title: 'Problem / Solution / Story', parts: ['lesson', 'rollback', 'moment', 'realization', 'from-then'] },
    { id: 'tactical', title: "Here's exactly how I do it", parts: ['hook', 'why-fail', 'wants', 'process', 'signoff'] },
    { id: 'question-hook', title: 'If you had to...', parts: ['hook', 'questions', 'principle', 'ask'] },
    { id: 'life-update', title: 'Life-update proof', parts: ['headline', 'story', 'close'] }
  ];

  // Sales page outline: the Perfect Product Descriptions framework (Byrdziak Media), top to bottom.
  // landing.html renders one section per entry, marked data-ppd="<id>", in exactly this order.
  const LANDING_SECTIONS = [
    { id: 'headline', title: 'Headline', prompt: 'Now you can [desire] even if [obstacle], so that you can [result] without [pain]. Never the product name.' },
    { id: 'results', title: "Others' results", prompt: 'Open with results others got: [result] using [your method] within [timeframe], even if... Real results only.' },
    { id: 'pain', title: 'Their painful situation', prompt: 'Start in the middle of the story: the exact situation and the feeling that sends them searching.' },
    { id: 'desire', title: 'Their desired solution', prompt: 'What they want on the surface, how it fits who they are, and how it would feel to get it.' },
    { id: 'proof', title: 'Proof callout', prompt: 'Their own words, plus a [TESTIMONIAL] from a real customer once you have one.' },
    { id: 'cost', title: 'Cost of inaction', prompt: "You shouldn't have to choose between [this] and [that]. What staying stuck costs them, and for how long." },
    { id: 'empathy', title: 'Empathy and authority', prompt: 'At [business], we believe [belief]. Show what earns you the right to help: convey it, do not claim it.' },
    { id: 'gap', title: 'Prevailing knowledge, market gap, agitation', prompt: 'Ask anybody how to [solve it] and they will tell you [usual advice]. Why that fails, and why it is not their fault.' },
    { id: 'usp', title: 'Unique selling proposition', prompt: "There's a better way: unlike [others], this works because [mechanism]. Then: Imagine dramatically reducing... Imagine never having to... again." },
    { id: 'clarity', title: 'Clarity announcement', prompt: 'Your offer is [what it is] for [who] that want [desire without pain]. Perfect for [A], [B] and [C].' },
    { id: 'benefits', title: 'Benefits', prompt: "You'll be able to: Find [x] (so you can stop [y]). Create [x] (without [y]). Build [x] (so you can [y])." },
    { id: 'offer-1', title: 'Value stack and call to action', prompt: '[IMAGE], what is included at the competitor price against your price, then YES! I want my [offer]!' },
    { id: 'features', title: 'Features', prompt: "Name, description, and At the end you'll have [result]. Add a [DEMONSTRATION VIDEO] or [IMAGE]." },
    { id: 'plan', title: 'The 3-step plan', prompt: 'What doing business with you looks like: Step 1, Step 2, Step 3.' },
    { id: 'offer-2', title: 'Value stack and call to action (repeat)', prompt: 'Recap the offer again without the fluff, then the same call to action.' },
    { id: 'guarantee', title: 'Guarantee', prompt: 'The risk reversal you will actually honour. Only what you stand behind.' },
    { id: 'testimonial', title: 'Testimonial callout', prompt: 'A [TESTIMONIAL] that pre-handles a hesitation.' },
    { id: 'urgency', title: 'Urgency and scarcity', prompt: 'Why now? Only if it is real: first-round access, limited places or pricing, season, single run. Never a fake deadline or countdown.' },
    { id: 'faq', title: 'FAQ', prompt: 'The logical close: time needed, how fast, will it work for me, support, what if it is not what I expect.' },
    { id: 'letter', title: 'Closing letter', prompt: 'From the desk of [name], [city]: remind them who they are, why now, and the cost of waiting. Signed [name], [title].' },
    { id: 'testimonials', title: 'Testimonials section', prompt: '[TESTIMONIAL SECTION]: the full set of real customer words.' },
    { id: 'offer-final', title: 'Final value stack and call to action', prompt: 'The last recap of the offer, the call to action and the form.' }
  ];

  const PAGES = [
    { id: 'overview', area: '', file: 'index.html', dataFile: 'data/map.js', title: 'Overview', question: '' },
    { id: 'bj-01', area: 'bj', file: 'bj-01-audience.html', dataFile: 'data/bj-01.js', title: 'Audience profile', question: 'Who are they: demographic, geographic, psychographic and financial?' },
    { id: 'bj-02', area: 'bj', file: 'bj-02-surface-desire.html', dataFile: 'data/bj-02.js', title: 'Surface desire', question: 'What do they say they want?' },
    { id: 'bj-03', area: 'bj', file: 'bj-03-who-they-become.html', dataFile: 'data/bj-03.js', title: 'Who they want to become', question: 'Who do they want to become, and how would that feel?' },
    { id: 'bj-04', area: 'bj', file: 'bj-04-transformation.html', dataFile: 'data/bj-04.js', title: 'The transformation', question: 'What transformation do they want, in their words?' },
    { id: 'bj-05', area: 'bj', file: 'bj-05-obstacle.html', dataFile: 'data/bj-05.js', title: 'The obstacle', question: 'What is preventing it?' },
    { id: 'bj-06', area: 'bj', file: 'bj-06-stuck.html', dataFile: 'data/bj-06.js', title: 'How it feels, how long', question: 'How does the obstacle feel, and how long have they been stuck?' },
    { id: 'bj-07', area: 'bj', file: 'bj-07-urgency.html', dataFile: 'data/bj-07.js', title: 'Why now', question: 'Why is it urgent right now, in their words?' },
    { id: 'bj-08', area: 'bj', file: 'bj-08-cost-of-inaction.html', dataFile: 'data/bj-08.js', title: 'Cost of inaction', question: 'Where will they be in 6 months and in 6 years if nothing changes?' },
    { id: 'bj-09', area: 'bj', file: 'bj-09-spend.html', dataFile: 'data/bj-09.js', title: 'What they spend on now', question: 'What do they spend money on now to get past the obstacle?' },
    { id: 'bj-10', area: 'bj', file: 'bj-10-loves.html', dataFile: 'data/bj-10.js', title: 'What they love', question: 'What do they love about those purchases?' },
    { id: 'bj-11', area: 'bj', file: 'bj-11-hates.html', dataFile: 'data/bj-11.js', title: 'What they hate', question: 'What do they hate about those purchases?' },
    { id: 'bj-12', area: 'bj', file: 'bj-12-market-gap.html', dataFile: 'data/bj-12.js', title: 'Market gap', question: 'How do competing solutions fail to deliver the transformation?' },
    { id: 'bj-13', area: 'bj', file: 'bj-13-actually-want.html', dataFile: 'data/bj-13.js', title: 'What they actually want', question: 'What do they actually want?' },
    { id: 'bj-14', area: 'bj', file: 'bj-14-usp.html', dataFile: 'data/bj-14.js', title: 'Our USP', question: 'How do we deliver the transformation when nobody else can?' },
    { id: 'ca-01', area: 'ca', file: 'ca-01-competitors.html', dataFile: 'data/ca-01.js', title: 'Competitors', question: "Who are the competitors, and how do they answer the Buyer's Journey questions?" },
    { id: 'ca-02', area: 'ca', file: 'ca-02-social.html', dataFile: 'data/ca-02.js', title: 'Social by stage', question: "What do they post for each buyer's-journey stage?" },
    { id: 'ca-03', area: 'ca', file: 'ca-03-hooks.html', dataFile: 'data/ca-03.js', title: 'Hooks and angles', question: 'What hooks and angles do they use?' },
    { id: 'ca-04', area: 'ca', file: 'ca-04-ad-words.html', dataFile: 'data/ca-04.js', title: 'Ad words by stage', question: 'What words do their paid ads use at each awareness stage?' },
    { id: 'ca-05', area: 'ca', file: 'ca-05-offers.html', dataFile: 'data/ca-05.js', title: 'Their offers', question: 'What offers do they make?' },
    { id: 'ca-06', area: 'ca', file: 'ca-06-funnels.html', dataFile: 'data/ca-06.js', title: 'Funnels mapped', question: 'How do their funnels work, step by step?' },
    { id: 'ca-07', area: 'ca', file: 'ca-07-media.html', dataFile: 'data/ca-07.js', title: 'Scroll-stopping media', question: 'What media stops the scroll?' },
    { id: 'ca-08', area: 'ca', file: 'ca-08-channels.html', dataFile: 'data/ca-08.js', title: 'Distribution channels', question: 'Where do they distribute?' },
    { id: 'of-01', area: 'offer', file: 'offer-01-statement.html', dataFile: 'data/of-01.js', title: 'Core offer', question: 'What do we offer, by what mechanism, and how does it work?' },
    { id: 'of-02', area: 'offer', file: 'offer-02-building-blocks.html', dataFile: 'data/of-02.js', title: 'Headlines and benefits', question: 'What headlines, benefits and calls to action sell it?' },
    { id: 'of-03', area: 'offer', file: 'offer-03-offer-drop.html', dataFile: 'data/of-03.js', title: 'Offer drop', question: 'What three messages introduce the offer?' },
    { id: 'mc-mission', area: 'copy', file: 'copy-mission.html', dataFile: 'data/mc-mission.js', title: 'Mission statement', question: "Why does this business exist, in the customer's words?" },
    { id: 'mc-pitch', area: 'copy', file: 'copy-pitch.html', dataFile: 'data/mc-pitch.js', title: 'Elevator pitch', question: 'How do you explain what you do in one sentence?' },
    { id: 'mc-story', area: 'copy', file: 'copy-story.html', dataFile: 'data/mc-story.js', title: 'Marketing story', question: 'What story earns trust?' },
    { id: 'mc-cta', area: 'copy', file: 'copy-cta.html', dataFile: 'data/mc-cta.js', title: 'Call to action', question: 'What are the three simple steps to get started?' },
    { id: 'mc-journey', area: 'copy', file: 'copy-journey.html', dataFile: 'data/mc-journey.js', title: "Buyer's journey messaging", question: 'What do they think and need at each of the five stages?' },
    { id: 'mc-story-ads', area: 'copy', file: 'copy-story-ads.html', dataFile: 'data/mc-story-ads.js', title: 'Story ads funnel', question: 'Which story ads move them from cold to hot?' },
    { id: 'mc-landing', area: 'copy', file: 'copy-landing.html', dataFile: 'data/mc-landing.js', title: 'Sales landing page', question: 'How does the page turn a visitor into a lead?' },
    { id: 'mc-posts', area: 'copy', file: 'copy-posts.html', dataFile: 'data/mc-posts.js', title: 'A week of posts', question: 'What seven posts, one per format, speak to them?' },
    { id: 'mc-emails', area: 'copy', file: 'copy-emails.html', dataFile: 'data/mc-emails.js', title: 'Welcome emails', question: 'How do we move a new contact from Problem Aware to Offer Aware?' }
  ];

  const CREDIT = {
    href: 'https://free-ai-employee.praxeic.com/?utm_source=empathy_map_site',
    text: 'Want an AI employee to act on this map? Praxeic sets one up free.'
  };

  class Html {
    static CONFIRM_LABEL = 'Confirm before publishing';
    static CONFIRM_CLASS = 'confirm-before-publishing';
    static CONFIRM_MARKER = /\[Confirm before publishing:([^\]]+)\]/g;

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

    static slug(value) {
      return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    static plural(n, word) {
      return `${n} ${word}${n === 1 ? '' : 's'}`;
    }

    static hostOf(url) {
      const m = /^https?:\/\/([^/?#]+)/i.exec(url || '');
      return m ? m[1].replace(/^www\./, '') : '';
    }

    /** Turns escaped "[Confirm before publishing: ...]" markers into a visible highlighted span. */
    static confirmMarkers(escaped) {
      return String(escaped == null ? '' : escaped).replace(Html.CONFIRM_MARKER, (all, body) =>
        `<span class="${Html.CONFIRM_CLASS}"><strong>${Html.CONFIRM_LABEL}:</strong> ${body.trim()}</span>`);
    }

    /** Escapes plain text, then renders confirm markers. */
    static text(value) {
      return Html.confirmMarkers(Html.esc(value));
    }

    static voiceLabel(voice) {
      const v = String(voice || '').trim().toLowerCase();
      if (!VOICES.includes(v)) return '';
      return `<span class="voice voice-${v}">${v.charAt(0).toUpperCase()}${v.slice(1)} voice</span>`;
    }

    static badge(flag) {
      const value = String(flag || '').trim();
      if (!value) return '';
      const cls = Html.slug(value);
      return `<span class="badge badge-${Html.esc(cls)}">${Html.esc(value)}</span>`;
    }
  }

  class MapStore {
    constructor() {
      this.overviewData = {};
      this.marketingData = {};
      this.pages = {};
    }

    overview(data) {
      this.overviewData = data && typeof data === 'object' ? data : {};
    }

    marketing(data) {
      this.marketingData = data && typeof data === 'object' ? data : {};
    }

    page(data) {
      if (data && data.id) this.pages[String(data.id)] = data;
    }

    getPage(id) {
      return this.pages[String(id)] || null;
    }

    pageMeta(id) {
      return PAGES.find((p) => p.id === String(id)) || null;
    }

    areaMeta(areaId) {
      return AREAS.find((a) => a.id === String(areaId)) || null;
    }

    commandFor(areaId) {
      return (areaId === 'bj' || areaId === 'ca') ? '/empathy-map' : '/marketing';
    }

    ownQuotes(pageId) {
      const data = this.getPage(pageId);
      if (!data || !Array.isArray(data.quotes)) return [];
      return data.quotes
        .filter((q) => q && typeof q === 'object')
        .map((q) => Object.assign({ pageId: String(pageId) }, q));
    }

    allQuotes() {
      let out = [];
      for (const p of PAGES) {
        if (p.area) out = out.concat(this.ownQuotes(p.id));
      }
      return out;
    }

    parseRef(ref, defaultPageId) {
      const raw = String(ref || '').trim();
      if (!raw) return null;
      const parts = raw.split(/\s+/);
      if (parts.length >= 2) {
        return { pageId: parts[0], qid: parts[1] };
      }
      if (defaultPageId) {
        return { pageId: String(defaultPageId), qid: parts[0] };
      }
      return null;
    }

    resolveQuote(ref, defaultPageId) {
      const parsed = this.parseRef(ref, defaultPageId);
      if (!parsed) return null;
      const pageData = this.getPage(parsed.pageId);
      if (!pageData || !Array.isArray(pageData.quotes)) return null;
      const quote = pageData.quotes.find((q) => q && String(q.id) === parsed.qid);
      if (!quote) return null;
      const meta = this.pageMeta(parsed.pageId);
      return {
        pageId: parsed.pageId,
        pageFile: meta ? meta.file : '',
        pageTitle: meta ? meta.title : parsed.pageId,
        quote: Object.assign({ pageId: parsed.pageId }, quote)
      };
    }

    answerMap() {
      const map = {};
      const list = Array.isArray(this.marketingData.answers) ? this.marketingData.answers : [];
      for (const item of list) {
        if (item && item.key != null) map[String(item.key)] = item;
      }
      return map;
    }

    areaSummary(areaId) {
      const oAreas = (this.overviewData && this.overviewData.areas) || {};
      const mAreas = (this.marketingData && this.marketingData.areas) || {};
      return oAreas[areaId] || mAreas[areaId] || '';
    }

    speakers(quotes) {
      return new Set((quotes || []).map((q) => (q.author || q.url || q.id || '').toLowerCase())).size;
    }
  }

  class TextRenderer {
    constructor(store) {
      this.store = store;
      this.pageById = {};
      for (const p of PAGES) {
        if (p.area) this.pageById[p.id] = p;
      }
    }

    /** Escapes plain text and turns cross-page (bj-05 Q01) references into links. */
    inline(text) {
      return Html.text(text).replace(/\b((?:bj|ca|of|mc)-[a-z0-9-]+)\s+(Q\d{1,3})\b/g, (all, pageId, qid) => {
        const page = this.pageById[pageId];
        return page ? `<a class="ref" href="${page.file}#${Html.esc(qid)}">${Html.esc(pageId)} ${Html.esc(qid)}</a>` : all;
      });
    }

    paragraphs(text) {
      return String(text || '').split(/\n\s*\n/).filter((p) => p.trim())
        .map((p) => `<p>${this.inline(p).replace(/\n/g, '<br>')}</p>`).join('');
    }

    quoteRefPills(refs, currentPageId) {
      const list = Array.isArray(refs) ? refs.filter((r) => String(r || '').trim()) : [];
      if (!list.length) return '';
      const pills = list.map((ref) => {
        const parsed = this.store.parseRef(ref, currentPageId);
        const page = parsed && this.pageById[parsed.pageId];
        if (!parsed || !page) {
          return `<span class="ref missing">${Html.esc(ref)}</span>`;
        }
        const label = `${parsed.pageId} ${parsed.qid}`;
        return `<a class="ref" href="${page.file}#${Html.esc(parsed.qid)}">${Html.esc(label)}</a>`;
      }).join('');
      return `<div class="ref-list" aria-label="Cited quotes">${pills}</div>`;
    }
  }

  class QuoteRenderer {
    constructor(store) {
      this.store = store;
    }

    card(q, options) {
      const opts = options || {};
      const url = Html.safeUrl(q.url);
      const meta = [q.platform, q.author, q.date, q.context].filter(Boolean).map(Html.esc).join(' · ');
      const idAttr = opts.anchor ? ` id="${Html.esc(q.id)}"` : '';
      const qidLabel = opts.fromPageId ? `${opts.fromPageId} ${q.id}` : q.id;
      const originLink = opts.fromPageFile
        ? `<a class="quote-origin" href="${opts.fromPageFile}#${Html.esc(q.id)}">From ${Html.esc(opts.fromPageTitle || opts.fromPageId)}</a>`
        : '';
      const source = url
        ? `<a class="source" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">Source: ${Html.esc(Html.hostOf(url))}</a>`
        : '<span class="source missing">No source link</span>';
      return `<article class="quote"${idAttr}>
  <div class="quote-head"><span class="qid">${Html.esc(qidLabel)}</span>${Html.voiceLabel(q.voice)}${originLink}</div>
  <blockquote>${Html.esc(q.text)}</blockquote>
  ${meta ? `<div class="quote-meta">${meta}</div>` : ''}
  ${source}
</article>`;
    }

    missingRefCard(ref) {
      return `<article class="quote quote-missing">
  <div class="quote-head"><span class="qid">${Html.esc(ref)}</span></div>
  <p class="muted">Referenced quote not loaded yet.</p>
</article>`;
    }

    renderEvidence(pageId, data) {
      const own = Array.isArray(data.quotes) ? data.quotes.filter((q) => q && typeof q === 'object') : [];
      const refs = Array.isArray(data.quoteRefs) ? data.quoteRefs.filter((r) => String(r || '').trim()) : [];
      const cards = [];
      for (const q of own) {
        cards.push(this.card(q, { anchor: true }));
      }
      for (const ref of refs) {
        const resolved = this.store.resolveQuote(ref, pageId);
        if (resolved) {
          cards.push(this.card(resolved.quote, {
            anchor: false,
            fromPageId: resolved.pageId,
            fromPageFile: resolved.pageFile,
            fromPageTitle: resolved.pageTitle
          }));
        } else {
          cards.push(this.missingRefCard(ref));
        }
      }
      const sections = [];
      if (cards.length) {
        sections.push(`<section class="evidence-section" aria-labelledby="evidence-heading">
  <div class="section-head"><h2 id="evidence-heading">The evidence</h2><span class="muted">${Html.plural(cards.length, 'quote')}</span></div>
  ${cards.join('\n')}
</section>`);
      }

      const answerKeys = Array.isArray(data.answerKeys) ? data.answerKeys.filter((k) => String(k || '').trim()) : [];
      if (data.source === 'answers' || answerKeys.length > 0) {
        sections.push(this.renderAnswers(answerKeys));
      }

      if (!sections.length) {
        sections.push('<section class="card evidence-empty"><h2>The evidence</h2><p class="muted">No quotes attached yet.</p></section>');
      }
      return sections.join('\n');
    }

    renderAnswers(answerKeys) {
      const map = this.store.answerMap();
      if (!answerKeys.length) {
        return `<section class="card answers-section" aria-labelledby="answers-heading">
  <div class="section-head"><h2 id="answers-heading">From your answers</h2>${Html.badge('from your answers')}</div>
  <p class="muted">Built from your interview answers.</p>
</section>`;
      }
      const rows = answerKeys.map((key) => {
        const entry = map[String(key)];
        const label = entry && entry.question ? entry.question : String(key);
        const skipped = !entry || entry.skipped || !String(entry.answer || '').trim();
        const value = skipped
          ? `<p class="muted">[Not answered yet]</p>`
          : `<p>${Html.esc(entry.answer)}</p>`;
        const flag = skipped ? Html.badge('unproven') : '';
        return `<div class="field-row">
  <div class="field-label"><span class="label">${Html.esc(label)}</span>${flag}</div>
  <div class="field-value">${value}</div>
</div>`;
      }).join('\n');
      return `<section class="card answers-section" aria-labelledby="answers-heading">
  <div class="section-head"><h2 id="answers-heading">From your answers</h2>${Html.badge('from your answers')}</div>
  <div class="fields-list">${rows}</div>
</section>`;
    }
  }

  class BlockRenderer {
    constructor(store, text) {
      this.store = store;
      this.text = text;
    }

    renderAll(blocks, pageId) {
      if (!Array.isArray(blocks) || !blocks.length) return '';
      return blocks.map((b) => this.render(b, pageId)).filter(Boolean).join('\n');
    }

    render(block, pageId) {
      if (!block || typeof block !== 'object') return '';
      const map = {
        text: () => this.textBlock(block),
        fields: () => this.fieldsBlock(block, pageId),
        list: () => this.listBlock(block, pageId),
        cards: () => this.cardsBlock(block, pageId),
        steps: () => this.stepsBlock(block, pageId),
        table: () => this.tableBlock(block)
      };
      const fn = map[block.type];
      return fn ? fn() : '';
    }

    heading(text, flag) {
      const badge = Html.badge(flag);
      if (text) return `<div class="section-head"><h2>${Html.esc(text)}</h2>${badge}</div>`;
      return badge ? `<div class="section-head">${badge}</div>` : '';
    }

    textBlock(block) {
      return `<section class="card block block-text">
  ${this.heading(block.heading, block.flag)}
  <div class="block-body">${this.text.paragraphs(block.text || '')}</div>
</section>`;
    }

    fieldsBlock(block, pageId) {
      const items = Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
      if (!items.length && !block.heading) return '';
      const rows = items.map((item) => `<div class="field-row">
  <div class="field-label"><span class="label">${Html.esc(item.label || '')}</span>${Html.badge(item.flag)}</div>
  <div class="field-value">${this.text.paragraphs(item.text || '')}${this.text.quoteRefPills(item.quoteRefs, pageId)}</div>
</div>`).join('\n');
      return `<section class="card block block-fields">
  ${this.heading(block.heading, block.flag)}
  <div class="fields-list">${rows}</div>
</section>`;
    }

    listBlock(block, pageId) {
      const items = Array.isArray(block.items) ? block.items : [];
      if (!items.length && !block.heading) return '';
      const rows = items.map((raw) => {
        if (typeof raw === 'string') {
          return `<li class="list-item"><div class="list-item-body"><p>${this.text.inline(raw)}</p></div></li>`;
        }
        if (!raw || typeof raw !== 'object') return '';
        const tag = raw.tag ? `<span class="tag">${Html.esc(raw.tag)}</span>` : '';
        const badge = Html.badge(raw.flag);
        const head = (tag || badge) ? `<div class="list-item-head">${tag}${badge}</div>` : '';
        return `<li class="list-item">
  ${head}
  <div class="list-item-body">${this.text.paragraphs(raw.text || '')}</div>
  ${this.text.quoteRefPills(raw.quoteRefs, pageId)}
</li>`;
      }).filter(Boolean).join('\n');
      return `<section class="card block block-list">
  ${this.heading(block.heading, block.flag)}
  <ul class="item-list">${rows}</ul>
</section>`;
    }

    cardsBlock(block, pageId) {
      const items = Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
      if (!items.length && !block.heading) return '';
      const cards = items.map((item) => {
        const tag = item.tag ? `<span class="tag">${Html.esc(item.tag)}</span>` : '';
        const badge = Html.badge(item.flag);
        const links = (Array.isArray(item.links) ? item.links : []).map((l) => {
          if (!l || typeof l !== 'object') return '';
          const url = Html.safeUrl(l.url);
          if (!url) return '';
          const label = l.label || Html.hostOf(url) || url;
          return `<a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(label)}</a>`;
        }).filter(Boolean).join('');
        return `<article class="item-card">
  <div class="item-card-head">${item.title ? `<h3>${Html.esc(item.title)}</h3>` : ''}<div class="item-card-tags">${tag}${badge}</div></div>
  <div class="item-card-body">${this.text.paragraphs(item.body || '')}</div>
  ${item.meta ? `<div class="item-card-meta">${this.text.inline(item.meta)}</div>` : ''}
  ${links ? `<div class="item-card-links">${links}</div>` : ''}
  ${this.text.quoteRefPills(item.quoteRefs, pageId)}
</article>`;
      }).join('\n');
      return `<section class="block block-cards">
  ${this.heading(block.heading, block.flag)}
  <div class="cards-grid">${cards}</div>
</section>`;
    }

    stepsBlock(block, pageId) {
      const items = Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
      if (!items.length && !block.heading) return '';
      const rows = items.map((item, idx) => {
        const url = Html.safeUrl(item.url);
        const link = url
          ? `<p class="step-link"><a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(Html.hostOf(url) || url)}</a></p>`
          : '';
        return `<li class="step-item">
  <div class="step-num" aria-hidden="true">${idx + 1}</div>
  <div class="step-body">
    <div class="step-head"><strong>${Html.esc(item.label || `Step ${idx + 1}`)}</strong>${Html.badge(item.flag)}</div>
    ${this.text.paragraphs(item.text || '')}
    ${link}
    ${this.text.quoteRefPills(item.quoteRefs, pageId)}
  </div>
</li>`;
      }).join('\n');
      return `<section class="card block block-steps">
  ${this.heading(block.heading, block.flag)}
  <ol class="step-list">${rows}</ol>
</section>`;
    }

    tableCell(value) {
      const raw = String(value == null ? '' : value).trim();
      const url = !/\s/.test(raw) ? Html.safeUrl(raw) : '';
      if (url) {
        return `<a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(Html.hostOf(url) || url)}</a>`;
      }
      return this.text.inline(value);
    }

    tableBlock(block) {
      const cols = Array.isArray(block.columns) ? block.columns : [];
      const rows = Array.isArray(block.rows) ? block.rows : [];
      if (!cols.length && !rows.length && !block.heading) return '';
      const thead = cols.length
        ? `<thead><tr>${cols.map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead>`
        : '';
      const tbody = rows.map((r) => {
        const cells = Array.isArray(r) ? r : [r];
        return `<tr>${cells.map((c) => `<td>${this.tableCell(c)}</td>`).join('')}</tr>`;
      }).join('');
      return `<section class="card block block-table">
  ${this.heading(block.heading, block.flag)}
  <div class="table-wrap"><table class="data-table">${thead}<tbody>${tbody}</tbody></table></div>
</section>`;
    }
  }

  class Layout {
    constructor(store) {
      this.store = store;
    }

    title() {
      const o = this.store.overviewData || {};
      const m = this.store.marketingData || {};
      if (o.audience && o.audience !== 'Your audience') return o.audience;
      return m.business || m.audience || o.audience || o.business || 'Empathy map';
    }

    header() {
      const o = this.store.overviewData || {};
      const m = this.store.marketingData || {};
      const biz = o.business || m.business || '';
      const industry = o.industry || m.industry || '';
      const created = o.created || m.created || '';
      const sub = [biz, industry, created ? `Built ${created}` : ''].filter(Boolean).map(Html.esc).join(' · ');
      return `<header class="top"><div class="wrap">
  <a class="brand" href="index.html"><span class="brand-kicker">Empathy map</span><span class="brand-name">${Html.esc(this.title())}</span></a>
  ${sub ? `<div class="brand-sub">${sub}</div>` : ''}
</div></header>`;
    }

    navLink(page, current) {
      const cls = page.id === current ? ' class="active" aria-current="page"' : '';
      return `<a href="${page.file}"${cls}>${Html.esc(page.title)}</a>`;
    }

    /** The sales page outline under "Sales landing page": one in-page link per framework section. */
    landingOutline(page) {
      const items = LANDING_SECTIONS.map((sec) => `<li><a class="nav-sub-link" href="${page.file}#ppd-${sec.id}">${Html.esc(sec.title)}</a></li>`).join('');
      return `<ol class="nav-sub" aria-label="Sales page outline">${items}</ol>`;
    }

    navGroupHeading(area) {
      return area.title.toUpperCase().replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    /** Left sidebar: Overview first, then one collapsible group per area; only the current page's group starts open. */
    nav(current) {
      const overviewPage = PAGES[0];
      const currentPage = PAGES.find((p) => p.id === current);
      const currentArea = currentPage ? currentPage.area : '';
      const groups = AREAS.map((area) => {
        const links = PAGES.filter((p) => p.area === area.id).map((p) => `<li>${this.navLink(p, current)}${p.id === 'mc-landing' ? this.landingOutline(p) : ''}</li>`).join('');
        const open = area.id === currentArea ? ' open' : '';
        return `<details class="nav-group" data-area="${Html.esc(area.id)}"${open}><summary class="nav-group-label">${this.navGroupHeading(area)}</summary><ul class="nav-links">${links}</ul></details>`;
      }).join('\n  ');
      return `<nav class="site-nav" id="site-nav" aria-label="Site navigation">
  <div class="sidebar-head"><span class="sidebar-title">Empathy map</span><button type="button" class="nav-close" data-nav-close aria-label="Close menu">Close</button></div>
  <div class="nav-overview">${this.navLink(overviewPage, current)}</div>
  ${groups}
</nav>`;
    }

    /** Top bar shown only on narrow screens; its Menu button opens the sidebar as a drawer. */
    menuBar() {
      return `<div class="menu-bar"><button type="button" class="menu-toggle" aria-controls="site-nav" aria-expanded="false">Menu</button><span class="menu-title">${Html.esc(this.title())}</span></div>`;
    }

    pager(current) {
      const i = PAGES.findIndex((p) => p.id === current);
      if (i === -1) return '';
      const prev = PAGES[i - 1];
      const next = PAGES[i + 1];
      const left = prev ? `<a href="${prev.file}">← ${Html.esc(prev.title)}</a>` : '<span></span>';
      const right = next ? `<a href="${next.file}">${Html.esc(next.title)} →</a>` : '<span></span>';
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
      this.quotes = new QuoteRenderer(store);
      this.blocks = new BlockRenderer(store, this.text);
    }

    render(id) {
      if (id === 'overview') return this.overview();
      return this.contentPage(id);
    }

    overview() {
      const o = this.store.overviewData || {};
      const m = this.store.marketingData || {};
      const totalQuotes = this.store.allQuotes();
      const contentPages = PAGES.filter((p) => p.area);
      const builtCount = contentPages.filter((p) => Boolean(this.store.getPage(p.id))).length;
      const business = o.business || m.business || '';
      const industry = o.industry || m.industry || '';
      const offer = o.offer || m.offer || '';
      const pills = [];
      if (business) pills.push(`<span><b>Business</b> ${Html.esc(business)}</span>`);
      if (industry) pills.push(`<span><b>Industry</b> ${Html.esc(industry)}</span>`);
      if (offer) pills.push(`<span><b>Offer</b> ${Html.esc(offer)}</span>`);
      pills.push(`<span><b>${builtCount}</b> of ${contentPages.length} pages built</span>`);
      if (totalQuotes.length) {
        pills.push(`<span><b>${totalQuotes.length}</b> ${totalQuotes.length === 1 ? 'quote' : 'quotes'}</span>`);
      }

      const areaBlocks = AREAS.map((area) => {
        const areaPages = PAGES.filter((p) => p.area === area.id);
        const areaBuilt = areaPages.filter((p) => Boolean(this.store.getPage(p.id))).length;
        const oneLiner = this.store.areaSummary(area.id);
        const cmd = this.store.commandFor(area.id);
        const rows = areaPages.map((p) => {
          const data = this.store.getPage(p.id);
          const stmt = data && data.statement
            ? (typeof data.statement === 'string' ? { text: data.statement, flag: '' } : data.statement)
            : null;
          const summary = stmt && stmt.text
            ? `<span class="overview-stmt">${this.text.inline(stmt.text)}</span>${Html.badge(stmt.flag)}`
            : `<span class="muted">Not built yet — run <code>${Html.esc(cmd)}</code></span>`;
          return `<li class="overview-row"><a class="overview-page-link" href="${p.file}">${Html.esc(p.title)}</a><div class="overview-page-summary">${summary}</div></li>`;
        }).join('\n');
        return `<section class="card overview-area" id="area-${Html.esc(area.id)}">
  <div class="section-head"><h2>${Html.esc(area.title)}</h2><span class="muted">${areaBuilt} of ${areaPages.length} built</span></div>
  ${oneLiner ? `<p class="area-summary">${this.text.inline(oneLiner)}</p>` : ''}
  <ul class="overview-list">${rows}</ul>
</section>`;
      }).join('\n');

      const method = o.method
        ? `<section class="card"><h2>Method</h2>${this.text.paragraphs(o.method)}</section>`
        : '';
      const gaps = Array.isArray(o.gaps) && o.gaps.length
        ? `<section class="card honesty"><h2>Gaps and honesty notes</h2><ul class="notes-list">${o.gaps.map((g) => `<li>${this.text.inline(g)}</li>`).join('')}</ul></section>`
        : '';

      return `<section class="hero">
  <div class="kicker">Overview</div>
  <h1>${Html.esc(o.audience || m.audience || business || 'Empathy map')}</h1>
  ${o.intro ? `<p class="lead">${this.text.inline(o.intro)}</p>` : ''}
  <div class="stats">${pills.join('')}</div>
</section>
${areaBlocks}
${method}
${gaps}`;
    }

    contentPage(id) {
      const page = this.store.pageMeta(id);
      if (!page) {
        return '<section class="card not-built"><h1>Page not found</h1><p class="muted">This page is not part of the site map.</p></section>';
      }
      const area = this.store.areaMeta(page.area);
      const data = this.store.getPage(page.id);
      const cmd = this.store.commandFor(page.area);

      const kickerParts = [area ? area.title : ''];
      if (data && data.built) kickerParts.push(`Built ${data.built}`);
      const kicker = kickerParts.filter(Boolean).join(' · ');

      if (!data) {
        return `<section class="hero">
  <div class="kicker">${Html.esc(kicker)}</div>
  <h1>${Html.esc(page.title)}</h1>
  <p class="page-question">${Html.esc(page.question)}</p>
</section>
<section class="card not-built">
  <p class="muted">Not built yet. Run <code>${Html.esc(cmd)}</code> to build this page.</p>
</section>`;
      }

      const stmtObj = typeof data.statement === 'string'
        ? { text: data.statement, flag: '' }
        : (data.statement && typeof data.statement === 'object' ? data.statement : { text: '', flag: '' });

      const landingBar = page.id === 'mc-landing'
        ? `<section class="card export-bar">
  <div><div class="label">Standalone landing page</div><p>Publishable HTML with inline styles, zero scripts, and zero external requests.</p></div>
  <a class="action-btn" href="landing.html">Open landing.html →</a>
</section>`
        : '';

      const exploreHtml = this.exploreSection(data.explore, page.id);
      const notesHtml = this.notesSection(data.notes);

      return `<section class="hero">
  <div class="kicker">${Html.esc(kicker)}</div>
  <h1>${Html.esc(page.title)}</h1>
  <p class="page-question">${Html.esc(page.question)}</p>
</section>
<section class="main-statement" aria-label="Main statement">
  <div class="statement-meta"><span class="label">Main statement</span>${Html.badge(stmtObj.flag)}</div>
  <p class="statement-text">${this.text.inline(stmtObj.text || '')}</p>
</section>
${this.quotes.renderEvidence(page.id, data)}
${landingBar}
${page.id === 'mc-landing' ? this.landingOutline() : ''}
${this.blocks.renderAll(data.blocks, page.id)}
${page.id === 'mc-posts' ? this.postsSection(data.posts, page.id) : ''}
${exploreHtml}
${notesHtml}`;
    }

    /** The week of posts: one card per post with its format, the 7-Question outline when present, and the ready-to-publish text. */
    postsSection(posts, pageId) {
      const list = Array.isArray(posts) ? posts.filter((p) => p && typeof p === 'object') : [];
      if (!list.length) return '';
      const cards = list.map((post) => {
        const format = POST_FORMATS.find((f) => f.id === post.format);
        const outline = Array.isArray(post.outline) && post.outline.length
          ? `<details class="post-outline"><summary>Outline</summary><ol>${post.outline.map((o, i) => `<li><span class="muted">${Html.esc(format && format.outline ? format.outline[i] || '' : '')}</span> ${this.text.inline(o)}</li>`).join('')}</ol></details>`
          : '';
        const parts = (Array.isArray(post.parts) ? post.parts : []).map((part) => String(part && part.text || '')).join('\n\n');
        const lines = parts.split('\n').map((line) => (line.trim() ? `<p>${this.text.inline(line)}</p>` : '')).join('');
        return `<article class="card post-card">
  <div class="section-head"><h3>${Html.esc(post.title || '')}</h3>${format ? `<span class="badge badge-format">${Html.esc(format.title)}</span>` : ''}${Html.badge(post.flag)}</div>
  ${outline}
  <div class="post-text">${lines}</div>
  ${this.text.quoteRefPills(post.quoteRefs, pageId)}
</article>`;
      }).join('\n');
      return `<section class="posts-section" aria-labelledby="posts-heading"><h2 id="posts-heading" class="section-title">The posts</h2>
${cards}
</section>`;
    }

    /** The framework outline landing.html follows, section by section, with anchors the sidebar links to. */
    landingOutline() {
      const rows = LANDING_SECTIONS.map((sec) => `<li id="ppd-${sec.id}"><h3>${Html.esc(sec.title)}</h3><p>${Html.esc(sec.prompt)}</p></li>`).join('\n');
      return `<section class="card ppd-outline" aria-labelledby="ppd-outline-heading">
  <div class="section-head"><h2 id="ppd-outline-heading">Page outline</h2><span class="muted">Perfect Product Descriptions (Byrdziak Media)</span></div>
  <ol class="ppd-list">${rows}</ol>
</section>`;
    }

    exploreSection(explore, pageId) {
      const items = Array.isArray(explore) ? explore.filter(Boolean) : [];
      if (!items.length) return '';
      const rows = items.map((raw) => {
        if (typeof raw === 'string') {
          return `<li><p>${this.text.inline(raw)}</p></li>`;
        }
        return `<li><p>${this.text.inline(raw.text || '')}</p>${this.text.quoteRefPills(raw.quoteRefs, pageId)}</li>`;
      }).join('\n');
      return `<section class="card explore-section" aria-labelledby="explore-heading">
  <div class="section-head"><h2 id="explore-heading">Worth exploring</h2><span class="badge badge-exploratory">Exploratory: not proven yet</span></div>
  <ul class="explore-list">${rows}</ul>
</section>`;
    }

    notesSection(notes) {
      const list = Array.isArray(notes) ? notes.filter((n) => String(n || '').trim()) : [];
      if (!list.length) return '';
      return `<section class="card honesty notes-section">
  <h2>Notes</h2>
  <ul class="notes-list">${list.map((n) => `<li>${this.text.inline(n)}</li>`).join('')}</ul>
</section>`;
    }
  }

  class LandingPage {
    static CSS = `
:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f6f7f8;--line:#e1e3e5;--lime:#ccf541;--lime-soft:#f3fccf;--radius:14px;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--font);overflow-x:clip}
.wrap{max-width:780px;margin:0 auto;padding:0 20px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.hero{background:var(--paper);border-bottom:1px solid var(--line);padding:56px 0 48px}
.kicker,.label{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
h1{font-family:var(--display);font-size:clamp(30px,6vw,48px);line-height:1.1;letter-spacing:-.03em;margin:10px 0 16px;overflow-wrap:anywhere}
h2{font-family:var(--display);font-size:clamp(22px,4vw,28px);line-height:1.2;letter-spacing:-.02em;margin:0 0 14px;overflow-wrap:anywhere}
h3{font-size:18px;line-height:1.35;margin:0 0 6px;overflow-wrap:anywhere}
.subhead{font-size:19px;color:var(--ink-2);margin:0 0 24px;max-width:640px;overflow-wrap:anywhere}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:16px;padding:12px 22px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
main{padding:28px 0 48px}
.section{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:24px;margin:18px 0;overflow-wrap:anywhere}
.section p{margin:0 0 12px}
.section p:last-child{margin-bottom:0}
.proof-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:14px;margin-top:12px}
.quote{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:16px;margin:0}
.quote blockquote{margin:0 0 8px;font-size:16px;line-height:1.55}
.quote blockquote::before{content:"\\201C"}
.quote blockquote::after{content:"\\201D"}
.quote cite{display:block;font-style:normal;font-size:13px;font-weight:600;color:var(--muted)}
.objection{padding:14px 0;border-top:1px solid var(--line)}
.objection:first-of-type{border-top:0;padding-top:4px}
.offer-box{background:var(--paper);border:2px solid var(--ink)}
.cta-box{background:var(--lime-soft);border-color:#dcef9c}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;list-style:none;margin:16px 0 22px;padding:0;counter-reset:step}
.steps li{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:14px 16px;counter-increment:step}
.steps li::before{content:"Step " counter(step);display:block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
form{display:grid;gap:14px;margin-top:14px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}
.confirm-before-publishing{background:#fffbeb;border-bottom:2px dashed #f59e0b;padding:0 3px;border-radius:3px}
.connect-note{margin-top:18px;padding:12px 14px;border-radius:10px;background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f59e0b;font-size:14px;color:var(--ink-2)}
.asset-placeholder{margin:12px 0;padding:14px;border:2px dashed var(--line);border-radius:10px;background:var(--bg);font-size:14px;color:var(--ink-2)}
.imagine,.benefits,.features{margin:12px 0 0;padding-left:20px}
.imagine li,.benefits li,.features li{margin:0 0 8px}
.aside{color:var(--ink-2)}
.tagline{font-size:19px;font-weight:600}
.clarity-box{border:2px solid var(--lime)}
.stack{width:100%;border-collapse:collapse;margin:8px 0 12px;font-size:15px}
.stack th,.stack td{text-align:left;padding:8px 0;border-bottom:1px solid var(--line)}
.stack .price,.stack th:last-child{text-align:right;padding-left:12px}
.stack-line{display:flex;justify-content:space-between;gap:12px;font-weight:600}
.stack-yours{font-size:19px}
.letter .signoff{font-style:italic}
@media (max-width:640px){.wrap{padding:0 16px}.hero{padding:36px 0 32px}.section{padding:18px 16px}.steps{grid-template-columns:1fr}}
`.trim();

    static PLACEHOLDERS = {
      'TESTIMONIAL': "Add a real customer's words here, with their permission, before you publish.",
      'TESTIMONIAL SECTION': 'Add the full set of real customer words here once you have them.',
      'IMAGE': 'Add a real photo: the place, the feeling, and your product in it.',
      'DEMONSTRATION VIDEO': 'Add a short video that shows the product working.'
    };

    constructor(store) {
      this.store = store;
    }

    paragraphs(value) {
      const items = Array.isArray(value)
        ? value
        : String(value || '').split(/\n\s*\n/);
      return items.filter((p) => String(p || '').trim())
        .map((p) => `<p>${Html.text(p).replace(/\n/g, '<br>')}</p>`).join('\n');
    }

    obj(value) {
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    }

    list(value) {
      return Array.isArray(value) ? value.filter((x) => x != null && x !== '') : [];
    }

    heading(text, fallback) {
      const h = String(text || fallback || '').trim();
      return h ? `<h2>${Html.text(h)}</h2>` : '';
    }

    /** An owner-only stand-in for an asset the business does not have yet (a real customer quote, photo or video). */
    placeholder(kind) {
      const note = LandingPage.PLACEHOLDERS[kind] || 'Add a real asset here.';
      return `<div class="asset-placeholder" data-placeholder="${Html.esc(kind)}"><strong>[${Html.esc(kind)}]</strong> ${Html.esc(note)}</div>`;
    }

    /** One framework section, marked with its outline id so its order can be checked. */
    section(id, inner, extraClass) {
      if (!String(inner || '').trim()) return '';
      return `<section class="section${extraClass ? ` ${extraClass}` : ''}" data-ppd="${Html.esc(id)}" id="ppd-${Html.esc(id)}">
${inner}
</section>`;
    }

    prose(id, value, fallbackHeading) {
      const v = this.obj(value);
      return this.section(id, `${this.heading(v.heading, fallbackHeading)}
${this.paragraphs(v.paragraphs != null ? v.paragraphs : v.text)}`);
    }

    proofSection(proofRefs) {
      const cards = this.list(proofRefs).map((ref) => {
        const resolved = this.store.resolveQuote(ref);
        if (!resolved || !resolved.quote) return '';
        const q = resolved.quote;
        return `<figure class="quote"><blockquote>${Html.esc(q.text)}</blockquote><cite>${Html.esc(q.platform || 'Public post')}</cite></figure>`;
      }).filter(Boolean);
      const quotes = cards.length
        ? `<h2>In their own words</h2>
<div class="proof-grid">${cards.join('\n')}</div>`
        : '';
      return this.section('proof', `${quotes}
${this.placeholder('TESTIMONIAL')}`);
    }

    gapSection(gap) {
      const g = this.obj(gap);
      const parts = [g.prevailing, g.marketGap, g.agitation].filter((x) => String(x || '').trim());
      return this.section('gap', `${this.heading(g.heading)}
${this.paragraphs(parts)}`);
    }

    uspSection(usp) {
      const u = this.obj(usp);
      const imagine = this.list(u.imagine).map((line) => `<li>${Html.text(line)}</li>`).join('');
      return this.section('usp', `${this.heading(u.heading, "There's a better way")}
${this.paragraphs(u.paragraphs != null ? u.paragraphs : u.text)}
${imagine ? `<ul class="imagine">${imagine}</ul>` : ''}`);
    }

    claritySection(clarity) {
      const c = this.obj(clarity);
      const perfect = this.list(c.perfectFor);
      const perfectLine = perfect.length
        ? `<p class="perfect-for"><strong>Perfect for</strong> ${perfect.map((x) => Html.text(x)).join(', ')}</p>`
        : '';
      return this.section('clarity', `${c.name ? `<h2>${Html.text(c.name)}</h2>` : ''}
${c.tagline ? `<p class="tagline">${Html.text(c.tagline)}</p>` : ''}
${c.announcement ? `<p>${Html.text(c.announcement)}</p>` : ''}
${perfectLine}`, 'clarity-box');
    }

    benefitsSection(benefits) {
      const items = this.list(benefits).map((b) => {
        const v = typeof b === 'string' ? { text: b } : this.obj(b);
        return `<li>${Html.text(v.text || '')}${v.aside ? ` <span class="aside">(${Html.text(v.aside)})</span>` : ''}</li>`;
      }).join('\n');
      return this.section('benefits', items ? `<h2>You'll be able to:</h2>
<ul class="benefits">${items}</ul>` : '');
    }

    /** Value stack: what is included at the competitor price against your price, then the call to action. */
    valueStack(id, data, opts) {
      const v = this.obj(data.valueStack);
      const cta = this.obj(data.cta);
      const rows = this.list(v.items).map((it) => {
        const row = typeof it === 'string' ? { item: it } : this.obj(it);
        return `<tr><td>${Html.text(row.item || '')}</td><td class="price">${Html.text(row.competitorPrice || '')}</td></tr>`;
      }).join('\n');
      const inner = `${opts.image ? this.placeholder('IMAGE') : ''}
${this.heading(v.title)}
${rows ? `<table class="stack"><thead><tr><th scope="col">What you get</th><th scope="col">Elsewhere</th></tr></thead><tbody>${rows}</tbody></table>` : ''}
${v.competitorPrice ? `<p class="stack-line"><span>Competitor's price</span> <span>${Html.text(v.competitorPrice)}</span></p>` : ''}
${v.yourPrice ? `<p class="stack-line stack-yours"><span>Your price</span> <span>${Html.text(v.yourPrice)}</span></p>` : ''}
${opts.form ? '' : `<a class="btn" href="#get-started">${Html.esc(cta.button || 'Get started')}</a>`}
${opts.form ? this.formBlock(data) : ''}`;
      return this.section(id, inner, opts.form ? 'offer-box cta-box' : 'offer-box');
    }

    featuresSection(features) {
      const f = this.obj(features);
      const items = this.list(f.items).map((it) => {
        const row = typeof it === 'string' ? { name: it } : this.obj(it);
        return `<li><h3>${Html.text(row.name || '')}</h3>${row.description ? `<p>${Html.text(row.description)}</p>` : ''}</li>`;
      }).join('\n');
      if (!items && !f.result) return '';
      return this.section('features', `${this.heading(f.heading, "What's inside")}
${this.placeholder('DEMONSTRATION VIDEO')}
${items ? `<ul class="features">${items}</ul>` : ''}
${f.result ? `<p class="result">${Html.text(f.result)}</p>` : ''}`);
    }

    planSection(cta) {
      const c = this.obj(cta);
      const steps = this.list(c.steps).map((s) => `<li>${Html.text(s)}</li>`).join('');
      return this.section('plan', steps ? `${this.heading(c.heading, 'How it works')}
<ol class="steps">${steps}</ol>` : '');
    }

    faqSection(objections) {
      const list = this.list(objections).filter((o) => typeof o === 'object');
      const items = list.map((o) => `<div class="objection">
  <h3>${Html.text(o.objection || '')}</h3>
  <p>${Html.text(o.answer || '')}</p>
</div>`).join('\n');
      return this.section('faq', items ? `<h2>Frequently asked questions</h2>
${items}` : '');
    }

    letterSection(letter) {
      const l = this.obj(letter);
      const body = this.paragraphs(l.paragraphs);
      if (!body) return '';
      return this.section('letter', `${l.from ? `<p class="kicker">From the desk of ${Html.text(l.from)}</p>` : ''}
${body}
${l.signoff ? `<p class="signoff">${Html.text(l.signoff)}</p>` : ''}`, 'letter');
    }

    formBlock(data) {
      const form = this.obj(data.form);
      const cta = this.obj(data.cta);
      const fields = Array.isArray(form.fields) && form.fields.length ? form.fields : [
        { name: 'name', label: 'Your name', type: 'text' },
        { name: 'email', label: 'Email address', type: 'email' },
        { name: 'message', label: 'How can we help?', type: 'textarea' }
      ];
      const inputs = fields.map((f, idx) => {
        const id = `field-${idx + 1}`;
        const name = Html.esc((f && f.name) || id);
        const label = Html.esc((f && (f.label || f.name)) || 'Field');
        const type = Html.safeInputType(f && f.type);
        const ctrl = type === 'textarea'
          ? `<textarea id="${id}" name="${name}" rows="4"></textarea>`
          : `<input id="${id}" name="${name}" type="${type}">`;
        return `<label class="field" for="${id}"><span>${label}</span>${ctrl}</label>`;
      }).join('\n');
      const note = data.connectNote || 'Connect this form before publishing: set the form action attribute to a form handler or your email tool, then remove this note.';
      const btnText = form.button || cta.button || 'Get in touch';
      return `<div id="get-started">
  <!-- HOW TO CONNECT THIS FORM: ${Html.safeComment(note)} -->
  <form method="post">
    ${inputs}
    <div><button class="btn" type="submit">${Html.esc(btnText)}</button></div>
  </form>
  <aside class="connect-note"><strong>Before you publish:</strong> ${Html.esc(note)}</aside>
</div>`;
    }

    /** Every framework section in LANDING_SECTIONS order. */
    sections(data) {
      return [
        this.prose('results', data.results, ''),
        this.prose('pain', data.pain, ''),
        this.prose('desire', data.desire, ''),
        this.proofSection(data.proof),
        this.prose('cost', data.cost, ''),
        this.prose('empathy', data.empathy, ''),
        this.gapSection(data.gap),
        this.uspSection(data.usp),
        this.claritySection(data.clarity),
        this.benefitsSection(data.benefits),
        this.valueStack('offer-1', data, { image: true }),
        this.featuresSection(data.features),
        this.planSection(data.cta),
        this.valueStack('offer-2', data, {}),
        this.prose('guarantee', data.guarantee, ''),
        this.section('testimonial', this.placeholder('TESTIMONIAL')),
        this.prose('urgency', data.urgency, 'Why now'),
        this.faqSection(data.objections),
        this.letterSection(data.letter),
        this.section('testimonials', this.placeholder('TESTIMONIAL SECTION')),
        this.valueStack('offer-final', data, { form: true })
      ].filter(Boolean).join('\n');
    }

    render() {
      const page = this.store.getPage('mc-landing');
      const data = page && page.landing && typeof page.landing === 'object' ? page.landing : null;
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
</body>
</html>`;
      }
      const ctaBtn = (data.cta && data.cta.button) || (data.form && data.form.button) || 'Get in touch';
      const title = [String(data.headline || '').replace(Html.CONFIRM_MARKER, '').trim(), business].filter(Boolean).join(' · ') || 'Sales landing page';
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
  <header class="hero" data-ppd="headline" id="ppd-headline"><div class="wrap">
    ${business ? `<div class="kicker">${Html.esc(business)}</div>` : ''}
    <h1>${Html.text(data.headline || '')}</h1>
    ${data.subhead ? `<p class="subhead">${Html.text(data.subhead)}</p>` : ''}
    <a class="btn" href="#get-started">${Html.esc(ctaBtn)}</a>
  </div></header>
  <main class="wrap">
${this.sections(data)}
  </main>
</body>
</html>`;
    }
  }

  /** Opens and closes the sidebar as a drawer on narrow screens (Menu button, overlay, Close, Escape) and keeps focus sensible. */
  class NavDrawer {
    constructor(doc, win) {
      this.doc = doc;
      this.win = win;
      this.button = doc.querySelector('.menu-toggle');
      this.nav = doc.getElementById('site-nav');
    }

    isOpen() {
      return this.doc.body.classList.contains('nav-open');
    }

    focusables() {
      return Array.from(this.nav.querySelectorAll('a[href], summary, button')).filter((el) => {
        const group = el.closest ? el.closest('details') : null;
        return !group || group.open || el.tagName === 'SUMMARY';
      });
    }

    open() {
      this.doc.body.classList.add('nav-open');
      this.button.setAttribute('aria-expanded', 'true');
      const target = this.nav.querySelector('[aria-current="page"]') || this.focusables()[0];
      if (target && target.focus) target.focus();
    }

    close(restoreFocus) {
      if (!this.isOpen()) return;
      this.doc.body.classList.remove('nav-open');
      this.button.setAttribute('aria-expanded', 'false');
      if (restoreFocus) this.button.focus();
    }

    trapTab(event) {
      const items = this.focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && this.doc.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && this.doc.activeElement === last) { event.preventDefault(); first.focus(); }
    }

    bind() {
      if (!this.button || !this.nav) return;
      this.button.addEventListener('click', () => (this.isOpen() ? this.close(true) : this.open()));
      this.doc.querySelectorAll('[data-nav-close]').forEach((el) => el.addEventListener('click', () => this.close(true)));
      this.doc.addEventListener('keydown', (event) => {
        if (!this.isOpen()) return;
        if (event.key === 'Escape') this.close(true);
        else if (event.key === 'Tab') this.trapTab(event);
      });
      const wide = this.win.matchMedia ? this.win.matchMedia('(min-width: 801px)') : null;
      if (wide && wide.addEventListener) wide.addEventListener('change', (e) => { if (e.matches) this.close(false); });
      const current = this.nav.querySelector('[aria-current="page"]');
      if (current && current.scrollIntoView) current.scrollIntoView({ block: 'nearest' });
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
      return `${this.layout.menuBar()}${this.layout.nav(pageId)}<div class="nav-overlay" data-nav-close></div><div class="site-content">${this.layout.header()}<main class="wrap">${body}${this.layout.pager(pageId)}</main>${this.layout.footer()}</div>`;
    }

    mount() {
      const pageId = this.doc.body.getAttribute('data-page') || 'overview';
      const app = this.doc.getElementById('app');
      app.innerHTML = this.render(pageId);
      const page = PAGES.find((p) => p.id === pageId);
      this.doc.title = `${page && page.id !== 'overview' ? page.title + ' · ' : ''}${this.layout.title()} · Empathy map`;
      new NavDrawer(this.doc, root).bind();
      const hash = (root.location && root.location.hash || '').slice(1);
      const target = hash && this.doc.getElementById(decodeURIComponent(hash));
      if (target && target.scrollIntoView) target.scrollIntoView();
    }
  }

  const store = new MapStore();
  root.EmpathyMap = store;
  root.EmpathySiteKit = { AREAS, PAGES, STAGES, VOICES, POST_FORMATS, LANDING_SECTIONS, CREDIT, MapStore, EmpathySite, LandingPage, Html };
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => new EmpathySite(store, root.document).mount());
  }
})(typeof window !== 'undefined' ? window : globalThis);
````
