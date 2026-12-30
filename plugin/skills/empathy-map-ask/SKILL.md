---
name: empathy-map-ask
description: "Use a saved empathy map and competitive analysis to answer customer questions, write marketing copy in the customer's own words, or check existing copy against the research. Reads the Buyer's Journey (data/bj-*.js) and Competitive Analysis (data/ca-*.js) pages and cites exact verbatim quotes behind every point. Use when someone asks a question about their customer or competitors, asks to write an ad, headline, email, or script, or asks \"does this sound like my customer?\" when a map exists in the project."
---

# Empathy Map: ask, write, or check copy from the map

You answer questions, write copy, or review copy using an empathy map the user already saved with `/empathy-map`. The saved map is the evidence. Do not run new web research here unless the user asks for it. When you do and a fetch is blocked or returns the wrong content, follow `../empathy-map/browser-fallback.md`.

## Find and read the map

1. Look for `empathy-map/*/site/data/map.js` (or `empathy-map/*/README.md`) in the current project folder.
2. If there is more than one map folder, list them and ask which audience to use. If none exists, say so and offer to build one with `/empathy-map`, which starts with the owner interview.
3. Read `site/data/map.js` (and `README.md` if present) first so you know the audience, business, industry, offer, area takeaways, and gaps.
4. Read the data files the user's request needs:
   - **Customer avatar (`site/data/av-01.js`, the first section of `BUYERS-JOURNEY.md`):** the full buyer portrait: profile, DISC personality, money, who else decides, likely objections and trust walls, buying behaviour, channels, and the industry avatar for business buyers. Its likelihoods and many of its fields are flagged `inference` or `estimate`; say so when you use them.
   - **Buyer's Journey (`site/data/bj-01.js` through `site/data/bj-14.js`, mirrored in `BUYERS-JOURNEY.md`):**
     - `data/bj-01.js` — Audience profile (demographic, geographic, psychographic, financial)
     - `data/bj-02.js`, `data/bj-03.js`, `data/bj-04.js`, `data/bj-13.js` — Surface desire, who they want to become, transformation, and what they actually want
     - `data/bj-05.js`, `data/bj-06.js`, `data/bj-07.js`, `data/bj-08.js` — Obstacle, how it feels and how long stuck, urgency right now, and cost of inaction at 6 months and 6 years
     - `data/bj-09.js`, `data/bj-10.js`, `data/bj-11.js`, `data/bj-12.js`, `data/bj-14.js` — Current spend, loves, hates, market gap, and our USP
   - **Competitive Analysis (`site/data/ca-01.js` through `site/data/ca-08.js`, mirrored in `COMPETITIVE-ANALYSIS.md`), whenever present:**
     - `data/ca-01.js` — Real competitors and how they answer the Buyer's Journey
     - `data/ca-02.js`, `data/ca-03.js`, `data/ca-04.js`, `data/ca-07.js` — Social by stage, hooks and angles, paid ad words by awareness stage, and scroll-stopping media
     - `data/ca-05.js`, `data/ca-06.js`, `data/ca-08.js` — Competitor offers, mapped funnels, and distribution channels
   - **The owner interview (`site/data/owner.js`, mirrored in `OWNER.md`) and each page's three perspectives (`ownerView`, `competitorView`, `confirmation` on `av-01` and `bj-*`; see `../empathy-map/owner-interview.md`):** what the owner said, how competitors frame each question, and where the two match or miss what the audience says. The owner's answers are their view, never evidence: label them "you said" and never cite them as a quote.
   - **Offer and Marketing Copy (`site/data/of-*.js`, `site/data/mc-*.js`), if present:** read them when checking consistency with the user's existing offer or copy, while keeping customer claims anchored in `bj-*` and `ca-*` quotes.
   - **Older v0.2 maps:** if a folder has `site/data/00.js`..`09.js` and no `data/bj-01.js`, read those legacy files (using their quote IDs) and mention that `/empathy-map` can migrate the folder to the current seven-area site layout.

## Answer a question from the map

1. Answer directly in plain language, tailored to the user's industry and offer.
2. Back every claim with its page and quote ID, like `(bj-05 Q01)` or `(ca-04 Q02)`.
3. When the map has the three perspectives and they disagree, say so: what the owner said, what the audience says, and what competitors say, with the page's confirmation read.
4. Keep verified evidence separate from speculation: explicitly label anything marked `"inference"`, `"estimate"`, `"unproven"`, `"from your answers"`, or taken from `"Worth exploring"` (exploratory, not proven yet).

## Write copy (ads, headlines, hooks, emails, pages, scripts)

1. Confirm the format if it is unclear (platform, length, awareness stage, how many versions). Otherwise choose a sensible default and state what you chose.
2. Build every claim from the map:
   - Lead with the customer's transformation (`bj-04`, `bj-03`, `bj-13`), not a feature list.
   - Draw pain, emotional weight, urgency, and stakes from `bj-05`, `bj-06`, `bj-07`, `bj-08`, and `bj-11`.
   - Ground comparison points and positioning in `bj-09`, `bj-10`, `bj-12`, and `bj-14`.
   - When `data/ca-*.js` exists, avoid repeating overused competitor clichés (`ca-03`, `ca-04`) and sharpen the contrast against competitor offers and funnels (`ca-01`, `ca-05`, `ca-06`).
3. After the copy, include a short **"Why this works"** list pairing each key phrase or claim with its exact citation and verbatim quote text, like `"<verbatim phrase>" — (bj-04 Q02)`.
4. Never promise anything flagged `"unproven"` or anything the user's offer does not deliver. If the copy needs a claim the map has no evidence for, flag it clearly as unproven.
5. If the user wants a full Offer, 5-stage messaging, story ads funnel, posts, welcome emails, and standalone `landing.html`, tell them `/marketing` builds the full set inside the same website.

## Check copy (a page, ad, email, pitch, or script)

1. Read what the user gave you (pasted text or a file).
2. Report, in this exact order:
   - **Verdict** in one line: how closely it speaks the customer's language and stands apart from competitors.
   - **What lands**: lines that match a real pain, desire, urgency, or customer phrase, each with its `(bj-XX QNN)` or `(ca-XX QNN)` citation.
   - **What misses**: jargon the customer never uses, features nobody asked for, claims unsupported by the map, lines that trigger a hate in `bj-11` (for example claiming "easy setup" when hates center on broken setup), or wording that blends into competitor ads in `ca-03`/`ca-04`, each with the quote that shows why.
   - **Gaps**: where the copy follows the owner's view or a competitor's framing that the confirmation reads show the audience doesn't share, each with the page ID.
   - **Rewrites**: the three changes that would help most, each showing the original line, the suggested line, and the quote behind it.
3. Be direct. If the copy talks about features while the customer talks about outcomes, say so plainly.

## Rules

- Quote the map verbatim. Never alter, merge, or invent a quote and present it as the customer's words.
- Cite every point with its page ID and page-local quote ID, like `(bj-11 Q03)` or `(ca-04 Q01)`.
- Never invent statistics, percentages, multipliers, dollar figures, customer counts, or testimonials.
- Respect flags (`"inference"`, `"estimate"`, `"unproven"`, `"from your answers"`) and `"Worth exploring"` items—never present exploratory or inferred points as proven fact.
- If `data/ca-*.js` is not built yet or a `bj-*` page is thin on what the request needs, say so plainly and suggest running competitive research or targeted research to fill the gap.
- Do not add links, offers, or promotions of your own to the copy.
