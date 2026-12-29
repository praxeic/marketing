# Building the report website

Every `/practice-cold-call` and `/practice-sales-call` session ends with a small local website: one page per report section, with a left-hand menu, in the same look as the user's empathy-map site. What goes on each page is defined in `report-format.md`; this file only says how to build the pages. You write the pages at the end of the session, in the user's project folder. Nothing here is a file to copy: the plugin ships no HTML, CSS, or scripts.

## Where it goes

```
empathy-map/<audience-slug>/
  site/                                  the map's website (its stylesheet is reused, never changed)
  practice/
    YYYY-MM-DD-HHMM-sales-call/          one folder per call
      index.html                         Overview
      persona.html ... transcript.html   one page per section (list below)
      REPORT.md                          plain-text mirror of the whole report
```

`REPORT.md` holds, in this order: a title line with the date, mode, and stage; the card the user saw before the call; every report section from `report-format.md` as a `##` heading in page order, with the same content as the pages; and the improvisation notes. If the folder name exists, add `-2`, `-3`, and so on. Never overwrite an earlier session.

## Pages

Use these file names, menu labels, and order. The menu label is the page's section name.

| File | Menu label | Sales call | Cold call |
|---|---|---|---|
| `index.html` | Overview | yes | yes |
| `persona.html` | Persona | yes | yes |
| `solution.html` | Solution presented | yes | yes (the meeting you pitched) |
| `objections.html` | Objections | yes | yes |
| `personality.html` | Personality | yes | yes |
| `emotions.html` | Emotions and chemicals | yes | yes |
| `trust.html` | Trust | yes | yes |
| `commitment.html` | Commitment | yes | yes (the appointment) |
| `finance.html` | Finance | yes | no |
| `buying-gap.html` | Buying gap | yes | no |
| `lines.html` | Your lines, done better | yes | yes |
| `transcript.html` | Transcript | yes | yes |

## The look

- Link the map's own stylesheet with the relative path `../../site/assets/site.css`. Never copy, edit, or rewrite that file. If it does not exist (the quick 5-question version, or a map without a site), still write the pages; they will be plain but readable, and tell the user that `/marketing-research` builds the styled site.
- Use only the stylesheet's existing classes, as in the page skeleton below: `site-nav`, `site-content`, `top`, `brand`, `hero`, `kicker`, `main-statement`, `statement-text`, `stats`, `card`, `section-head`, `fields-list` and `field-row`, `item-list` and `list-item`, `table-wrap` and `data-table`, `tag`, `badge`, `muted`, `quote`, `pager`.
- No scripts, no images, no web fonts, no external links or requests, and no footer credit. The only link out of the report folder is the menu's link back to the map, `../../site/index.html`.
- Escape every piece of text you put in a page (`&` as `&amp;`, `<` as `&lt;`, `>` as `&gt;`, `"` as `&quot;`). Transcript lines and quotes are text, never markup.
- Put quoted lines in `<blockquote>` without quotation marks; the stylesheet adds them.

## Page skeleton

Every page uses this shape. Replace the bracketed parts; mark the current page in the menu with `class="active" aria-current="page"`; list only the pages this call has; and give the pager the previous and next pages in menu order (leave a side out on the first and last page).

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>[Menu label] · [Sales-call practice or Cold-call practice] · [YYYY-MM-DD]</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="../../site/assets/site.css">
  <style>@media (max-width: 800px) { .site-nav { position: static; width: auto; height: auto; transform: none; visibility: visible; box-shadow: none; border-right: 0; border-bottom: 1px solid var(--line); } }</style>
</head>
<body>
  <nav class="site-nav" id="site-nav" aria-label="Report sections">
    <div class="sidebar-head"><span class="sidebar-title">Practice report</span></div>
    <div class="nav-overview"><a href="index.html">Overview</a></div>
    <ul class="nav-links">
      <li><a href="persona.html">Persona</a></li>
      <li><a href="solution.html">Solution presented</a></li>
      <li><a href="objections.html">Objections</a></li>
      <li><a href="personality.html">Personality</a></li>
      <li><a href="emotions.html">Emotions and chemicals</a></li>
      <li><a href="trust.html">Trust</a></li>
      <li><a href="commitment.html">Commitment</a></li>
      <li><a href="finance.html">Finance</a></li>
      <li><a href="buying-gap.html">Buying gap</a></li>
      <li><a href="lines.html">Your lines, done better</a></li>
      <li><a href="transcript.html">Transcript</a></li>
    </ul>
    <div class="nav-group"><a href="../../site/index.html">Back to the empathy map</a></div>
  </nav>
  <div class="site-content">
    <header class="top"><div class="wrap">
      <a class="brand" href="index.html"><span class="brand-kicker">[Sales-call practice or Cold-call practice] · [YYYY-MM-DD]</span><span class="brand-name">[Audience]</span></a>
      <div class="brand-sub">[Prospect's invented first name] · [N] turns · [the outcome in a few words]</div>
    </div></header>
    <main class="wrap">
      <section class="hero"><span class="kicker">[Menu label]</span><h1>[The finding, not the topic]</h1></section>
      <div class="main-statement"><p class="statement-text">[The one line the user most needs from this page]</p></div>
      <section class="card">
        <div class="section-head"><h2>[Part of the section]</h2></div>
        [Content: a table, a fields list, a list, or short paragraphs]
      </section>
      <div class="pager"><a href="[previous].html">← [Previous label]</a><a href="[next].html">[Next label] →</a></div>
    </main>
  </div>
</body>
</html>
```

## Laying out the content

- **Overview:** the outcome sentence in `main-statement`; turns, talk ratio, and the amount collected (sales call) as `stats` pills; then the scorecard as a `data-table`, and Keep doing and Practise next as `item-list` cards.
- **Tables** (the scorecard, the emotional journey, the four buyer questions, trust layers): `<div class="table-wrap"><table class="data-table">` with a header row.
- **Label and value pairs** (the persona, the buying gap's A and B, the finance outcome): a `fields-list` of `field-row`s, each with a `field-label` and a `field-value`.
- **Lists of moments with turns** (the trust trajectory, the objections, personality moments): an `item-list`; put the turn in a `tag` (for example `turn 16`) and the seller's or buyer's words in a `blockquote`.
- **Your lines, done better:** one `card` per line: the seller's line in a `blockquote` with its turn as a `tag`, what it did in one sentence, and the better alternative under a `label` that reads `Try instead`. Mark suggested stories with a `badge` reading `only if it's true for you`.
- **Persona:** mark the generated layer with a `badge` reading `invented for this role-play`.
- **Transcript:** one `list-item` per turn with the speaker and turn number in a `tag`; pauses as their own items.

## Check before telling the user

- Every page exists, every menu link and pager link points to a page in the folder, and the current page is marked in the menu.
- The pages and `REPORT.md` say the same things.
- Then give the user the path to `index.html` (it opens straight from disk, no server needed) and to `REPORT.md`.
