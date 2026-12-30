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
.site-header { position: fixed; top: 0; left: 0; right: 0; z-index: 35; height: 56px; background: var(--paper); border-bottom: 1px solid var(--line); }
.brand { display: flex; flex-direction: column; text-decoration: none; }
.brand:hover { background: none; }
.brand-kicker { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.brand-name { font-family: var(--display); font-size: 24px; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; overflow-wrap: anywhere; }
.brand-sub { margin-top: 4px; color: var(--muted); font-size: 14px; overflow-wrap: anywhere; }
.header-inner { display: flex; align-items: center; gap: 16px; height: 100%; padding: 0 20px; }
.header-cta { flex: none; padding: 8px 16px; border-radius: 999px; background: var(--ink); color: #fff; font-size: 13px; font-weight: 700; text-decoration: none; white-space: nowrap; }
.header-cta:hover { background: var(--ink-2); }
.site-wordmark { font-family: "Archivo", "Arial Black", "Helvetica Neue", Arial, system-ui, sans-serif; font-size: 22px; font-weight: 800; letter-spacing: -.045em; }
.top-menu { display: flex; align-items: center; justify-content: safe center; flex: 1 1 auto; gap: 4px; min-width: 0; overflow-x: auto; scrollbar-width: thin; }
.top-menu a { padding: 6px 7px; border-radius: 6px; color: var(--ink-2); font-size: 11px; font-weight: 800; letter-spacing: .055em; text-decoration: none; text-transform: uppercase; white-space: nowrap; }
.top-menu a[aria-current="location"] { color: var(--ink); box-shadow: inset 0 -3px 0 var(--lime); }

/* Navigation: current-area pages on desktop; the Menu drawer adds all areas on narrow screens. */
.site-nav { position: fixed; top: 0; left: 0; bottom: 0; z-index: 30; width: 260px; height: 100vh; overflow-y: auto; overscroll-behavior: contain; background: var(--paper); border-right: 1px solid var(--line); padding: 16px 12px 28px; }
.site-content { margin-left: 260px; min-width: 0; }
.site-header ~ .site-nav { top: 56px; height: calc(100vh - 56px); }
.site-header ~ .site-content { padding-top: 56px; }
html { scroll-padding-top: 64px; }
.sidebar-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 0 10px 10px; }
.sidebar-title { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.nav-section-label { display: block; padding: 6px 10px 2px; color: var(--muted); font-size: 10px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.drawer-areas { display: none; }
.drawer-pages { border-top: 1px solid var(--line); margin-top: 8px; padding-top: 4px; }
.nav-close, .menu-toggle { font: inherit; font-size: 14px; font-weight: 700; color: var(--ink); background: var(--paper); border: 1px solid var(--line); border-radius: 999px; padding: 6px 14px; cursor: pointer; }
.nav-close:hover, .menu-toggle:hover { background: var(--lime-soft); }
.nav-close { display: none; }
.site-nav a { display: block; padding: 6px 10px; border-radius: 8px; font-size: 14px; line-height: 1.35; text-decoration: none; color: var(--ink-2); overflow-wrap: anywhere; }
.site-nav a:hover { background: var(--bg); }
.site-nav a.active, .site-nav a[aria-current="page"] { background: var(--ink); color: #fff; }
.nav-group { border-top: 1px solid var(--line); margin-top: 8px; padding-top: 4px; }
.nav-group > summary { display: flex; justify-content: space-between; padding: 8px 10px; border-radius: 8px; cursor: pointer; list-style: none; background: var(--bg); color: var(--muted); font-size: 10px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.nav-group > summary::-webkit-details-marker { display: none; }
.nav-group > summary::after { content: "+"; }
.nav-group[open] > summary { color: var(--ink); }
.nav-group[open] > summary::after { content: "\2212"; }
.nav-links { list-style: none; margin: 2px 0 6px; padding: 0; }
.post-card .post-text { margin-top: 10px; }
.post-card .post-text p { margin: 0 0 10px; white-space: pre-wrap; }
.post-outline { margin-top: 10px; font-size: 14px; }
.post-outline summary { cursor: pointer; font-weight: 700; }
.post-outline li { margin: 4px 0; }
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
.email-body { white-space: pre-line; }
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
blockquote:not(.has-outer-quotes)::before { content: "\201C"; }
blockquote:not(.has-outer-quotes)::after { content: "\201D"; }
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
  html { scroll-padding-top: 52px; }
  .site-content { margin-left: 0; }
  .site-header { position: static; height: auto; }
  .header-inner { height: auto; min-height: 56px; flex-wrap: wrap; justify-content: space-between; gap: 0 8px; padding: 6px 12px; }
  .top-menu { display: flex; order: 3; flex: 1 0 100%; justify-content: flex-start; min-width: 0; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: thin; padding: 2px 0 4px; }
  .site-header ~ .site-content { padding-top: 0; }
  .menu-bar { display: flex; align-items: center; gap: 12px; position: sticky; top: 0; z-index: 20; background: var(--paper); border-bottom: 1px solid var(--line); padding: 8px 16px; }
  .menu-title { font-weight: 700; font-size: 15px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .site-header ~ .site-nav, .site-nav { top: 0; height: 100vh; z-index: 40; width: min(300px, 86vw); transform: translateX(-100%); visibility: hidden; transition: transform .2s ease, visibility .2s; box-shadow: 0 0 0 1px var(--line); }
  body.nav-open .site-nav { transform: none; visibility: visible; }
  .drawer-areas { display: block; }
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
.voice-data { background: #eff6ff; color: #1e3a8a; }

/* Customer avatar (av-01): likelihood chips, at-a-glance summary, jump list, overview card */
.likelihood { display: inline-block; border-radius: 6px; padding: 1px 8px; font-size: 12px; font-weight: 700; line-height: 1.5; border: 1px solid var(--line); }
.likelihood-high { background: var(--ink); color: var(--lime); border-color: var(--ink); }
.likelihood-medium { background: var(--lime-soft); color: var(--ink); border-color: #dcef9c; }
.likelihood-low { background: var(--bg); color: var(--muted); }
.avatar-glance { border-left: 4px solid var(--lime); }
.glance-tags { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.avatar-glance .field-label a.label { text-decoration: none; }
.avatar-toc { margin: 16px 0 4px; }
.avatar-toc-links { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.avatar-toc-links a { font-size: 13px; font-weight: 600; text-decoration: none; background: var(--paper); border: 1px solid var(--line); border-radius: 999px; padding: 3px 11px; color: var(--ink-2); }
.avatar-toc-links a:hover { border-color: var(--ink); background: var(--lime-soft); color: var(--ink); }
.avatar-section { scroll-margin-top: 16px; }
.overview-avatar { border-left: 4px solid var(--lime); }
.overview-avatar h2 a { text-decoration-thickness: 3px; }
.overview-avatar .area-summary { margin-bottom: 12px; }

/* Three perspectives on research pages: what the owner said, what the audience says, what competitors say, then the confirmation read */
.perspective { margin: 22px 0; }
.perspective > .section-head h2 { font-family: var(--display); }
.perspective-owner { border-left: 4px solid #0ea5e9; }
.perspective-competitors { border-left: 4px solid #a855f7; }
.confirmation-read { border-left: 4px solid var(--ink); }
.badge-owner { background: #e0f2fe; color: #075985; }
.owner-answers { margin-top: 10px; }
.owner-answers summary { cursor: pointer; font-weight: 700; font-size: 14px; }
.verdict { display: inline-block; margin-left: 8px; border-radius: 6px; padding: 1px 8px; font-size: 12px; font-weight: 700; background: var(--bg); border: 1px solid var(--line); }
.verdict-confirm, .verdict-match { background: var(--lime-soft); border-color: #dcef9c; }
.verdict-contradict, .verdict-miss { background: #ffedd5; color: #9a3412; border-color: #fed7aa; }
.badge-method, .badge-status { background: #ecfdf5; color: #065f46; }
.badge-posted { background: #ecfdf5; color: #065f46; } .badge-scheduled { background: #eff6ff; color: #1e40af; } .badge-skipped { background: #f3f4f6; color: #4b5563; }
.history-month > summary { cursor: pointer; } .history-month[open] > summary { margin-bottom: 12px; }
.post-meta { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 14px; color: var(--muted); margin-top: 8px; }
.social-section .card { margin-bottom: 14px; }
.data-table td.num { text-align: right; font-variant-numeric: tabular-nums; }
.tracker-log .blank-row td { height: 28px; }
.foot-links { display: flex; flex-wrap: wrap; gap: 6px 16px; width: 100%; font-size: 14px; }
.tracker-notice { background: var(--lime-soft); border: 1px solid #dcef9c; border-radius: var(--radius); padding: 12px 16px; margin: 0 0 18px; }
.tracker-notice p, .tl-body h3 { margin: 0; }
.tracker-notice .tracker-sheet { margin-top: 8px; font-weight: 600; }
.timeline { list-style: none; margin: 14px 0 0; padding: 0; }
.tl-step { position: relative; display: flex; gap: 14px; padding-bottom: 18px; }
.tl-step:not(:last-child)::before { content: ""; position: absolute; left: 14px; top: 34px; bottom: 0; width: 2px; background: var(--line); }
.tl-check { display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; }
.tl-num { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--ink); font-weight: 800; background: var(--paper); }
.tl-check:has(input:checked) .tl-num, .tl-done .tl-num { background: var(--lime); }
.tl-body { flex: 1; background: var(--paper); border: 1px solid var(--line); border-radius: var(--radius); padding: 10px 14px; }
.tl-body p { margin: 6px 0 0; }
.tl-meta { font-size: 14px; }
````

File: assets/site.js

````
/* Empathy Map local website. Works from file:// with no server, no network and no dependencies.
   Every page shell loads only assets/site.js; site.js loads core data, the optional request registry, then every registered data/<id>.js itself. */
(function (root) {
  'use strict';

  const STAGES = [
    'Totally Unaware',
    'Problem Aware',
    'Solution Aware',
    'Niche Aware',
    'Offer Aware'
  ];

  const VOICES = ['buyer', 'prospect', 'competitor', 'data'];

  const TOP_AREAS = [
    { id: 'av', title: 'Customer avatar' }
  ];

  const DATA_AREAS = [
    { id: 'bj', title: "Buyer's Journey" },
    { id: 'ca', title: 'Competitive Analysis' },
    { id: 'offer', title: 'Offer' },
    { id: 'copy', title: 'Marketing Copy' },
    { id: 'social', title: 'Social Media' }
  ];

  const AREAS = [
    { id: 'research', title: 'Research', groups: [['', 'overview'], ['Customer', 'av-01 bj-01'], ['Empathy map', 'bj-02 bj-03 bj-04 bj-05 bj-06 bj-07 bj-08 bj-13'], ['Spending', 'bj-09 bj-10 bj-11'], ['Market gap & USP', 'bj-12 bj-14'], ['Competitors', 'ca-01 ca-02 ca-03 ca-04 ca-05 ca-06 ca-07 ca-08']] },
    { id: 'general', title: 'General', pages: 'mc-mission mc-story mc-pitch mc-journey mc-cta'.split(' ') },
    { id: 'social', title: 'Social Media', groups: [['Strategy', 'sm-strategy sm-places'], ['Posts', 'sm-group-posts sm-profile-posts mc-posts'], ['Conversations', 'sm-scripts'], ['Planning', 'sm-calendar sm-tracker']] },
    { id: 'website', title: 'Website', pages: 'website-overview mc-landing business of-01 of-02 of-03 website-homepage'.split(' ') },
    { id: 'email', title: 'Email', groups: [['Overview', 'em-overview'], ['Drip sequence', 'em-drip'], ['Broadcasts', 'em-broadcasts']] },
    { id: 'ads', title: 'Ads', pages: ['mc-story-ads'] },
    { id: 'funnel', title: 'Funnel', pages: 'funnel-placeholder'.split(' ') }
  ].map((a) => {
    // Long areas are split into labelled sidebar groups; pages is the flat order used by the menu and pager.
    if (!a.groups) return a;
    const groups = a.groups.map(([title, ids]) => ({ title, pages: ids.split(' ') }));
    return { id: a.id, title: a.title, groups, pages: groups.flatMap((g) => g.pages) };
  });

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

  const PAGES = [
    { id: 'overview', area: '', file: 'index.html', dataFile: 'data/map.js', title: 'Overview', question: '' },
    { id: 'av-01', area: 'av', file: 'avatar.html', dataFile: 'data/av-01.js', title: 'Customer avatar', question: 'Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?' },
    { id: 'business', area: '', file: 'business.html', dataFile: 'data/business.js', title: 'Business', question: 'Who you are, how people reach you, and what you ask them to do.' },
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
    { id: 'mc-landing', area: 'copy', file: 'copy-landing.html', dataFile: 'data/mc-landing.js', title: 'Sales page', question: 'How does the page turn a visitor into a lead?' },
    { id: 'mc-posts', area: 'copy', file: 'copy-posts.html', dataFile: 'data/mc-posts.js', title: 'A week of posts', question: 'What seven posts, one per format, speak to them?' },
    { id: 'sm-strategy', area: 'social', file: 'social-strategy.html', dataFile: 'data/sm-strategy.js', title: 'Social strategy', question: 'How do we turn organic social into booked appointments?' },
    { id: 'sm-places', area: 'social', file: 'social-places.html', dataFile: 'data/sm-places.js', title: 'Where to post', question: 'Where does this audience already gather, and what does each place allow?' },
    { id: 'sm-group-posts', area: 'social', file: 'social-group-posts.html', dataFile: 'data/sm-group-posts.js', title: 'Group posts', question: 'Which booster and value posts earn trust in the groups?' },
    { id: 'sm-profile-posts', area: 'social', file: 'social-profile-posts.html', dataFile: 'data/sm-profile-posts.js', title: 'Profile posts', question: 'Which solution, results and offer posts go on your personal profile?' },
    { id: 'sm-scripts', area: 'social', file: 'social-scripts.html', dataFile: 'data/sm-scripts.js', title: 'DM and pre-call scripts', question: 'What do you say in messages, from friend request to booked call?' },
    { id: 'sm-calendar', area: 'social', file: 'social-calendar.html', dataFile: 'data/sm-calendar.js', title: 'Posting calendar', question: 'What do we post, where, and when?' },
    { id: 'sm-tracker', area: 'social', file: 'social-tracker.html', dataFile: 'data/sm-tracker.js', title: 'Prospecting tracker', question: 'Which posts and places book appointments?' },
    { id: 'website-overview', area: '', file: 'website.html', title: 'Website', summary: 'Build a customer-facing website from your sales page and business details. A homepage is coming in a later update.' },
    { id: 'website-homepage', area: '', file: 'homepage.html', title: 'Homepage', placeholder: true },
    { id: 'em-overview', area: 'email', file: 'email-overview.html', dataFile: 'data/em-overview.js', title: 'Email overview', question: 'How do the drip sequence and the broadcasts work together?' },
    { id: 'em-drip', area: 'email', file: 'drip-emails.html', dataFile: 'data/em-drip.js', title: 'Drip sequence', question: 'Which 5 emails move a new subscriber from Problem Aware to Offer Aware?' },
    { id: 'em-broadcasts', area: 'email', file: 'broadcast-emails.html', dataFile: 'data/em-broadcasts.js', title: 'Broadcasts', question: 'Which one-off emails keep the whole list warm and buying?' },
    { id: 'funnel-placeholder', area: '', file: 'funnel.html', title: 'Coming later', placeholder: true, placeholderText: 'Coming later' },
  ];

  // Social Media area: the post kinds each post page holds, group statuses, and the counts the tracker keeps.
  // sm-strategy, sm-calendar and sm-tracker are the method (source "method"), not evidence.
  const SOCIAL = {
    kinds: { 'sm-group-posts': ['booster', 'value'], 'sm-profile-posts': ['solution', 'results', 'offer'], 'sm-scripts': ['friend-request', 'dm-opener', 'booking', 'pre-call'] },
    labels: { booster: 'Booster', value: 'Value', solution: 'Solution', results: 'Results', offer: 'Offer', 'friend-request': 'Friend request', 'dm-opener': 'DM opener', booking: 'Booking reply', 'pre-call': 'Pre-call message', replies: 'Helpful replies' },
    statuses: ['Active posting', 'Active commenting', 'Watch only', 'Archived'],
    counts: [['comments', 'Comments'], ['friendRequests', 'Friend requests'], ['dms', 'DMs'], ['appointments', 'Appointments']],
    // A calendar entry's status: scheduled until the user reports it posted or skipped. Entries are never deleted.
    postStatus: { scheduled: 'Scheduled', posted: 'Posted', skipped: 'Skipped' },
    methodPages: ['sm-strategy', 'sm-calendar', 'sm-tracker'],
    // The sm-strategy cover timeline, in order; data/sm-strategy.js plan.steps holds each step's how-to and tick.
    plan: [
      ['S1', 'Join groups that have your audience', 'sm-places'],
      ['S2', 'Post in each group daily: value and booster posts', 'sm-group-posts'],
      ['S3', 'Make connections: friend requests and follows, up to 100 a day', 'sm-scripts', 'friend-request'],
      ['S4', 'Post on your personal profile 1 to 2 times a day: solution, results and offer posts', 'sm-profile-posts'],
      ['S5', 'Start 10 to 20 new Messenger conversations a day, only with people you have friended', 'sm-scripts', 'dm-opener'],
      ['S6', 'In those conversations, find what they are dealing with, suggest a time to talk, and book the call yourself', 'sm-scripts', 'booking'],
      ['S7', 'After booking, send them your landing page video before the call', 'sm-scripts', 'pre-call']
    ]
  };

  // Generated-site links only (footer, tracker notice, Google Sheets tracker copy).
  const SITE_LINKS = {
    offer: { href: 'https://free-ai-employee.praxeic.com/', text: 'Get your free AI employee' },
    footer: [['Support', 'https://praxeic.com/support/'], ['Contact', 'https://praxeic.com/contact/'], ['Privacy Policy', 'https://praxeic.com/privacy/']],
    header: ['Get support', 'https://praxeic.com/services/?utm_source=marketing_site'],
    sheet: { href: 'https://docs.google.com/spreadsheets/d/1nRQ_4IPkNxO33dSKGJqeDk9XjnJXIv_OgopoSzWfsc0/copy', label: 'Get the Google Sheets tracker:', text: 'Make your own copy' },
    notice: 'Fill in this tracker to track your social media marketing progress. Want a free AI employee to help fill it in and keep you on a regular cadence of posts?'
  };

  const DATA_FILES = ['data/map.js', 'data/marketing.js', 'data/owner.js', 'data/business.js'];

  const BUSINESS_FIELDS = [
    { key: 'name', label: 'Business name' },
    { key: 'website', label: 'Website', type: 'url' },
    { key: 'phone', label: 'Phone', type: 'tel' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'contact', label: 'Other ways to reach you' },
    { key: 'address', label: 'Address' },
    { key: 'city', label: 'Town or city' },
    { key: 'serviceArea', label: 'Service area' },
    { key: 'hours', label: 'Hours' },
    { key: 'license', label: 'License or qualifications' },
    { key: 'ownerName', label: 'Your name' },
    { key: 'ownerTitle', label: 'Your title' },
    { key: 'offerName', label: 'Offer name' },
    { key: 'offerPrice', label: 'Offer price' },
    { key: 'guarantee', label: 'Guarantee' },
    { key: 'cta', label: 'Primary call to action' },
    { key: 'landingUrl', label: 'Landing page', type: 'url' },
    { key: 'bookingUrl', label: 'Appointment or booking page', type: 'url' },
    { key: 'social', label: 'Social profiles', type: 'links' },
    { key: 'logo', label: 'Logo', type: 'path' },
    { key: 'photo', label: 'Photo of you', type: 'path' }
  ];

  const OWNER_KEYS = ['audience', 'know', 'target', 'websites', 'offer', 'obstacle', 'desire'];
  const PERSPECTIVE_AREAS = ['av', 'bj'];
  const VERDICTS = {
    competitors: { confirm: 'Competitors confirm it', contradict: 'Competitors contradict it', mixed: 'Mixed', silent: 'Competitors are silent' },
    owner: { match: 'Your view matches', partial: 'Your view partly matches', miss: 'Your view misses', 'not-said': 'You did not say' }
  };

  // "tags" are the exact item tags a list must hold, one item each; "labels" are the exact field labels in order.
  const LIKELIHOODS = ['high', 'medium', 'low'];
  const AVATAR_SECTIONS = [
    { heading: 'Demographics', type: 'fields', labels: ['Age', 'Gender', 'Household', 'Education', 'Role'] },
    { heading: 'Geographics', type: 'fields', labels: ['Where', 'Setting', 'Local factors'] },
    { heading: 'Psychographics', type: 'fields', labels: ['Values', 'Beliefs', 'Fears', 'Identity', 'Confidence doing it alone'] },
    { heading: 'Personality (DISC)', type: 'list', tags: ['D', 'I', 'S', 'C'] },
    { heading: 'How they talk and decide', type: 'fields', labels: ['How they talk', 'How they decide'] },
    { heading: 'Financial picture', type: 'fields', labels: ['Gross', 'After payroll or tax', 'After bills', 'Typical budget for this purchase', 'How they pay'] },
    { heading: 'Money situation', type: 'list', tags: ['struggling', 'tight', 'comfortable', 'wealthy'] },
    { heading: 'Time situation', type: 'list', tags: ['buried', 'stretched', 'has room'] },
    { heading: 'Where the money sits', type: 'list', tags: ['cash', 'earmarked', 'credit card', '401k', 'HELOC', 'loan'] },
    { heading: 'Who else decides', type: 'list', tags: ['solo', 'spouse or partner', 'co-founder or business partner', 'exec team or board', 'finance controller'] },
    { heading: 'Likely objections', type: 'list', tags: ['Time', 'Finance', 'Decision power', 'Trust'] },
    { heading: 'Likely trust walls', type: 'list', tags: ['seller', 'company', 'product works', 'works for me', 'price or value', 'past burn', 'support', 'risk', 'self'] },
    { heading: 'A to B', type: 'fields', labels: ['A: where they are now', 'B: where they want to be', 'The gap as they say it', 'The gap as it really is'] },
    { heading: 'Buying behaviour', type: 'fields', labels: ['How they research', 'Buying cycle', 'What triggers a purchase', 'What makes them walk away'] },
    { heading: 'Current alternatives they trust', type: 'list', minItems: 1 },
    { heading: 'Media and channels', type: 'fields', labels: ['Where they talk', 'What they read, watch or listen to', 'Who they trust for advice'] },
    { heading: 'Day in the life', type: 'steps', minItems: 3 },
    { heading: 'Industry avatar', type: 'fields', labels: ['Industry size', 'Typical revenue', 'Typical margins', 'Seasonality', 'Regulation and licensing', 'Tech adoption', 'Trends and threats', 'Typical team size', 'Buying cycle'],
      household: { type: 'text' } }
  ];

  const CREDIT = {
    href: 'https://praxeic.com/',
    text: "Made with Read Your Customers' Minds by Praxeic"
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
      const text = v === 'data' ? 'Public data' : `${v.charAt(0).toUpperCase()}${v.slice(1)} voice`;
      return `<span class="voice voice-${v}">${text}</span>`;
    }

    static likelihood(value) {
      const v = String(value || '').trim().toLowerCase();
      if (!LIKELIHOODS.includes(v)) return '';
      return `<span class="likelihood likelihood-${v}">Likely: ${v}</span>`;
    }

    static verdict(kind, value) {
      const v = String(value || '').trim();
      const label = VERDICTS[kind] && VERDICTS[kind][v];
      return label ? `<span class="verdict verdict-${v}">${label}</span>` : '';
    }

    static badge(flag) {
      const value = String(flag || '').trim();
      if (!value) return '';
      const cls = Html.slug(value);
      return `<span class="badge badge-${Html.esc(cls)}">${Html.esc(value)}</span>`;
    }
  }

  class BusinessInfo {
    // Short placeholders (lowercase, no brackets) that a business field fills on the sales page.
    static FILLS = {
      'company': 'name', 'your business': 'name', 'your business name': 'name', 'your name': 'ownerName', 'your title': 'ownerTitle',
      'your city': 'city', 'your price': 'offerPrice', 'your guarantee': 'guarantee', 'your phone': 'phone', 'your email': 'email',
      'your website': 'website', 'your hours': 'hours', 'your service area': 'serviceArea', 'your qualifications': 'license',
      'your offer': 'offerName', 'your booking link': 'bookingUrl'
    };

    constructor(data) {
      this.data = data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    }

    /** Ready mode: a business.js with a name was saved, so the sales page carries no placeholders. */
    ready() { return Boolean(this.get('name')); }

    get(key) {
      const v = this.data[key];
      return typeof v === 'string' ? v.trim() : '';
    }

    social() {
      return (Array.isArray(this.data.social) ? this.data.social : [])
        .filter((s) => s && typeof s === 'object' && Html.safeUrl(s.url))
        .map((s) => ({ label: String(s.label || Html.hostOf(s.url)).trim(), url: Html.safeUrl(s.url) }));
    }

    url(key) { return Html.safeUrl(this.get(key)); }

    /** A local image path (no scheme, no leading slash, no ".."), or ''. */
    path(key) {
      const v = this.get(key);
      return v && !/^[a-z][a-z0-9+.-]*:|^\/|(?:^|\/)\.\.(?:\/|$)/i.test(v) ? v : '';
    }

    tel() {
      const digits = this.get('phone').replace(/[^0-9+]/g, '');
      return digits.replace(/\D/g, '').length >= 3 ? `tel:${digits}` : '';
    }

    mailto() {
      return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(this.get('email')) ? `mailto:${this.get('email')}` : '';
    }

    /** Where every "YES!" button goes: the booking page, else the landing page, else the contact block. */
    actionHref() { return this.url('bookingUrl') || this.url('landingUrl') || '#get-started'; }

    hasChannel() { return Boolean(this.url('bookingUrl') || this.url('landingUrl') || this.tel() || this.mailto()); }

    /** Fills known short placeholders, drops any left over, and tidies the spacing they leave behind. */
    fill(text) {
      const filled = String(text == null ? '' : text).replace(/\[([^\[\]]+)\]/g, (all, inner) => {
        const key = BusinessInfo.FILLS[inner.trim().toLowerCase()];
        return key ? this.get(key) : '';
      });
      return filled.replace(/[ \t]+([.,;:!?])/g, '$1').replace(/[ \t]{2,}/g, ' ').replace(/^[ \t,;:]+|[ \t,;]+$/gm, '').trim();
    }
  }

  /** Validates and merges request-specific research areas without changing the core site registry. */
  class SpecialRequests {
    constructor(areas, pages) {
      this.areas = areas;
      this.pages = pages;
      this.baseAreas = areas.slice();
      this.basePages = pages.slice();
    }

    slug(value) {
      const normalized = String(value == null ? '' : value).toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24).replace(/-+$/g, '');
      return normalized || 'request';
    }

    label(value) {
      const words = String(value == null ? '' : value).replace(/[^\p{L}\p{N}'’&+\-]+/gu, ' ').trim().split(/\s+/).filter(Boolean);
      if (!words.length) return 'Request';
      const full = words.join(' ');
      if (full.length <= 16) return full;
      const limit = 15;
      let short = '';
      for (const word of words) {
        const next = short ? `${short} ${word}` : word;
        if (next.length <= limit) short = next;
        else {
          if (!short) short = word.slice(0, limit);
          break;
        }
      }
      return `${short.replace(/\s+$/g, '')}…`;
    }

    groupsFor(entry, pageIds) {
      const allowed = new Set(pageIds);
      const grouped = new Set();
      const groups = (Array.isArray(entry.groups) ? entry.groups : []).map((group) => {
        const title = Array.isArray(group) ? group[0] : group && group.title;
        const rawPages = Array.isArray(group) ? group[1] : group && group.pages;
        const ids = (Array.isArray(rawPages) ? rawPages : String(rawPages || '').split(/\s+/))
          .map((id) => String(id || '').trim()).filter((id) => allowed.has(id) && !grouped.has(id));
        ids.forEach((id) => grouped.add(id));
        return { title: String(title || ''), pages: ids };
      }).filter((group) => group.pages.length);
      const ungrouped = pageIds.filter((id) => !grouped.has(id));
      if (ungrouped.length) groups.push({ title: groups.length ? 'More' : '', pages: ungrouped });
      return groups;
    }

    register(entries) {
      const ordered = (Array.isArray(entries) ? entries : []).map((entry, index) => ({ entry, index }))
        .sort((a, b) => Number(a.entry && a.entry.order || 0) - Number(b.entry && b.entry.order || 0) || a.index - b.index);
      const areas = this.baseAreas.slice();
      const pages = this.basePages.slice();
      const areaIds = new Set(areas.map((area) => area.id));
      const pageIds = new Set(pages.map((page) => page.id));
      const files = new Set(pages.map((page) => page.file));
      const dataFiles = new Set(pages.map((page) => page.dataFile).filter(Boolean));
      const slugs = new Set();
      const requests = [];

      for (const { entry } of ordered) {
        if (!entry || typeof entry !== 'object') continue;
        const name = String(entry.name || '').trim() || 'Request';
        const order = Number(entry.order);
        const slug = this.slug(entry.slug || name);
        const areaId = `rq-${slug}`;
        const rawPages = Array.isArray(entry.pages) ? entry.pages : [];
        const nextPageIds = rawPages.map((page) => page && String(page.id || '')).filter(Boolean);
        if (!Number.isInteger(order) || order < 1 || rawPages.length < 3 || rawPages.length > 7
          || slugs.has(slug) || areaIds.has(areaId) || nextPageIds.length !== rawPages.length) continue;
        const localIds = new Set();
        const localFiles = new Set();
        const localDataFiles = new Set();
        const cleanPages = [];
        let invalid = false;
        for (const page of rawPages) {
          const id = String(page.id || '');
          const file = String(page.file || '');
          const dataFile = String(page.dataFile || '');
          const pagePrefix = `rq-${slug}-`;
          if (!id.startsWith(pagePrefix) || !/^\d{2}$/.test(id.slice(pagePrefix.length))
            || !new RegExp(`^${pagePrefix}[0-9]{2}-[a-z0-9-]+\\.html$`).test(file)
            || dataFile !== `data/${id}.js` || pageIds.has(id) || files.has(file) || dataFiles.has(dataFile)
            || localIds.has(id) || localFiles.has(file) || localDataFiles.has(dataFile)) {
            invalid = true;
            break;
          }
          localIds.add(id);
          localFiles.add(file);
          localDataFiles.add(dataFile);
          cleanPages.push({ id, area: areaId, file, dataFile, title: String(page.title || id), question: String(page.question || '') });
        }
        if (invalid) continue;
        const groups = this.groupsFor(entry, nextPageIds);
        const title = this.label(entry.label || name);
        const area = { id: areaId, title, titleText: name, special: true, groups, pages: groups.flatMap((group) => group.pages) };
        if (!area.pages.length || area.pages.length !== cleanPages.length) continue;
        areas.splice(areas.findIndex((item) => item.id === 'research') + 1 + requests.length, 0, area);
        pages.push(...cleanPages);
        areaIds.add(areaId);
        cleanPages.forEach((page) => { pageIds.add(page.id); files.add(page.file); dataFiles.add(page.dataFile); });
        slugs.add(slug);
        requests.push({ slug, name, label: title, order, built: String(entry.built || ''), areaId, pages: cleanPages });
      }

      this.areas.splice(0, this.areas.length, ...areas);
      this.pages.splice(0, this.pages.length, ...pages);
      this.entries = requests;
      return requests;
    }
  }

  class MapStore {
    constructor() {
      this.overviewData = {};
      this.marketingData = {};
      this.ownerData = {};
      this.businessData = {};
      this.pages = {};
      this.specialRequests = new SpecialRequests(AREAS, PAGES);
    }

    business(data) {
      this.businessData = data && typeof data === 'object' ? data : {};
    }

    businessInfo() {
      return new BusinessInfo(this.businessData);
    }

    owner(data) {
      this.ownerData = data && typeof data === 'object' ? data : {};
    }

    ownerAnswer(key) {
      const list = Array.isArray(this.ownerData.answers) ? this.ownerData.answers : [];
      return list.find((a) => a && a.key === String(key)) || null;
    }

    overview(data) {
      this.overviewData = data && typeof data === 'object' ? data : {};
    }

    marketing(data) {
      this.marketingData = data && typeof data === 'object' ? data : {};
    }

    requests(data) {
      this.specialRequests.register(data);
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
      return AREAS.find((a) => a.special && a.id === String(areaId)) || DATA_AREAS.find((a) => a.id === String(areaId)) || TOP_AREAS.find((a) => a.id === String(areaId)) || null;
    }

    commandFor(areaId) {
      return (areaId === 'av' || areaId === 'bj' || areaId === 'ca' || String(areaId || '').startsWith('rq-')) ? '/marketing-research' : '/marketing';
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
      return Html.text(text).replace(/\b((?:av|bj|ca|of|mc)-[a-z0-9-]+|rq-[a-z0-9-]+-\d{2})\s+(Q\d{1,3})\b/g, (all, pageId, qid) => {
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
      const text = String(q.text || '');
      const hasOuterQuotes = /^\s*(?:"|“)[\s\S]*(?:"|”)\s*$/u.test(text);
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
  <blockquote${hasOuterQuotes ? ' class="has-outer-quotes"' : ''}>${Html.esc(text)}</blockquote>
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
        const emptyText = String(pageId || '').startsWith('rq-') ? 'Not enough evidence yet: no quotes are attached to this page.' : 'No quotes attached yet.';
        sections.push(`<section class="card evidence-empty"><h2>The evidence</h2><p class="muted">${emptyText}</p></section>`);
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
        const likely = Html.likelihood(raw.likelihood);
        const head = (tag || likely || badge) ? `<div class="list-item-head">${tag}${likely}${badge}</div>` : '';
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

    pagesForArea(areaId) {
      const area = AREAS.find((item) => item.id === areaId);
      return area ? area.pages.map((id) => PAGES.find((page) => page.id === id)).filter(Boolean) : [];
    }

    sitePages() {
      return AREAS.flatMap((area) => this.pagesForArea(area.id));
    }

    title() {
      const o = this.store.overviewData || {};
      const m = this.store.marketingData || {};
      if (o.audience && o.audience !== 'Your audience') return o.audience;
      return m.business || m.audience || o.audience || o.business || 'Empathy map';
    }

    homeTitle() {
      const name = this.store.businessInfo().get('name');
      return name ? `${name} Audience` : 'Your Audience';
    }

    navAreaFor(pageId) {
      const area = AREAS.find((item) => item.pages.includes(pageId));
      return area ? area.id : AREAS[0].id;
    }

    areaLink(area, currentArea) {
      const page = this.pagesForArea(area.id)[0];
      if (!page) return '';
      const active = area.id === currentArea;
      const title = area.titleText ? ` title="${Html.esc(area.titleText)}"` : '';
      return `<a href="${page.file}"${active ? ' class="active" aria-current="location"' : ''}${title}>${Html.esc(area.title)}</a>`;
    }

    topMenu(currentArea) {
      const links = AREAS.map((area) => this.areaLink(area, currentArea)).join('');
      return `<nav class="top-menu" aria-label="Site areas">${links}</nav>`;
    }

    header(pageId) {
      const [text, href] = SITE_LINKS.header;
      return `<header class="site-header"><div class="header-inner">
  <a class="brand" href="index.html" aria-label="Overview"><span class="px-wordmark site-wordmark">praxe<span class="px-i">ı</span>c</span></a>
  ${this.topMenu(this.navAreaFor(pageId))}
  <a class="header-cta" href="${href}" target="_blank" rel="noopener">${text}</a>
</div></header>`;
    }

    navLink(page, current) {
      const cls = page.id === current ? ' class="active" aria-current="page"' : '';
      return `<a href="${page.file}"${cls}>${Html.esc(page.title)}</a>`;
    }

    /** The desktop sidebar lists only this page's area; the mobile drawer adds all area links above it. */
    nav(current) {
      const currentAreaId = this.navAreaFor(current);
      const currentArea = AREAS.find((area) => area.id === currentAreaId) || AREAS[0];
      const areaLinks = AREAS.map((area) => `<li>${this.areaLink(area, currentAreaId)}</li>`).join('');
      const links = (ids) => `<ul class="nav-links">${ids.map((id) => PAGES.find((p) => p.id === id)).filter(Boolean).map((p) => `<li>${this.navLink(p, current)}</li>`).join('')}</ul>`;
      const pageLinks = (currentArea.groups || [{ title: '', pages: currentArea.pages }]).map((g) => g.title
        ? `<details class="nav-group"${g.pages.includes(current) ? ' open' : ''}><summary>${Html.esc(g.title)}</summary>${links(g.pages)}</details>`
        : links(g.pages)).join('');
      return `<nav class="site-nav" id="site-nav" aria-label="Site navigation">
  <div class="sidebar-head"><span class="sidebar-title">${Html.esc(currentArea.title)}</span><button type="button" class="nav-close" data-nav-close aria-label="Close menu">Close</button></div>
  <section class="drawer-areas" aria-label="Site areas"><span class="nav-section-label">Areas</span><ul class="nav-links">${areaLinks}</ul></section>
  <section class="drawer-pages" aria-label="${Html.esc(currentArea.title)} pages">${pageLinks}</section>
</nav>`;
    }

    /** Top bar shown only on narrow screens; its Menu button opens the sidebar as a drawer. */
    menuBar() {
      return `<div class="menu-bar"><button type="button" class="menu-toggle" aria-controls="site-nav" aria-expanded="false">Menu</button><span class="menu-title">${Html.esc(this.title())}</span></div>`;
    }

    pager(current) {
      const pages = this.sitePages();
      const i = pages.findIndex((p) => p.id === current);
      if (i === -1) return '';
      const prev = pages[i - 1];
      const next = pages[i + 1];
      const left = prev ? `<a href="${prev.file}">← ${Html.esc(prev.title)}</a>` : '<span></span>';
      const right = next ? `<a href="${next.file}">${Html.esc(next.title)} →</a>` : '<span></span>';
      return `<div class="pager">${left}${right}</div>`;
    }

    footer() {
      return `<footer class="foot"><div class="wrap">
  <span class="made"><span class="px-wordmark" aria-label="Praxeic">praxe<span class="px-i">ı</span>c</span> Made by Praxeic</span>
  <a class="credit" href="${CREDIT.href}" target="_blank" rel="noopener">${Html.esc(CREDIT.text)}</a>
  <nav class="foot-links" aria-label="Praxeic">${[[SITE_LINKS.offer.text, SITE_LINKS.offer.href], ...SITE_LINKS.footer].map((l) => `<a href="${l[1]}" target="_blank" rel="noopener">${Html.esc(l[0])}</a>`).join('')}</nav>
</div></footer>`;
    }
  }

  class PageRenderer {
    constructor(store, layout) {
      this.store = store;
      this.layout = layout;
      this.text = new TextRenderer(store);
      this.quotes = new QuoteRenderer(store);
      this.blocks = new BlockRenderer(store, this.text);
    }

    render(id) {
      const page = this.store.pageMeta(id);
      if (page && page.placeholder) return this.placeholderPage(page);
      if (page && page.summary) return this.summaryPage(page);
      if (id === 'overview') return this.overview();
      if (id === 'business') return this.businessPage();
      return this.contentPage(id);
    }

    placeholderPage(page) {
      const area = AREAS.find((item) => item.pages.includes(page.id)) || AREAS[0];
      return `<section class="hero"><div class="kicker">${Html.esc(area.title)}</div><h1>${Html.esc(page.title)}</h1></section>
<section class="card placeholder-card"><p class="muted">${Html.esc(page.placeholderText || 'Coming in the next update')}</p></section>`;
    }

    summaryPage(page) {
      const area = AREAS.find((item) => item.pages.includes(page.id)) || AREAS[0];
      const links = area.pages.map((id) => PAGES.find((item) => item.id === id)).filter((item) => item && item.id !== page.id)
        .map((item) => `<li><a href="${item.file}">${Html.esc(item.title)}</a></li>`).join('');
      return `<section class="hero"><div class="kicker">${Html.esc(area.title)}</div><h1>${Html.esc(page.title)}</h1><p class="lead">${Html.esc(page.summary)}</p></section>
<section class="card"><div class="section-head"><h2>Website pages</h2></div><ul>${links}</ul></section>`;
    }

    /** One business fact as a field row: links for URLs, tel: and mailto:, plain text otherwise. */
    businessValue(info, f) {
      if (f.type === 'links') {
        return info.social().map((s) => `<a href="${Html.esc(s.url)}" target="_blank" rel="noopener">${Html.esc(s.label)}</a>`).join(' · ');
      }
      const v = info.get(f.key);
      if (!v) return '';
      const href = f.type === 'url' ? info.url(f.key) : (f.type === 'tel' ? info.tel() : (f.type === 'email' ? info.mailto() : ''));
      if (!href) return f.type === 'path' ? `<code>${Html.esc(v)}</code>` : Html.esc(v);
      return `<a href="${Html.esc(href)}"${f.type === 'url' ? ' target="_blank" rel="noopener"' : ''}>${Html.esc(v)}</a>`;
    }

    /** The Business page: every field from data/business.js, labelled as the owner's statements. */
    businessPage() {
      const info = this.store.businessInfo();
      const d = info.data;
      const skipped = new Set(Array.isArray(d.skipped) ? d.skipped : []);
      const page = this.store.pageMeta('business');
      const hero = `<section class="hero">
  <div class="kicker">Business${d.updated ? ` · Updated ${Html.esc(d.updated)}` : ''}</div>
  <h1>${Html.esc(info.get('name') || page.title)}</h1>
  <p class="page-question">${Html.esc(page.question)}</p>
</section>`;
      if (!info.ready()) {
        return `${hero}
<section class="card not-built"><p class="muted">Not built yet. Run <code>/marketing</code>: it saves your business details here from the owner interview and asks once for anything missing.</p></section>`;
      }
      const rows = BUSINESS_FIELDS.map((f) => {
        const value = this.businessValue(info, f);
        const shown = value || `<span class="muted">${skipped.has(f.key) ? 'Skipped' : 'Not given yet'}</span>`;
        return `<div class="field-row"><div class="field-label"><span class="label">${Html.esc(f.label)}</span></div><div class="field-value">${shown}</div></div>`;
      }).join('\n');
      return `${hero}
<section class="card perspective-owner" id="business-details">
  <div class="section-head"><h2>Your business details</h2><span class="badge badge-owner">Your statements, not evidence</span></div>
  ${d.note ? `<p class="muted">${Html.esc(d.note)}</p>` : ''}
  <p>The sales page, the copy and the posts use these details as you gave them. Change a detail here (in <code>data/business.js</code>) and rebuild <code>landing.html</code> to update the sales page.</p>
  <div class="fields-list">${rows}</div>
</section>`;
    }

    /** Copy pages: the contact details and call to action the copy uses, straight from data/business.js. */
    businessStrip() {
      const info = this.store.businessInfo();
      if (!info.ready()) {
        return '<section class="card business-strip"><p class="muted">No business details yet, so this copy may still hold placeholders. Run <code>/marketing</code> to add them on the <a href="business.html">Business</a> page.</p></section>';
      }
      const keys = ['cta', 'bookingUrl', 'landingUrl', 'phone', 'email', 'website'];
      const rows = BUSINESS_FIELDS.filter((f) => keys.includes(f.key)).map((f) => {
        const value = this.businessValue(info, f);
        return value ? `<span><b>${Html.esc(f.label)}</b> ${value}</span>` : '';
      }).filter(Boolean).join('');
      return `<section class="card business-strip" aria-label="Business details used in this copy">
  <div class="statement-meta"><span class="label">Your details in this copy</span><span class="badge badge-owner">Your statements</span></div>
  <div class="stats">${rows || '<span class="muted">No contact details given</span>'}</div>
  <p class="muted"><a href="business.html">Edit on the Business page →</a></p>
</section>`;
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
      const audience = o.audience || m.audience || business || 'Empathy map';
      const pills = [];
      if (business) pills.push(`<span><b>Business</b> ${Html.esc(business)}</span>`);
      if (industry) pills.push(`<span><b>Industry</b> ${Html.esc(industry)}</span>`);
      if (offer) pills.push(`<span><b>Offer</b> ${Html.esc(offer)}</span>`);
      pills.push(`<span><b>${builtCount}</b> of ${contentPages.length} pages built</span>`);
      if (totalQuotes.length) {
        pills.push(`<span><b>${totalQuotes.length}</b> ${totalQuotes.length === 1 ? 'quote' : 'quotes'}</span>`);
      }

      const avatarBlock = this.overviewAvatar();
      const researchCount = DATA_AREAS.filter((area) => area.id === 'av' || area.id === 'bj' || area.id === 'ca').length;
      const overviewAreas = DATA_AREAS.slice(0, researchCount).concat(AREAS.filter((area) => area.special), DATA_AREAS.slice(researchCount));
      const areaBlocks = overviewAreas.map((area) => {
        const areaPages = PAGES.filter((p) => p.area === area.id);
        const areaBuilt = areaPages.filter((p) => Boolean(this.store.getPage(p.id))).length;
        const oneLiner = area.special ? `Special research request: ${area.titleText}` : this.store.areaSummary(area.id);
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
  <h1>${Html.esc(this.layout.homeTitle())}</h1>
  <p class="page-question">${Html.esc(audience)}</p>
  ${o.intro ? `<p class="lead">${this.text.inline(o.intro)}</p>` : ''}
  <div class="stats">${pills.join('')}</div>
</section>
${avatarBlock}
${areaBlocks}
${method}
${gaps}`;
    }

    /** Overview card for the Customer avatar: its main statement and a link, or how to build it. */
    overviewAvatar() {
      return PAGES.filter((p) => TOP_AREAS.some((a) => a.id === p.area)).map((p) => {
        const data = this.store.getPage(p.id);
        const stmt = data && data.statement && typeof data.statement === 'object' ? data.statement : null;
        const body = stmt && stmt.text
          ? `<p class="area-summary"><span class="overview-stmt">${this.text.inline(stmt.text)}</span> ${Html.badge(stmt.flag)}</p>
  <a class="action-btn" href="${p.file}">Open the ${Html.esc(p.title.toLowerCase())} →</a>`
          : `<p class="muted">Not built yet — run <code>${Html.esc(this.store.commandFor(p.area))}</code></p>`;
        return `<section class="card overview-area overview-avatar" id="area-${Html.esc(p.area)}">
  <div class="section-head"><h2><a href="${p.file}">${Html.esc(p.title)}</a></h2><span class="muted">${Html.esc(p.question)}</span></div>
  ${body}
</section>`;
      }).join('\n');
    }

    avatarAnchor(heading) {
      return `av-${Html.slug(heading)}`;
    }

    avatarBody(data, pageId) {
      const blocks = Array.isArray(data.blocks) ? data.blocks.filter((b) => b && typeof b === 'object') : [];
      const type = String(data.audienceType || '').trim().toLowerCase();
      const typeLabel = type === 'household' ? 'Audience: households' : (type === 'business' ? 'Audience: businesses' : '');
      const glance = AVATAR_SECTIONS.filter((sec) => sec.tags).map((sec) => {
        const block = blocks.find((b) => b.type === sec.type && b.heading === sec.heading);
        const items = block && Array.isArray(block.items) ? block.items.filter((i) => i && typeof i === 'object') : [];
        const likely = items.filter((i) => String(i.likelihood || '').toLowerCase() === 'high');
        if (!likely.length) return '';
        return `<div class="field-row">
  <div class="field-label"><a class="label" href="#${this.avatarAnchor(sec.heading)}">${Html.esc(sec.heading)}</a></div>
  <div class="field-value glance-tags">${likely.map((i) => `<span class="tag">${Html.esc(i.tag || '')}</span>`).join('')}</div>
</div>`;
      }).filter(Boolean).join('\n');
      const glanceHtml = glance
        ? `<section class="card avatar-glance" aria-labelledby="glance-heading">
  <div class="section-head"><h2 id="glance-heading">Most likely, at a glance</h2>${typeLabel ? `<span class="tag">${Html.esc(typeLabel)}</span>` : ''}</div>
  <div class="fields-list">${glance}</div>
</section>`
        : '';
      const links = blocks.filter((b) => b.heading).map((b) => `<a href="#${this.avatarAnchor(b.heading)}">${Html.esc(b.heading)}</a>`).join('');
      const toc = links
        ? `<section class="avatar-toc" aria-label="On this page"><span class="label">On this page</span><div class="avatar-toc-links">${links}</div></section>`
        : '';
      const sections = blocks.map((b) => {
        const html = this.blocks.render(b, pageId);
        if (!html) return '';
        return b.heading ? `<div class="avatar-section" id="${this.avatarAnchor(b.heading)}">${html}</div>` : html;
      }).filter(Boolean).join('\n');
      return `${glanceHtml}\n${toc}\n${sections}`;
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
  <div><div class="label">Standalone sales page</div><p>Publishable single-column sales letter with inline styles, zero scripts, and zero external requests.</p></div>
  <a class="action-btn" href="landing.html">Open landing.html →</a>
</section>`
        : '';

      const exploreHtml = this.exploreSection(data.explore, page.id);
      const notesHtml = this.notesSection(data.notes);
      const social = page.area === 'social' ? new SocialRenderer(this.store, this.text) : null;
      const email = page.area === 'email' ? new EmailRenderer(this.text) : null;
      const head = `<section class="hero">
  <div class="kicker">${Html.esc(kicker)}</div>
  <h1>${Html.esc(page.title)}</h1>
  <p class="page-question">${Html.esc(page.question)}</p>
</section>
${page.id === 'sm-tracker' ? social.notice() : ''}
<section class="main-statement" aria-label="Main statement">
  <div class="statement-meta"><span class="label">Main statement</span>${Html.badge(stmtObj.flag)}${data.source === 'method' ? '<span class="badge badge-method">The method, not evidence</span>' : ''}</div>
  <p class="statement-text">${this.text.inline(stmtObj.text || '')}</p>
</section>`;

      // The avatar is read section by section, so its sections come before the evidence they cite.
      if (page.area === 'av') {
        return `${head}
${this.perspectives(data, page.id, `${this.avatarBody(data, page.id)}
${this.quotes.renderEvidence(page.id, data)}`)}
${exploreHtml}
${notesHtml}`;
      }
      if (PERSPECTIVE_AREAS.includes(page.area)) {
        return `${head}
${this.perspectives(data, page.id, `${this.quotes.renderEvidence(page.id, data)}
${this.blocks.renderAll(data.blocks, page.id)}`)}
${exploreHtml}
${notesHtml}`;
      }

      return `${head}
${page.id === 'sm-strategy' ? social.cover(data.plan || {}) : ''}
${page.area === 'copy' ? this.businessStrip() : ''}
${this.quotes.renderEvidence(page.id, data)}
${landingBar}
${page.id === 'mc-landing' ? this.landingChecklist(data.landing) : ''}
${page.id === 'mc-landing' ? this.landingTraceability(data.landing, page.id) : ''}
${this.blocks.renderAll(data.blocks, page.id)}
${page.id === 'mc-posts' ? this.postsSection(data.posts, page.id) : ''}
${social ? social.render(page.id, data) : ''}
${email ? email.render(page.id, data) : ''}
${exploreHtml}
${notesHtml}`;
    }

    perspectives(data, pageId, audienceHtml) {
      if (!data.ownerView && !data.competitorView && !data.confirmation) return audienceHtml;
      const notYet = (what) => `<p class="muted">Not added yet. Run <code>/marketing-research</code> to add ${what}.</p>`;
      const ov = data.ownerView && typeof data.ownerView === 'object' ? data.ownerView : null;
      const keys = ov && Array.isArray(ov.answerKeys) ? ov.answerKeys : [];
      const answers = keys.map((k) => this.store.ownerAnswer(k)).filter(Boolean).map((a) => {
        const said = a.skipped || !String(a.answer || '').trim() ? '<span class="muted">[Skipped]</span>' : Html.esc(a.answer);
        return `<div class="field-row"><div class="field-label"><span class="label">${Html.esc(a.question || a.key)}</span></div><div class="field-value"><p>${said}</p></div></div>`;
      }).join('');
      const owner = ov
        ? `${this.text.paragraphs(ov.text)}${answers ? `<details class="owner-answers"><summary>Your interview answers</summary><div class="fields-list">${answers}</div></details>` : ''}`
        : notYet('the owner interview');
      const cv = data.competitorView && typeof data.competitorView === 'object' ? data.competitorView : null;
      const cards = (cv && Array.isArray(cv.quoteRefs) ? cv.quoteRefs : []).map((ref) => {
        const hit = this.store.resolveQuote(ref, pageId);
        return hit
          ? this.quotes.card(hit.quote, { fromPageId: hit.pageId, fromPageFile: hit.pageFile, fromPageTitle: hit.pageTitle })
          : this.quotes.missingRefCard(ref);
      });
      const comp = cv ? `<p>${this.text.inline(cv.text)}</p>${Html.badge(cv.flag)}${cards.join('\n')}` : notYet('competitor research');
      const c = data.confirmation && typeof data.confirmation === 'object' ? data.confirmation : {};
      const row = (kind, title) => {
        const v = c[kind] && typeof c[kind] === 'object' ? c[kind] : {};
        return `<div class="field-row"><div class="field-label"><span class="label">${title}</span>${Html.verdict(kind, v.verdict)}</div><div class="field-value"><p>${this.text.inline(v.text || '')}</p></div></div>`;
      };
      return `<section class="card perspective perspective-owner" id="what-you-said">
  <div class="section-head"><h2>1 · What you said</h2><span class="badge badge-owner">Your view, not evidence</span></div>
  ${owner}
</section>
<section class="perspective perspective-audience" id="what-your-audience-says">
  <div class="section-head"><h2>2 · What your audience says</h2><span class="muted">Their own words</span></div>
  ${audienceHtml}
</section>
<section class="card perspective perspective-competitors" id="what-your-competitors-say">
  <div class="section-head"><h2>3 · What your competitors say</h2><span class="muted">${Html.plural(cards.length, 'competitor quote')}</span></div>
  ${comp}
</section>
<section class="card confirmation-read" id="confirmation-read">
  <div class="section-head"><h2>Confirmation read</h2><span class="muted">The gaps are the insight</span></div>
  <div class="fields-list">${row('competitors', 'Competitors vs your audience')}${row('owner', 'Your view vs your audience')}</div>
</section>`;
    }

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

    /** One short "Before you publish" checklist on copy-landing.html (never printed on landing.html). */
    landingChecklist(landing) {
      if (!landing || typeof landing !== 'object') return '';
      const items = (Array.isArray(landing.beforePublish) ? landing.beforePublish : [])
        .map((x) => String(x || '').trim()).filter(Boolean);
      const connect = String(landing.connectNote || '').trim();
      if (connect && !items.some((i) => i.includes(connect))) items.push(connect);
      if (!items.length) return '';
      const rows = items.map((item) => `<li>${this.text.inline(item)}</li>`).join('\n');
      return `<section class="card honesty before-publish-checklist" aria-labelledby="before-publish-heading">
  <div class="section-head"><h2 id="before-publish-heading">Before you publish</h2><span class="muted">Checklist for landing.html</span></div>
  <ul class="notes-list">${rows}</ul>
</section>`;
    }

    landingTraceability(landing, pageId) {
      if (!landing || typeof landing !== 'object') return '';
      const rows = [];
      const add = (label, text, refs) => {
        const cleanText = String(text || '').trim();
        const cleanRefs = Array.isArray(refs) ? refs.filter((r) => String(r || '').trim()) : [];
        if (!cleanText) return;
        const backing = cleanRefs.length
          ? this.text.quoteRefPills(cleanRefs, pageId)
          : `<div class="ref-list"><span class="badge badge-unproven">No buyer quote: your claim, confirm it</span></div>`;
        rows.push(`<li class="list-item">
  <div class="list-item-head"><span class="tag">${Html.esc(label)}</span></div>
  <div class="list-item-body"><p>${Html.esc(cleanText)}</p></div>
  ${backing}
</li>`);
      };
      const addParagraphs = (label, section) => {
        if (!section || typeof section !== 'object') return;
        const list = Array.isArray(section.paragraphs) ? section.paragraphs : [];
        list.forEach((p, idx) => {
          if (typeof p === 'string') add(`${label} · Paragraph ${idx + 1}`, p, []);
          else if (p && typeof p === 'object') add(`${label} · Paragraph ${idx + 1}`, p.text, p.quoteRefs);
        });
      };

      addParagraphs('Opening', landing.opener);
      if (landing.opener && Array.isArray(landing.opener.pullQuotes)) {
        landing.opener.pullQuotes.forEach((pq, idx) => {
          if (pq && typeof pq === 'object') {
            if (pq.intro) add(`Pull-quote ${idx + 1} intro`, pq.intro, pq.introRefs || []);
            if (pq.text) add(`Pull-quote ${idx + 1}`, pq.text, pq.quoteRef ? [pq.quoteRef] : []);
          }
        });
      }
      addParagraphs('Cost of inaction', landing.cost);
      addParagraphs('Why usual fixes miss', landing.marketGap);
      addParagraphs('A better way', landing.betterWay);
      if (landing.betterWay && Array.isArray(landing.betterWay.imagine)) {
        landing.betterWay.imagine.forEach((im, idx) => {
          if (typeof im === 'string') add(`Imagine ${idx + 1}`, im, []);
          else if (im && typeof im === 'object') add(`Imagine ${idx + 1}`, im.text, im.quoteRefs);
        });
      }
      addParagraphs('Clarity', landing.clarity);
      if (Array.isArray(landing.benefits)) {
        landing.benefits.forEach((b, idx) => {
          if (b && typeof b === 'object') {
            const line = b.aside ? `${b.text || ''} (${b.aside})` : (b.text || '');
            add(`Benefit ${idx + 1}`, line, b.quoteRefs);
          }
        });
      }
      if (landing.features && Array.isArray(landing.features.items)) {
        landing.features.items.forEach((f, idx) => {
          if (f && typeof f === 'object') add(`Feature ${idx + 1}`, `${f.name || ''}: ${f.description || ''}`, f.quoteRefs);
        });
      }
      if (landing.plan && Array.isArray(landing.plan.steps)) {
        landing.plan.steps.forEach((s, idx) => {
          if (typeof s === 'string') add(`Step ${idx + 1}`, s, []);
          else if (s && typeof s === 'object') add(`Step ${idx + 1}`, s.text, s.quoteRefs);
        });
      }
      addParagraphs('Guarantee', landing.guarantee);
      addParagraphs('Why now', landing.urgency);
      if (Array.isArray(landing.faq)) {
        landing.faq.forEach((item, idx) => {
          if (item && typeof item === 'object') add(`FAQ ${idx + 1}`, `${item.question || ''} ${item.answer || ''}`.trim(), item.quoteRefs);
        });
      }
      addParagraphs('Closing letter', landing.letter);

      if (!rows.length) return '';
      return `<section class="card block block-list copy-traceability" aria-labelledby="traceability-heading">
  <div class="section-head"><h2 id="traceability-heading">Paragraph-to-quote traceability</h2><span class="muted">Off-page citations for landing.html</span></div>
  <ul class="item-list">${rows.join('\n')}</ul>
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
:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f8f9fa;--line:#e2e5e9;--lime:#ccf541;--lime-soft:#f3fccf;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.7 var(--font);overflow-x:clip}
.letter-wrap{max-width:680px;margin:0 auto;padding:56px 22px 72px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.letter-head{margin:0 0 32px}
h1{font-family:var(--display);font-size:clamp(30px,5.5vw,46px);line-height:1.12;letter-spacing:-.03em;margin:0 0 16px;overflow-wrap:anywhere}
.subhead{font-size:20px;line-height:1.5;color:var(--ink-2);margin:0;overflow-wrap:anywhere}
h2{font-family:var(--display);font-size:clamp(22px,3.6vw,28px);line-height:1.25;letter-spacing:-.02em;margin:38px 0 14px;overflow-wrap:anywhere}
h3{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
p{margin:0 0 18px;overflow-wrap:anywhere}
.beat{margin:0}
.pull-quote{margin:24px 0;padding:4px 0 4px 18px;border-left:3px solid var(--lime)}
.pull-quote blockquote{margin:0;font-size:19px;line-height:1.55;color:var(--ink)}
.pull-quote figcaption{margin:6px 0 0;font-size:14px;color:var(--muted)}
.placeholder{margin:24px 0;padding:10px 14px;border-left:3px dashed var(--line);color:var(--muted);font-size:14px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.offer-name,.offer-lead,.lead-in{font-family:var(--display);font-size:21px;line-height:1.3;margin:28px 0 10px;overflow-wrap:anywhere}
.offer-stack .offer-lead{margin-top:0}
.recap-items{font-size:16px;color:var(--ink-2);margin:0 0 14px}
.faq-q{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
.tagline{font-size:20px;font-weight:600;color:var(--ink-2);margin-bottom:14px}
.perfect-for{margin-top:10px}
.imagine-line{margin:0 0 14px}
.benefits,.features{margin:10px 0 24px;padding-left:22px}
.benefits li,.features li{margin:0 0 12px}
.aside{color:var(--ink-2)}
.offer-stack{margin:34px 0;padding:24px 0;border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)}
.offer-stack h2{margin-top:0}
.stack{width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:16px}
.stack th,.stack td{text-align:left;padding:9px 0;border-bottom:1px solid var(--line);vertical-align:top}
.stack .price,.stack th:last-child{text-align:right;padding-left:14px;white-space:nowrap}
.stack-line{display:flex;justify-content:space-between;gap:12px;font-weight:600;margin:8px 0}
.stack-yours{font-size:20px;margin-top:12px}
.cta-row{margin:20px 0 0}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:17px;padding:13px 26px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
.plan-steps{list-style:none;margin:14px 0 24px;padding:0}
.plan-steps li{margin:0 0 14px;padding-left:0}
.faq-item{margin:22px 0;padding-top:16px;border-top:1px solid var(--line)}
.faq-item:first-of-type{border-top:0;padding-top:0}
.closing-letter{margin-top:38px;padding-top:26px;border-top:1px solid var(--line)}
.from-desk{font-size:15px;font-weight:700;color:var(--muted);margin-bottom:16px}
.signoff{margin-top:20px;font-weight:600}
#get-started{margin-top:24px}
form{display:grid;gap:14px;margin-top:12px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
.brand-line{display:flex;align-items:center;gap:12px;font-weight:700;color:var(--ink-2);margin:0 0 18px}
.brand-line img{max-height:48px;width:auto}
.owner-photo{display:block;max-width:100%;height:auto;margin:24px 0;border-radius:10px}
.contact-list{list-style:none;margin:16px 0 0;padding:0;font-size:16px}
.contact-list li{margin:0 0 8px}
@media (max-width:640px){.letter-wrap{padding:36px 16px 56px}body{font-size:17px}.stack .price,.stack th:last-child{white-space:normal}}
`.trim();

    constructor(store) {
      this.store = store;
      this.biz = typeof store.businessInfo === 'function' ? store.businessInfo() : new BusinessInfo({});
      this.ready = this.biz.ready();
    }

    // Keys whose strings are never filled: checklist and form notes stay as written for copy-landing.html.
    static KEEP = new Set(['beforePublish', 'connectNote', 'quoteRefs', 'quoteRef', 'introRefs']);

    prepare(value, key) {
      if (!this.ready || LandingPage.KEEP.has(key)) return value;
      if (typeof value === 'string') return this.biz.fill(value);
      if (Array.isArray(value)) return value.map((v) => this.prepare(v));
      if (value && typeof value === 'object') {
        const out = {};
        // A pull-quote's text is the buyer's verbatim words: never filled or trimmed.
        for (const [k, v] of Object.entries(value)) out[k] = k === 'text' && 'quoteRef' in value ? v : this.prepare(v, k);
        return out;
      }
      return value;
    }

    obj(value) {
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    }

    list(value) {
      return Array.isArray(value) ? value.filter((x) => x != null && x !== '') : [];
    }

    textOf(item) {
      if (typeof item === 'string') return item;
      if (item && typeof item === 'object' && typeof item.text === 'string') return item.text;
      return '';
    }

    paragraphs(value, cls) {
      const items = Array.isArray(value)
        ? value.map((p) => this.textOf(p))
        : String(value || '').split(/\n\s*\n/);
      const attr = cls ? ` class="${Html.esc(cls)}"` : '';
      return items.filter((p) => String(p || '').trim())
        .map((p) => `<p${attr}>${Html.esc(p).replace(/\n/g, '<br>')}</p>`).join('\n');
    }

    subhead(text) {
      const h = String(text || '').trim();
      return h ? `<h2>${Html.esc(h)}</h2>` : '';
    }

    placeholder(kind) {
      if (this.ready) {
        const img = kind === 'IMAGE' ? (this.biz.path('photo') || this.biz.path('logo')) : '';
        return img ? `<img class="owner-photo" src="${Html.esc(img)}" alt="${Html.esc(this.biz.get('ownerName') || this.biz.get('name'))}">` : '';
      }
      return `<p class="placeholder" data-placeholder="${Html.esc(kind)}">[${Html.esc(kind)}]</p>`;
    }

    href() {
      return this.ready ? this.biz.actionHref() : '#get-started';
    }

    beat(name, inner, extraClass) {
      if (!String(inner || '').trim()) return '';
      const cls = extraClass ? `beat ${extraClass}` : 'beat';
      return `<div class="${cls}" data-beat="${Html.esc(name)}">
${inner}
</div>`;
    }

    openerBeat(opener) {
      const o = this.obj(opener);
      const paraItems = Array.isArray(o.paragraphs)
        ? o.paragraphs.map((p) => this.textOf(p)).filter((p) => String(p || '').trim())
        : String(o.paragraphs || '').split(/\n\s*\n/).filter((p) => String(p || '').trim());
      const renderPara = (p) => `<p>${Html.esc(p).replace(/\n/g, '<br>')}</p>`;
      const pullQuotes = this.list(o.pullQuotes)
        .map((pq) => (typeof pq === 'string' ? { text: pq } : this.obj(pq)))
        .filter((pq) => this.textOf(pq).trim())
        .map((pq) => {
          const text = this.textOf(pq).trim();
          const who = String(pq.who || '').trim();
          const intro = String(pq.intro || '').trim();
          const fig = `<figure class="pull-quote"><blockquote>${Html.esc(text)}</blockquote>${who ? `<figcaption>${Html.esc(who)}</figcaption>` : ''}</figure>`;
          return intro ? `<p>${Html.esc(intro)}</p>\n${fig}` : fig;
        })
        .join('\n');
      if (pullQuotes && paraItems.length >= 2) {
        const before = paraItems.slice(0, -1).map(renderPara).join('\n');
        const after = renderPara(paraItems[paraItems.length - 1]);
        return this.beat('opener', [before, pullQuotes, after].filter(Boolean).join('\n'));
      }
      const body = paraItems.map(renderPara).join('\n');
      return this.beat('opener', [body, pullQuotes].filter(Boolean).join('\n'));
    }

    proseBeat(name, section) {
      const s = this.obj(section);
      const body = this.paragraphs(s.paragraphs);
      if (!body) return '';
      return this.beat(name, [this.subhead(s.subhead), body].filter(Boolean).join('\n'));
    }

    betterWayBeat(betterWay) {
      const b = this.obj(betterWay);
      const body = this.paragraphs(b.paragraphs);
      const imagine = this.paragraphs(b.imagine, 'imagine-line');
      if (!body && !imagine) return '';
      return this.beat('better-way', [this.subhead(b.subhead), body, imagine].filter(Boolean).join('\n'));
    }

    joinList(items) {
      const clean = items.map((x) => Html.esc(x));
      if (clean.length <= 1) return clean.join('');
      if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
      return `${clean.slice(0, -1).join(', ')}, and ${clean[clean.length - 1]}`;
    }

    clarityBeat(clarity) {
      const c = this.obj(clarity);
      const perfect = this.list(c.perfectFor).map((x) => String(x || '').trim()).filter(Boolean);
      const perfectLine = perfect.length
        ? `<p class="perfect-for"><strong>Perfect for</strong> ${this.joinList(perfect)}.</p>`
        : '';
      const parts = [
        c.name ? `<p class="offer-name"><strong>${Html.esc(c.name)}</strong></p>` : '',
        c.tagline ? `<p class="tagline">${Html.esc(c.tagline)}</p>` : '',
        this.paragraphs(c.paragraphs),
        perfectLine
      ].filter(Boolean);
      return this.beat('clarity', parts.join('\n'));
    }

    benefitsBeat(benefits) {
      const items = this.list(benefits).map((b) => {
        const v = typeof b === 'string' ? { text: b } : this.obj(b);
        const text = String(v.text || '').trim();
        if (!text) return '';
        const aside = String(v.aside || '').trim();
        return `<li>${Html.esc(text)}${aside ? ` <span class="aside">(${Html.esc(aside)})</span>` : ''}</li>`;
      }).filter(Boolean).join('\n');
      if (!items) return '';
      return this.beat('benefits', `<p><strong>You&#39;ll be able to:</strong></p>\n<ul class="benefits">${items}</ul>`);
    }

    valueStackBeat(name, data, opts) {
      const v = this.obj(data.valueStack);
      const c = this.obj(data.clarity);
      const cta = this.obj(data.cta);
      const items = this.list(v.items).map((it) => (typeof it === 'string' ? { item: it } : this.obj(it)));
      const btnLabel = String(cta.button || 'YES! I want my offer').trim();
      const price = String(v.yourPrice || '').trim() || (this.ready ? this.biz.get('offerPrice') : '');
      const priceLine = price ? `<p class="stack-line stack-yours"><span>Your price</span> <span>${Html.esc(price)}</span></p>` : '';
      const button = `<p class="cta-row"><a class="btn" href="${Html.esc(this.href())}">${Html.esc(btnLabel)}</a></p>`;
      let stackInner = '';
      if (opts.full) {
        const priced = !this.ready || items.some((row) => String(row.elsewhere || '').trim());
        const rows = items.map((row) => `<tr><td>${Html.esc(row.item || '')}</td>${priced ? `<td class="price">${Html.esc(row.elsewhere || '')}</td>` : ''}</tr>`).join('\n');
        stackInner = [
          v.title ? `<p class="offer-lead"><strong>${Html.esc(v.title)}</strong></p>` : '',
          rows ? `<table class="stack"><thead><tr><th scope="col">Included</th>${priced ? '<th scope="col">What others charge</th>' : ''}</tr></thead><tbody>${rows}</tbody></table>` : '',
          v.elsewhereTotal ? `<p class="stack-line"><span>Total value</span> <span>${Html.esc(v.elsewhereTotal)}</span></p>` : '',
          priceLine,
          button
        ].filter(Boolean).join('\n');
      } else if (opts.form) {
        const lead = (this.ready && this.biz.get('cta')) || String(v.finalLead || '').trim() || (c.name ? `Start with ${c.name} below.` : 'Get started below.');
        stackInner = [
          `<p class="offer-lead"><strong>${Html.esc(lead)}</strong></p>`,
          priceLine,
          this.ready && this.biz.hasChannel() ? this.contactBlock(btnLabel) : this.formBlock(data, btnLabel)
        ].filter(Boolean).join('\n');
      } else {
        const lead = String(v.recapLead || '').trim() || (c.name ? `Ready for ${c.name}?` : 'Ready to get started?');
        const summary = String(v.recapSummary || '').trim() || items.map((r) => String(r.item || '').trim()).filter(Boolean).join(' · ');
        stackInner = [
          `<p class="offer-lead"><strong>${Html.esc(lead)}</strong></p>`,
          summary ? `<p class="recap-items">${Html.esc(summary)}</p>` : '',
          priceLine,
          button
        ].filter(Boolean).join('\n');
      }
      const boxClass = opts.full ? 'offer-stack' : 'offer-stack offer-recap';
      const parts = [
        opts.image ? this.placeholder('IMAGE') : '',
        stackInner ? `<div class="${boxClass}">\n${stackInner}\n</div>` : ''
      ].filter(Boolean);
      return this.beat(name, parts.join('\n'));
    }

    featuresBeat(features) {
      const f = this.obj(features);
      const mediaKind = f.mediaPlaceholder === 'IMAGE' ? 'IMAGE' : 'DEMONSTRATION VIDEO';
      const items = this.list(f.items).map((it) => {
        const row = typeof it === 'string' ? { name: it } : this.obj(it);
        const name = String(row.name || '').trim();
        const desc = String(row.description || '').trim();
        if (!name && !desc) return '';
        return `<li>${name ? `<strong>${Html.esc(name)}.</strong> ` : ''}${Html.esc(desc)}</li>`;
      }).filter(Boolean).join('\n');
      if (!items && !f.result) return '';
      const parts = [
        this.subhead(f.subhead),
        this.placeholder(mediaKind),
        items ? `<ul class="features">${items}</ul>` : '',
        f.result ? `<p>${Html.esc(f.result)}</p>` : ''
      ].filter(Boolean);
      return this.beat('features', parts.join('\n'));
    }

    planBeat(plan) {
      const p = this.obj(plan);
      const steps = this.list(p.steps).map((s) => this.textOf(s).trim()).filter(Boolean)
        .map((text, idx) => `<li><strong>Step ${idx + 1}:</strong> ${Html.esc(text)}</li>`).join('\n');
      if (!steps) return '';
      const lead = String(p.subhead || '').trim() ? `<p class="lead-in"><strong>${Html.esc(p.subhead)}</strong></p>` : '';
      return this.beat('plan', [lead, `<ol class="plan-steps">${steps}</ol>`].filter(Boolean).join('\n'));
    }

    faqBeat(faq) {
      const items = this.list(faq).filter((o) => o && typeof o === 'object').map((o) => {
        const q = String(o.question || '').trim();
        const a = String(o.answer || '').trim();
        if (!q && !a) return '';
        return `<div class="faq-item">
  <p class="faq-q"><strong>${Html.esc(q)}</strong></p>
  <p>${Html.esc(a)}</p>
</div>`;
      }).filter(Boolean).join('\n');
      if (!items) return '';
      return this.beat('faq', `<h2>Common questions</h2>\n${items}`);
    }

    letterBeat(letter) {
      const l = this.obj(letter);
      const body = this.paragraphs(l.paragraphs);
      if (!body) return '';
      const b = this.biz;
      const name = this.ready ? (b.get('ownerName') || b.get('name')) : '';
      const from = String(l.from || '').trim() || [name, b.get('city')].filter(Boolean).join(', ');
      const signoff = String(l.signoff || '').trim() || [name, b.get('ownerTitle')].filter(Boolean).join(', ');
      const parts = [
        from ? `<p class="from-desk">From the desk of ${Html.esc(from)}</p>` : '',
        body,
        signoff ? `<p class="signoff">${Html.esc(signoff)}</p>` : ''
      ].filter(Boolean);
      return this.beat('letter', parts.join('\n'), 'closing-letter');
    }

    contactBlock(btnLabel) {
      const b = this.biz;
      const shown = (u) => Html.esc(String(u).replace(/^https?:\/\//i, '').replace(/\/$/, ''));
      const link = (href, text) => `<a href="${Html.esc(href)}">${text}</a>`;
      const items = [
        b.url('bookingUrl') ? `<li><strong>Book online</strong> ${link(b.url('bookingUrl'), shown(b.url('bookingUrl')))}</li>` : '',
        b.url('landingUrl') && !b.url('bookingUrl') ? `<li><strong>Start here</strong> ${link(b.url('landingUrl'), shown(b.url('landingUrl')))}</li>` : '',
        b.tel() ? `<li><strong>Call</strong> ${link(b.tel(), Html.esc(b.get('phone')))}</li>` : '',
        b.mailto() ? `<li><strong>Email</strong> ${link(b.mailto(), Html.esc(b.get('email')))}</li>` : '',
        b.get('contact') ? `<li>${Html.esc(b.get('contact'))}</li>` : '',
        b.get('hours') ? `<li><strong>Hours</strong> ${Html.esc(b.get('hours'))}</li>` : '',
        b.get('address') || b.get('serviceArea') ? `<li><strong>Where</strong> ${Html.esc([b.get('address'), b.get('serviceArea')].filter(Boolean).join(' · '))}</li>` : '',
        b.url('website') ? `<li><strong>Website</strong> ${link(b.url('website'), shown(b.url('website')))}</li>` : '',
        b.social().length ? `<li><strong>Follow</strong> ${b.social().map((s) => link(s.url, Html.esc(s.label))).join(' · ')}</li>` : ''
      ].filter(Boolean).join('\n');
      const href = b.url('bookingUrl') || b.url('landingUrl') || b.tel() || b.mailto();
      return `<div id="get-started">
  <p class="cta-row"><a class="btn" href="${Html.esc(href)}">${Html.esc(btnLabel)}</a></p>
  <ul class="contact-list">${items}</ul>
</div>`;
    }

    formBlock(data, fallbackBtn) {
      const form = this.obj(data.form);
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
      const note = data.connectNote || 'Connect this form before publishing: set the form action attribute to your form handler or email tool.';
      const btnText = String(form.button || fallbackBtn || 'YES! I want my offer').trim();
      return `<div id="get-started">
  <!-- HOW TO CONNECT THIS FORM: ${Html.safeComment(note)} -->
  <form method="post">
    ${inputs}
    <div class="cta-row"><button class="btn" type="submit">${Html.esc(btnText)}</button></div>
  </form>
</div>`;
    }

    /** Ready mode: the owner's own guarantee from business.js when the copy left only a placeholder. */
    guaranteeSection(guarantee) {
      const g = this.obj(guarantee);
      if (!this.ready || this.paragraphs(g.paragraphs) || !this.biz.get('guarantee')) return g;
      return Object.assign({}, g, { paragraphs: [{ text: this.biz.get('guarantee') }] });
    }

    bodyFlow(data) {
      return [
        this.openerBeat(data.opener),
        this.placeholder('TESTIMONIAL'),
        this.proseBeat('cost', data.cost),
        this.proseBeat('market-gap', data.marketGap),
        this.betterWayBeat(data.betterWay),
        this.clarityBeat(data.clarity),
        this.benefitsBeat(data.benefits),
        this.valueStackBeat('offer-1', data, { full: true, image: true }),
        this.featuresBeat(data.features),
        this.planBeat(data.plan),
        this.valueStackBeat('offer-2', data, { recap: true }),
        this.proseBeat('guarantee', this.guaranteeSection(data.guarantee)),
        this.placeholder('TESTIMONIAL'),
        this.proseBeat('urgency', data.urgency),
        this.faqBeat(data.faq),
        this.letterBeat(data.letter),
        this.placeholder('TESTIMONIAL SECTION'),
        this.valueStackBeat('offer-final', data, { form: true })
      ].filter(Boolean).join('\n');
    }

    render() {
      const page = this.store.getPage('mc-landing');
      const data = page && page.landing && typeof page.landing === 'object' ? this.prepare(page.landing) : null;
      const m = this.store.marketingData || {};
      const o = this.store.overviewData || {};
      const business = (this.ready && this.biz.get('name')) || m.business || o.business || '';
      const logo = this.ready ? this.biz.path('logo') : '';
      const brand = this.ready
        ? `<p class="brand-line">${logo ? `<img src="${Html.esc(logo)}" alt="">` : ''}<span>${Html.esc(this.biz.get('name'))}</span></p>\n      `
        : '';
      if (!data) {
        return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sales page</title>
  <link rel="icon" href="data:,">
  <style>${LandingPage.CSS}</style>
</head>
<body>
  <main class="letter-wrap"><h1>Sales page</h1><p>Not built yet. Run /marketing to write this page.</p></main>
</body>
</html>`;
      }
      const title = [String(data.headline || '').trim(), business].filter(Boolean).join(' · ') || 'Sales page';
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
  <main class="letter-wrap">
    <header class="letter-head" data-beat="headline">
      ${brand}<h1>${Html.esc(data.headline || '')}</h1>
      ${data.subhead ? `<p class="subhead">${Html.esc(data.subhead)}</p>` : ''}
    </header>
${this.bodyFlow(data)}
  </main>
</body>
</html>`;
    }
  }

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

  class SocialRenderer {
    constructor(store, text) { this.store = store; this.text = text; }

    render(pageId, data) {
      if (pageId === 'sm-places') return this.places(data.places, pageId);
      if (SOCIAL.kinds[pageId]) return this.posts(data.posts, pageId);
      if (pageId === 'sm-calendar') return this.calendar(data.calendar, data.current);
      if (pageId === 'sm-tracker') return this.tracker(data.tracker || {});
      return '';
    }

    list(v) { return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []; }

    notice() { return `<aside class="notice tracker-notice"><p>${Html.esc(SITE_LINKS.notice)} <a href="${SITE_LINKS.offer.href}" target="_blank" rel="noopener">${Html.esc(SITE_LINKS.offer.text)}</a></p><p class="tracker-sheet">${Html.esc(SITE_LINKS.sheet.label)} <a href="${SITE_LINKS.sheet.href}" target="_blank" rel="noopener">${Html.esc(SITE_LINKS.sheet.text)}</a></p></aside>`; }

    /** A step's page, plus the first post of its kind. */
    stepHref(page, kind) {
      const meta = this.store.pageMeta(page);
      if (!meta) return '';
      const hit = kind ? this.list((this.store.getPage(page) || {}).posts).find((p) => p.kind === kind && p.id) : null;
      return hit ? `${meta.file}#${hit.id}` : meta.file;
    }

    /** Ticks live in data/sm-strategy.js (plan.steps[].done); the AI edits that file. */
    cover(plan) {
      const byId = new Map(this.list(plan.steps).map((s) => [s.id, s]));
      const done = SOCIAL.plan.filter((p) => (byId.get(p[0]) || {}).done === true).length;
      const items = SOCIAL.plan.map(([id, title, page, kind], i) => {
        const s = byId.get(id) || {}, href = this.stepHref(page, kind), on = s.done === true;
        const target = this.store.pageMeta(page);
        return `<li class="tl-step${on ? ' tl-done' : ''}" id="step-${id}">
  <label class="tl-check"><input type="checkbox"${on ? ' checked' : ''} aria-label="Step ${i + 1} done"><span class="tl-num">${i + 1}</span></label>
  <div class="tl-body"><h3>${Html.esc(title)}</h3>${s.text ? `<p>${this.text.inline(s.text)}</p>` : ''}
  <p class="tl-meta">${href ? `<a href="${href}">Open ${Html.esc(target.title)} →</a>` : ''}${id === 'S7' ? ' <a href="landing.html">Your sales page →</a>' : ''}${on && s.doneOn ? ` <span class="badge badge-status">Done ${Html.esc(s.doneOn)}</span>` : ''}</p></div>
</li>`;
      }).join('\n');
      return `<section class="social-section cover" aria-labelledby="cover-heading">
  <h2 id="cover-heading" class="section-title">The goal: book more appointments</h2>
  <p>This is positive, value-first outreach, not reposting the same content everywhere. Go where your audience already is, help them for free, and move the people who engage into real conversations. Every step leads to one thing: a booked appointment.</p>
  <p class="muted">${done} of ${SOCIAL.plan.length} steps done. Tell your AI when you finish a step and it ticks it in <code>data/sm-strategy.js</code>; a tick made on this page goes away when you reload.</p>
  <ol class="timeline">${items}</ol>
</section>`;
    }

    section(id, title, body) {
      return body ? `<section class="social-section" aria-labelledby="${id}"><h2 id="${id}" class="section-title">${Html.esc(title)}</h2>${body}</section>` : '';
    }

    rows(pairs) {
      return pairs.filter((r) => String(r[1] || '').trim()).map((r) => `<div class="field-row"><div class="field-label"><span class="label">${r[0]}</span></div><div class="field-value"><p>${this.text.inline(r[1])}</p></div></div>`).join('');
    }

    places(places, pageId) {
      const cards = this.list(places).map((p) => {
        const url = Html.safeUrl(p.url);
        const rows = this.rows([['Size', p.size], ['Activity', p.activity], ['Self-promotion rules', p.rules], ['Posts that fit', (Array.isArray(p.fits) ? p.fits : []).map((k) => SOCIAL.labels[k] || k).join(', ')], ['Move them to your audience', p.move], ['Checked', p.checked]]);
        return `<article class="card place-card" id="${Html.esc(p.id || '')}">
  <div class="section-head"><h3>${Html.esc(p.name || '')}</h3><span class="tag">${Html.esc(p.platform || '')}</span><span class="badge badge-status">${Html.esc(p.status || '')}</span>${Html.badge(p.flag)}</div>
  ${url ? `<p><a class="ext-link" href="${Html.esc(url)}" target="_blank" rel="noopener noreferrer">${Html.esc(Html.hostOf(url) + url.replace(/^https?:\/\/[^/]+/, ''))}</a></p>` : ''}
  <div class="fields-list">${rows}</div>
  ${this.text.quoteRefPills(p.quoteRefs, pageId)}
</article>`;
      }).join('\n');
      return this.section('places-heading', 'The places', cards);
    }

    posts(posts, pageId) {
      const cards = this.list(posts).map((p) => {
        const lines = String(p.text || '').split('\n').map((l) => (l.trim() ? `<p>${this.text.inline(l)}</p>` : '')).join('');
        const meta = [['Where', p.where], ['Image', p.image]].filter((r) => String(r[1] || '').trim()).map((r) => `<span><b>${r[0]}</b> ${this.text.inline(r[1])}</span>`).join('') +
          (p.next ? `<span><b>Then post</b> <a href="#${Html.esc(p.next)}">${Html.esc(p.next)}</a></span>` : '') +
          (p.added ? `<span><b>Added</b> ${Html.esc(p.added)}</span>` : '');
        return `<article class="card post-card" id="${Html.esc(p.id || '')}">
  <div class="section-head"><h3>${Html.esc(p.id || '')} · ${Html.esc(p.title || '')}</h3><span class="badge badge-format">${Html.esc(SOCIAL.labels[p.kind] || p.kind || '')}</span>${Html.badge(p.flag)}</div>
  ${meta ? `<div class="post-meta">${meta}</div>` : ''}
  <div class="post-text">${lines}</div>
  ${this.text.quoteRefPills(p.quoteRefs, pageId)}
</article>`;
      }).join('\n');
      return this.section('posts-heading', pageId === 'sm-scripts' ? 'The scripts' : 'The posts', cards);
    }

    /** Resolves "sm-group-posts G01" to { file, id, post } so calendar and tracker rows link to the post itself. */
    postRef(ref) {
      const [pageId, id] = String(ref || '').trim().split(/\s+/);
      const meta = this.store.pageMeta(pageId);
      const data = this.store.getPage(pageId);
      const post = data ? this.list(data.posts).find((p) => p.id === id) : null;
      return meta && id ? { pageId, file: meta.file, id, post } : null;
    }

    postLink(ref) {
      const hit = this.postRef(ref);
      if (!hit) return `<span class="ref missing">${Html.esc(ref)}</span>`;
      const title = hit.post ? `${hit.id} · ${hit.post.title || ''}` : hit.id;
      return `<a href="${hit.file}#${Html.esc(hit.id)}">${Html.esc(title)}</a>`;
    }

    kindOf(ref) {
      const hit = this.postRef(ref);
      return hit && hit.post ? (SOCIAL.labels[hit.post.kind] || hit.post.kind || '') : '';
    }

    table(cols, rows, cls) {
      return `<div class="table-wrap"><table class="data-table${cls ? ` ${cls}` : ''}"><thead><tr>${cols.map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
    }

    day(d) {
      const rows = this.list(d.posts).map((p) => `<tr><td>${Html.esc(p.time || '')}</td><td>${this.text.inline(p.where || '')}</td><td>${this.postLink(p.ref)}</td><td>${Html.esc(this.kindOf(p.ref))}</td><td>${this.status(p.status)}</td></tr>`);
      const agenda = (Array.isArray(d.agenda) ? d.agenda : []).map((a) => `<li>${this.text.inline(a)}</li>`).join('');
      return `<article class="card calendar-day" id="day-${Html.esc(d.date || '')}">
  <div class="section-head"><h3>${Html.esc(d.date || '')}${d.day ? ` · ${Html.esc(d.day)}` : ''}</h3></div>
  ${rows.length ? this.table(['When', 'Where', 'Post', 'Type', 'Status'], rows) : ''}
  ${agenda ? `<div class="label">Agenda</div><ol class="agenda">${agenda}</ol>` : ''}
</article>`;
    }

    status(v) {
      const k = SOCIAL.postStatus[v] ? v : 'scheduled';
      return `<span class="badge badge-${k}">${SOCIAL.postStatus[k]}</span>`;
    }

    monthName(m) {
      const n = Number(m.slice(5, 7));
      return n >= 1 && n <= 12 ? `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][n - 1]} ${m.slice(0, 4)}` : m;
    }

    calendar(days, current) {
      const all = this.list(days), month = (d) => String(d.date || '').slice(0, 7);
      const cur = /^\d{4}-\d{2}$/.test(String(current || '')) ? current : '';
      if (!cur) return this.section('calendar-heading', 'The calendar', all.map((d) => this.day(d)).join('\n'));
      const past = all.filter((d) => month(d) < cur);
      const history = [...new Set(past.map(month))].reverse().map((m) => {
        const list = past.filter((d) => month(d) === m), posts = list.flatMap((d) => this.list(d.posts));
        const n = (k) => posts.filter((p) => (SOCIAL.postStatus[p.status] ? p.status : 'scheduled') === k).length;
        return `<details class="card history-month" id="month-${m}"><summary><b>${this.monthName(m)}</b> · ${n('posted')} posted, ${n('skipped')} skipped, ${n('scheduled')} not reported</summary>${list.map((d) => this.day(d)).join('\n')}</details>`;
      });
      return this.section('calendar-heading', `This month: ${this.monthName(cur)}`, all.filter((d) => month(d) === cur).map((d) => this.day(d)).join('\n')) +
        this.section('later-heading', 'Coming up', all.filter((d) => month(d) > cur).map((d) => this.day(d)).join('\n')) +
        this.section('history-heading', 'History', history.length ? `<p class="muted">Every earlier post stays here with its status. Tell your AI what you posted or skipped and it marks it in <code>data/sm-calendar.js</code>.</p>${history.join('\n')}` : '');
    }

    num(v) { return Number.isInteger(v) && v >= 0 ? v : null; }

    tracker(t) {
      const g = t.goal && typeof t.goal === 'object' ? t.goal : {};
      const show = (v, unit) => (this.num(v) === null ? '____' : `${v}${unit || ''}`);
      const goal = this.num(g.appointmentsPerWeek), reply = this.num(g.replyRate), book = this.num(g.bookingRate);
      const starts = goal !== null && reply && book ? Math.ceil(goal / ((reply / 100) * (book / 100))) : null;
      const goalRows = [['Appointments goal per week', show(g.appointmentsPerWeek)], ['Your DM reply rate', show(g.replyRate, '%')], ['Your booking rate (of replies)', show(g.bookingRate, '%')], ['Your show rate', show(g.showRate, '%')],
        ['DM conversations to start per week', starts === null ? 'Set the goal and both rates to work this out' : `${starts} (about ${Math.ceil(starts / 5)} per weekday)`]]
        .map((r) => `<tr><td>${r[0]}</td><td>${Html.esc(r[1])}</td></tr>`);
      const rows = this.list(t.rows);
      const cell = (v) => `<td class="num">${this.num(v) === null ? '' : v}</td>`;
      const logRows = rows.map((r) => `<tr><td>${Html.esc(r.date || '')}</td><td>${this.text.inline(r.where || '')}</td><td>${this.postLink(r.ref)}</td><td>${Html.esc(this.kindOf(r.ref))}</td>${SOCIAL.counts.map((c) => cell(r[c[0]])).join('')}</tr>`);
      const blanks = Math.min(Math.max(this.num(t.blankRows) || 0, 0), 40);
      for (let i = 0; i < blanks; i += 1) logRows.push(`<tr class="blank-row">${'<td></td>'.repeat(4 + SOCIAL.counts.length)}</tr>`);
      const sum = (list) => SOCIAL.counts.map((c) => list.reduce((n, r) => n + (this.num(r[c[0]]) || 0), 0));
      const groupOf = (r) => { const p = String(r.ref || '').split(/\s+/)[0]; return p === 'sm-group-posts' ? 'Group posts' : (p === 'sm-profile-posts' ? 'Profile posts' : 'Messages and other'); };
      const by = (keyFn) => {
        const keys = [...new Set(rows.map(keyFn))];
        return keys.map((k) => `<tr><td>${this.text.inline(k)}</td>${sum(rows.filter((r) => keyFn(r) === k)).map((n) => `<td class="num">${n}</td>`).join('')}</tr>`);
      };
      const countCols = SOCIAL.counts.map((c) => c[1]);
      return this.section('pipeline-heading', 'Your pipeline goal', this.table(['Target', 'Number'], goalRows)) +
        this.section('log-heading', 'Post log', `<p class="muted">Fill in a row after each post; blank rows are for printing.</p>${this.table(['Date', 'Where', 'Post', 'Type', ...countCols], logRows, 'tracker-log')}`) +
        this.section('totals-heading', 'Where appointments come from', `${this.table(['Source', ...countCols], by(groupOf))}${this.table(['Place', ...countCols], by((r) => r.where || ''))}`);
    }
  }

  class EmailRenderer {
    constructor(text) { this.text = text; }

    render(pageId, data) {
      const emails = Array.isArray(data.emails) ? data.emails.filter((e) => e && typeof e === 'object') : [];
      const cards = emails.map((email) => this.card(pageId, email)).join('\n');
      const heading = pageId === 'em-drip' ? 'The drip sequence' : 'Broadcast emails';
      const section = cards ? `<section class="emails-section" aria-labelledby="emails-heading"><h2 id="emails-heading" class="section-title">${heading}</h2>${cards}</section>` : '';
      const before = Array.isArray(data.beforePublish) ? data.beforePublish.map((x) => String(x || '').trim()).filter(Boolean) : [];
      const checklist = before.length
        ? `<section class="card honesty before-publish-checklist" aria-labelledby="email-before-publish-heading"><div class="section-head"><h2 id="email-before-publish-heading">Before you publish</h2></div><ul class="notes-list">${before.map((item) => `<li>${this.text.inline(item)}</li>`).join('')}</ul></section>`
        : '';
      return section + checklist;
    }

    card(pageId, email) {
      const isDrip = pageId === 'em-drip';
      const title = isDrip ? `Day ${email.day} · ${email.stage || ''}` : `${email.type || ''} · ${email.title || ''}`;
      const fields = [
        ['Subject', email.subject],
        ['Alternates', Array.isArray(email.altSubjects) ? email.altSubjects.join(' · ') : ''],
        ['Preview', email.preview]
      ];
      if (!isDrip) fields.push(['When', email.when], ['Purpose', email.purpose]);
      const rows = fields.filter(([, value]) => String(value || '').trim()).map(([label, value]) =>
        `<div class="field-row"><div class="field-label"><span class="label">${label}</span></div><div class="field-value"><p>${this.text.inline(value)}</p></div></div>`).join('\n');
      const body = this.text.paragraphs(email.body || '');
      const sources = this.text.quoteRefPills(email.quoteRefs, pageId);
      return `<article class="card email-card" id="${Html.esc(email.id || '')}">
  <div class="section-head"><h3>${Html.esc(title)}</h3>${!isDrip ? Html.badge(email.type) : ''}${Html.badge(email.flag)}</div>
  <div class="fields-list">${rows}</div>
  <div class="email-body">${body}</div>
  <div class="email-cta"><span class="label">CTA</span><p>${this.text.inline(email.cta || '')}</p></div>
  ${sources ? `<div class="email-sources"><span class="label">Sources</span>${sources}</div>` : ''}
</article>`;
    }
  }

  class EmpathySite {
    static LEGACY_PAGE_IDS = Object.freeze({ 'email-drip': 'em-drip', 'email-broadcast': 'em-broadcasts', 'mc-emails': 'em-drip' });

    static resolvePageId(rawPageId) {
      return EmpathySite.LEGACY_PAGE_IDS[rawPageId] || rawPageId;
    }

    constructor(store, doc) {
      this.store = store;
      this.doc = doc;
      this.layout = new Layout(store);
    }

    /** Returns the full HTML for one page; used by mount() and by scripts/validate.mjs. */
    render(pageId) {
      const body = new PageRenderer(this.store, this.layout).render(pageId);
      return `${this.layout.header(pageId)}${this.layout.menuBar()}${this.layout.nav(pageId)}<div class="nav-overlay" data-nav-close></div><div class="site-content"><main class="wrap">${body}${this.layout.pager(pageId)}</main>${this.layout.footer()}</div>`;
    }

    mount() {
      const rawPageId = this.doc.body.getAttribute('data-page') || 'overview';
      const pageId = EmpathySite.resolvePageId(rawPageId);
      const app = this.doc.getElementById('app');
      app.innerHTML = this.render(pageId);
      const page = PAGES.find((p) => p.id === pageId);
      this.doc.title = page && page.id === 'overview'
        ? this.layout.homeTitle()
        : `${page && page.id !== 'overview' ? page.title + ' · ' : ''}${this.layout.title()} · Empathy map`;
      new NavDrawer(this.doc, root).bind();
      const hash = (root.location && root.location.hash || '').slice(1);
      const target = hash && this.doc.getElementById(decodeURIComponent(hash));
      if (target && target.scrollIntoView) target.scrollIntoView();
    }
  }

  class ShellScripts {
    constructor(doc) { this.doc = doc; }

    missing(files) {
      const have = new Set(Array.from(this.doc.querySelectorAll('script[src]')).map((el) => el.getAttribute('src')));
      return files.filter((src) => src && !have.has(src));
    }

    loadFiles(files, done) {
      const list = this.missing(files);
      let left = list.length;
      if (!left) { done(); return; }
      const settle = () => { left -= 1; if (left === 0) done(); };
      for (const src of list) {
        const el = this.doc.createElement('script');
        el.src = src;
        el.async = false;
        el.onload = settle;
        el.onerror = settle;
        this.doc.body.appendChild(el);
      }
    }

    loadRequests(done) {
      const src = 'data/requests.js';
      const list = this.missing([src]);
      if (!list.length) { done(); return; }
      const el = this.doc.createElement('script');
      el.src = src;
      el.async = false;
      el.onload = done;
      // A pre-v0.9 site has no registry; absence is an ordinary empty registry.
      el.onerror = done;
      this.doc.body.appendChild(el);
    }

    load(done) {
      this.loadFiles(DATA_FILES, () => this.loadRequests(() => {
        const pageFiles = PAGES.filter((page) => page.area).map((page) => page.dataFile);
        this.loadFiles(pageFiles, done);
      }));
    }
  }

  const store = new MapStore();
  root.EmpathyMap = store;
  root.EmpathySiteKit = { AREAS, DATA_AREAS, TOP_AREAS, PAGES, STAGES, VOICES, LIKELIHOODS, AVATAR_SECTIONS, POST_FORMATS, DATA_FILES, OWNER_KEYS, BUSINESS_FIELDS, BusinessInfo, SpecialRequests, PERSPECTIVE_AREAS, VERDICTS, CREDIT, SITE_LINKS, MapStore, EmpathySite, LandingPage, Html };
  root.EmpathySiteKit.SOCIAL = SOCIAL;
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => new ShellScripts(root.document).load(() => new EmpathySite(store, root.document).mount()));
  }
})(typeof window !== 'undefined' ? window : globalThis);
````
