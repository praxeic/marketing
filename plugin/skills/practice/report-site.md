# Building the report website

Each cold or sales call gets a local scoring website: one page per section, with a left menu, styled like the user's research site. Content and order come from `report-format.md`; this file covers construction. Build it in the user's project folder. The plugin contains no HTML, CSS, or scripts.

## Location and mirror

```text
empathy-map/<audience-slug>/
  site/                                  existing map site; reuse its stylesheet
  practice/YYYY-MM-DD-HHMM-sales-call/  one folder per call
    index.html                           Overview
    persona.html ... transcript.html     remaining section pages
    REPORT.md
```

`REPORT.md`: dated title with mode and stage; pre-call card; every applicable `report-format.md` section as a `##` heading in the same order and with the same content as pages; improvisation notes last. Use `-2`, `-3`, etc. if the folder exists; never overwrite.

## Pages and menu order

| File | Label | Sales | Cold |
|---|---|---:|---:|
| `index.html` | Overview | yes | yes |
| `persona.html` | Persona | yes | yes |
| `solution.html` | Solution presented | yes | yes (meeting pitched) |
| `objections.html` | Objections | yes | yes |
| `personality.html` | Personality | yes | yes |
| `emotions.html` | Emotions and chemicals | yes | yes |
| `trust.html` | Trust | yes | yes |
| `commitment.html` | Commitment | yes | yes (appointment) |
| `finance.html` | Finance | yes | no |
| `buying-gap.html` | Buying gap | yes | no |
| `lines.html` | Your lines, done better | yes | yes |
| `transcript.html` | Transcript | yes | yes |

Each page uses the same skeleton: doctype, English HTML, charset/viewport/title, empty data favicon, stylesheet, responsive nav style; body with `site-nav`, `site-content`, header, main, hero, `main-statement`, card, and pager. Mark the current menu item `class="active" aria-current="page"`; include only applicable pages and link pager to adjacent pages (no previous on first, no next on last). Use the existing stylesheet classes only: `site-nav`, `site-content`, `top`, `brand`, `hero`, `kicker`, `main-statement`, `statement-text`, `stats`, `card`, `section-head`, `fields-list`/`field-row`, `item-list`/`list-item`, `table-wrap`/`data-table`, `tag`, `badge`, `muted`, `quote`, `pager`.

- Link only `../../site/assets/site.css`; never edit/copy it. If absent (quick persona or no site), still build readable pages and tell the user `/marketing-research` makes a styled site.
- No scripts, images, web fonts, external requests, or footer credit. The only link out is the menu link to `../../site/index.html`.
- Escape all page text: `&` as `&amp;`, `<` as `&lt;`, `>` as `&gt;`, `"` as `&quot;`. Put quoted lines in `<blockquote>` without quote marks; CSS adds them.

## Layout

- **Overview:** outcome in `main-statement`; turns, talk ratio, and sales amount collected in `stats`; scorecard in `data-table`; Keep doing and Practise next as `item-list` cards.
- **Tables** (scorecard, emotional journey, four buyer questions, trust layers): `table-wrap` + `data-table` with header row.
- **Label/value pairs** (persona, buying-gap A/B, finance outcome): `fields-list` of `field-row`, each with `field-label` and `field-value`.
- **Moments with turns** (trust trajectory, objections, personality): `item-list`; put turn in a `tag` and exact seller/buyer words in a `blockquote`.
- **Your lines, done better:** one `card` per line, quote in `blockquote`, turn in `tag`, effect in one sentence, alternative under `Try instead`; mark suggested personal stories with `only if it's true for you` badge.
- **Persona:** mark generated layer with `invented for this role-play` badge. **Transcript:** one `list-item` per turn with speaker and number in a `tag`; pauses are separate items.

## Check before delivery

Verify every page and menu/pager link exists, current page is marked, and pages match `REPORT.md`. Give the user `index.html` (opens from disk; no server) and `REPORT.md` paths.

## Save every practice session in the marketing site

After any mode, append its session to `data/pr-cold.js`, `data/pr-sales.js`, or `data/pr-customer.js` as appropriate, per `../marketing-research/data-format.md` under `### Practice pages (pr-*)`. Keep the dated report folder; history is append-only. Back up the target `.js` as `.bak`. Customer sessions save transcript/notes, not scores. Never change `data/practice-customer.js`. If no site is usable, keep the session/report and explain what's needed.

The nav includes Overview at `index.html`, applicable pages in table order, and “Back to the empathy map” at `../../site/index.html`. At `max-width: 800px`, set `.site-nav` to static position, auto width/height, no transform, visible, no shadow, no right border, and a bottom border of `1px solid var(--line)`. Supplementary skeleton classes are `sidebar-head`, `sidebar-title`, `nav-overview`, `nav-links`, `nav-group`, `wrap`, `brand-kicker`, `brand-name`, `brand-sub`, `field-label`, and `field-value`.
