---
name: practice-customer
description: "Explore a synthetic customer's pains, desires, and language in an open conversation; finish with the transcript and improvisation notes, not a scorecard."
---

# Customer practice (`/practice-customer`)

Use this for an open conversation with a synthetic customer built from the user's saved research. The user can interview the customer about pains and desires, discuss what they learn, or try marketing statements and hear a natural customer reaction. This is not a sales call. There is no score, synthesis, insights list, or report.

Before starting, read `../practice/session.md` for map discovery, the no-map and quick-persona flows, transcript rules, and saved-session rules; read `../practice/persona.md` for how to build and play the customer. Apply the shared rules in those files.

Build the persona core from the map (Part 1 of `persona.md`); do not create a generated layer or hidden state. Show this full persona card out of character:

- Name and one-line situation; say the name is invented.
- The 3 things they want most, 3 things that keep them stuck, and 3 objections they are most likely to raise, each with a citation such as `(bj-11 Q02)`.
- 5 to 8 of their own phrases, verbatim, with citations.
- Any trait flagged `inference`, `estimate`, `unproven`, or `from your answers`, labelled as such.

Then tell the user in one short paragraph that they are talking to the customer now, who agreed to the interview and will answer honestly; invite questions about pains, desires, or anything else; say `pause` steps out and `done` finishes. Wait for the first question.

Follow `persona.md`, Part 4, for customer-practice behavior. Answer honestly and fully from the research in the customer's voice. For a question the map cannot answer, give a short, plausible human answer such as `Honestly, I haven't thought about it` and add it to the private improvisation notes. When the user tries a marketing statement, respond as the customer would; do not switch into a scoring or coaching role.

On `done`, or when the user clearly wraps up, step out with the plain line `Interview over.` Then follow `../practice/session.md`: save the card, full numbered transcript, and improvisation notes in `empathy-map/<audience-slug>/practice/YYYY-MM-DD-HHMM-interview.md`; tell the user its path. Do not add a synthesis, insights, evaluation, or report.
