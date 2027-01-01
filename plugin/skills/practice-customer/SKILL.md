---
name: practice-customer
description: "Explore a synthetic customer's pains, desires, and language in an open conversation; finish with the transcript and improvisation notes, not a scorecard. Use to interview or role-play a customer persona built from your research."
---

# Customer practice (/practice-customer)

Use for an open conversation with a research-grounded customer persona. The user may interview them or test marketing statements and hear a natural reaction. This is not a sales call: no score, synthesis, insights list, or report.

Follow `../practice/session.md` and `../practice/persona.md` for discovery, setup, persona, transcript, and saving.

Build only the map-grounded core (Part 1 of `persona.md`); no generated layer or hidden state. Show this full out-of-character card:
- Invented name and one-line situation.
- Their 3 strongest wants, 3 obstacles, and 3 likely objections, each cited (for example, `(bj-11 Q02)`).
- 5–8 verbatim customer phrases with citations.
- Any `inference`, `estimate`, `unproven`, or `from your answers` trait, labelled.

Use its customer setup. Answer fully and honestly from research; when evidence is missing, give a brief plausible human answer (for example, `Honestly, I haven't thought about it`) and note it privately. Never coach or score a copy test.

When the selected map's `site/data/practice-customer.js` exists and passes its data checks, reuse its invented first name, role, situation, and cited quote as the starting persona card. Keep those fields verbatim, then build the remaining wants, obstacles, objections, and phrases from the same saved research. Do not rewrite the site file or use its three copy lines as evidence; they are practice prompts, not buyer statements. If the card is missing or invalid, follow the normal map-based setup in `../practice/persona.md` and report the missing/invalid file rather than guessing.

On `done` or a clear wrap-up, step out and say exactly `Interview over.` Save the card, full transcript, and improvisation notes as `../practice/session.md` directs, then append the session to the marketing site's practice page using `../practice/report-site.md`. Give both paths.
