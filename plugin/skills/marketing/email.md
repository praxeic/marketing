# Email area (`em-*`)

Build EMAIL for the owner's audience. Read `method.md` for the shared envelope, quote/flag rules, and voice checklist; read `../marketing-research/data-format.md` for blocks. Use `JSON.stringify` with two-space indentation.

## Pages and flow

- `em-overview`, `email-overview.html`, `data/em-overview.js`, **Email overview**: “How do the drip sequence and the broadcasts work together?” Source is `method`; no `quoteRefs` needed.
- `em-drip`, `drip-emails.html`, `data/em-drip.js`, **Drip sequence**: “Which 5 emails move a new contact from Problem Aware to Offer Aware?” Source is `derived`.
- `em-broadcasts`, `broadcast-emails.html`, `data/em-broadcasts.js`, **Broadcasts**: “Which one-off emails keep the whole list warm and buying?” Source is `derived`.

Sidebar groups: Overview -> `em-overview`, Drip sequence -> `em-drip`, Broadcasts -> `em-broadcasts`. All use the normal envelope (`quotes: []`, `answerKeys: []`, 1 to 3 `explore` items). Both copy pages need page-level `quoteRefs` in map mode. Welcome emails are folded into the drip.

Overview `blocks`: exactly one `steps` headed `How the two work together` (join -> five drip emails -> broadcasts; no broadcast during drip; reply handling), one `table` headed `Sending rhythm` (`When | What goes out | Why`), and one sending-rules `list` (own address, plain text, reply to every reply).

## Drip sequence

Top-level `emails` has exactly five items in send order. Shape:

```json
{"id":"D1","day":0,"stage":"Problem Aware","subject":"...","altSubjects":["...","..."],"preview":"...","body":"...","cta":"...","quoteRefs":["bj-05 Q08"],"flag":"inference"}
```

IDs are D1-D5; `day` is an integer, D1 is 0, and days strictly increase. Stages use `Spec.STAGES`, never go backwards, start `Problem Aware`, and end `Offer Aware`.

- **D1, Problem Aware:** recognize the obstacle and how it feels. Use `bj-05`..`bj-07`, `mc-journey`.
- **D2, Problem Aware:** help the buyer assess current options. Use `bj-09`, `bj-11`, `bj-12`, `mc-journey`.
- **D3, Solution Aware:** describe what a better approach needs to do. Use `bj-10`, `bj-12`, `bj-14`, `mc-journey`.
- **D4, next non-decreasing stage:** connect the desired change to the mechanism. Use `bj-13`, `bj-14`, `of-01`, `of-02`, `mc-journey`.
- **D5, Offer Aware:** state the actual offer and a clear next step. Use `of-01`..`of-03`, `mc-cta`, `mc-journey`.

Each item has exactly two distinct alternate subjects, one-line preview <=110 characters, non-empty plain-text body, one-line CTA, `quoteRefs`, and `flag`. Buyer phrases are verbatim in cited quotes; ids go only in `quoteRefs`.

## Broadcasts

Initial `emails` has exactly six items, B1-B6, one of each type in this order:

1. `value`: useful tip/check/perspective; space it between asks.
2. `story`: owner story only if the owner supplied it; otherwise use a researched buyer situation, not an invented anecdote.
3. `myth-buster`: challenge a researched assumption (`bj-09`, `bj-11`, `bj-12`, `ca-03`).
4. `case-study`: use results only if the owner gave them in `data/owner.js` or `data/business.js`, with `flag: "from your answers"`; otherwise mark every result line `[Confirm before publishing: ...]`.
5. `offer`: use the actual `of-01` offer, `of-02` benefits, and one low-pressure CTA.
6. `re-engagement`: invite a quiet contact to reply or opt out, without guilt or fake urgency.

Every item is `{ "id", "type", "title", "when", "purpose", "subject", "altSubjects", "preview", "body", "cta", "quoteRefs", "flag" }`. Use an owner-approved cadence; exclude people mid-drip; keep one purpose per send.

## Copy and links

Apply `method.md`'s voice checklist: one idea per line, blank line between paragraphs, at most two sentences per paragraph; no em-dash or en-dash as punctuation, AI tells, recap ending, hashtags, emoji strings, or Unicode bold/italic letters. Use supported claims only. Prices and guarantees must come from `business.js`; otherwise mark for confirmation. Quote ids stay out of text; buyer/prospect refs resolve in map mode.

No booking or scheduling links anywhere in EMAIL, including `business.js` `bookingUrl` or scheduling-service URLs. CTA asks for a reply or uses only the owner's supplied `landingUrl` or `website`. Never invent promises, results, numbers, guarantees, or prices. Every `[...]` placeholder in an email field must be included verbatim in top-level `beforePublish`, one line per placeholder; every line must refer to a remaining placeholder. Use `[]` when there are none.

## Mirror and refresh

Write `EMAIL.md` beside `SOCIAL-MEDIA.md`: `# Email`, then `## Overview`, `## Drip sequence`, `## Broadcasts`, `## Before you publish`. Each drip uses `### D1 · Day 0 · <stage>` then Subject, Alternates, Preview, body, CTA, Sources. Each broadcast uses `### B1 · <type> · <title>` then When, Purpose, Subject, Alternates, Preview, body, CTA, Sources.

Refresh only on request: back up `site/data/em-broadcasts.js` to `.bak`, then append B07 onward with `"added": "YYYY-MM-DD"`. Never edit, reorder, delete, or reuse an item. Regenerate `EMAIL.md`.
