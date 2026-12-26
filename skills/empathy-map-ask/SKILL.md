---
name: empathy-map-ask
description: Use a saved empathy map to write marketing in the customer's own words, or to check existing copy against it. Writes ads, headlines, hooks, emails, landing-page sections and video ideas, or reviews a page, ad or pitch and says what matches and what misses, always citing the quotes behind each point. Use when someone asks to write an ad or copy for their customer, or asks "does this sound like my customer?", and an empathy map exists in the project.
---

# Empathy Map: write or check copy from the map

You answer from an empathy map the user already saved with the `empathy-map` skill. The map is the evidence. You don't do new research here unless the user asks.

## Find the map

1. Look for `empathy-map/*/README.md` in the current project folder.
2. If there's more than one, ask which audience. If there's none, say so and offer to build one with the `empathy-map` skill.
3. Read the map's `README.md` first, then the steps the request needs: hates (03), wants (04), obstacle (05) and USP (08) cover most requests; add loves (02) and spend (01) for pricing and comparison copy.

## Write copy (ads, headlines, emails, pages, hooks, video ideas)

1. Confirm the format if it isn't clear (platform, length, how many versions). Otherwise pick a sensible default and say what you chose.
2. Build every claim from the map: the pain from 03 and 05, the outcome from 04, the promise from 08. Reuse the customer's own phrases where they fit.
3. After the copy, add a short **"Why this works"** list: each line names the phrase or claim and the quote behind it, like `"take a Tuesday off" — (04 W03)`, with the quote text.
4. Don't promise anything the map marks as a **proposal** or that the user's product doesn't do. If the copy needs a claim the map has no evidence for, flag it as unproven.

## Check copy (a page, ad, email, pitch or script)

1. Read what the user gave you (pasted text or a file).
2. Report, in this order:
   - **Verdict** in one line: how closely it speaks the customer's language.
   - **What lands**: lines that match a real pain, want or phrase, each with its quote ID.
   - **What misses**: jargon the customer never uses, benefits nobody asked for, pains that aren't in the map, claims that touch a hate (for example "easy setup" when the hates are about setup), each with the quote that shows why.
   - **Rewrites**: the three changes that would help most, each with the original line, the suggested line and the quote behind it.
3. Be direct. If the copy talks about features and the customer talks about outcomes, say so.

## Rules

- Quote the map exactly. Never invent or reword a quote and present it as the customer's words.
- Cite every point with its step and ID, like `(03 H04)`.
- If the map is thin on something the request needs, say so and suggest what research would fill it.
- Don't add links, offers or promotions of your own to the copy.
