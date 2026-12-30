# Email area (`em-*`)

Use `method.md` for the envelope, quote/flag and voice rules; use `../marketing-research/data-format.md` for blocks. Serialize with `JSON.stringify` (2 spaces).

## Pages and flow

Pages: `em-overview` (`email-overview.html`, Email overview; how drip/broadcasts work; source `method`); `em-drip` (`drip-emails.html`, Drip sequence; five emails from Problem Aware to Offer Aware; `derived`); `em-broadcasts` (`broadcast-emails.html`, Broadcasts; one-off emails to warm/buy; `derived`). Sidebar groups each page by its title. Use normal envelope (`quotes: []`, `answerKeys: []`, 1–3 `explore`); map-mode copy needs page `quoteRefs`. Drip replaces the old welcome sequence.

Overview has exactly: `steps` / `How the two work together` (join → five drip emails → broadcasts, no broadcast during drip, reply handling); `table` / `Sending rhythm` (`When | What goes out | Why`); sending-rules `list` (own address, plain text, reply to every reply).

## Drip sequence

Top-level `emails` has exactly five items, D1–D5 in send order:

```json
{"id":"D1","day":0,"stage":"Problem Aware","subject":"...","altSubjects":["...","..."],"preview":"...","body":"...","cta":"...","quoteRefs":["bj-05 Q08"],"flag":"inference"}
```

`day` is an integer, starts at 0, and strictly increases. `stage` uses `Spec.STAGES`, never regresses, starts Problem Aware, ends Offer Aware. Each item has two distinct alternate subjects, preview ≤110 chars, non-empty plain-text body, one-line CTA, `quoteRefs`, and `flag`. Buyer phrases are verbatim in cited quotes; IDs only in `quoteRefs`.

- **D1 (Problem Aware):** obstacle/feeling; use `bj-05`..`bj-07`, `mc-journey`.
- **D2 (suggested Problem Aware):** assess current options; `bj-09`, `bj-11`, `bj-12`, `mc-journey`.
- **D3 (suggested Solution Aware):** what a better approach needs; `bj-10`, `bj-12`, `bj-14`, `mc-journey`.
- **D4 (next non-decreasing stage):** connect desired change to mechanism; `bj-13`, `bj-14`, `of-01`, `of-02`, `mc-journey`.
- **D5 (Offer Aware):** actual offer/next step; `of-01`..`of-03`, `mc-cta`, `mc-journey`.

## Broadcasts

Initial `emails` has B1–B6, one each in order: `value` (useful tip/check, spaced between asks); `story` (owner-supplied or researched buyer situation, never invented); `myth-buster` (assumption from `bj-09`, `bj-11`, `bj-12`, `ca-03`); `case-study` (results only from non-empty `business.js` result/outcome/proof/case, flag `from your answers`; else mark every result `[Confirm before publishing: ...]`); `offer` (actual `of-01`, `of-02` benefits, low-pressure CTA); `re-engagement` (invite reply/opt-out, no guilt/fake urgency).

Shape: `{ "id", "type", "title", "when", "purpose", "subject", "altSubjects", "preview", "body", "cta", "quoteRefs", "flag" }`. Use owner-approved cadence, exclude mid-drip recipients, and give each send one purpose.

## Copy and links

Follow `method.md` voice rules: one idea/line, blank lines between paragraphs, ≤2 sentences/paragraph; no em/en-dash punctuation, AI tells, recap, hashtags, emoji strings, or Unicode bold/italic. Use supported claims; prices/guarantees need owner facts or confirmation markers. Quote IDs stay out of text; map-mode buyer/prospect refs resolve.

Never use booking/scheduling links, including `business.js` `bookingUrl`. CTAs ask for a reply or use owner-supplied `landingUrl`/`website`. Invent no promises, results, numbers, guarantees, or prices. Every email `[...]` placeholder must appear verbatim in top-level `beforePublish`; each line names a remaining placeholder; use `[]` if none.

## Mirror and refresh

Write `EMAIL.md` beside `SOCIAL-MEDIA.md` with `# Email`, then `## Overview`, `## Drip sequence`, `## Broadcasts`, `## Before you publish`. Drips: `### D1 · Day 0 · <stage>`, then Subject, Alternates, Preview, body, CTA, Sources. Broadcasts: `### B1 · <type> · <title>`, then When, Purpose, Subject, Alternates, Preview, body, CTA, Sources.

Refresh by backing up `site/data/em-broadcasts.js` to `.bak`, appending B7+ with `"added": "YYYY-MM-DD"`; never edit/reorder/delete/reuse items. Regenerate `EMAIL.md`.
