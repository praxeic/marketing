---
name: social-audit
description: "Audit my social media or check my social accounts from my screenshots and answers."
---

# Social audit (`/social-audit`)

Audit only the owner's social activity against the seven-step method. Read `/marketing` Step 1 to locate the owner's `empathy-map/<slug>/site/`; use `../marketing/social.md` and `../marketing/method.md` for the seven steps and `../marketing-research/data-format.md` for site data. Do not rewrite those rules here.

## Evidence first

Ask for screenshots of recent posts and profiles on any platform, plus seven short answers: groups joined; group posts per day; friend requests per day; new conversations per day; reply time; how a call is booked; what is sent before it. Use answers for steps 1–3 and 5–7; check step 4 and post evidence from screenshots. Record numbers only when stated by the owner or legible in a screenshot; never infer them from norms.

If the owner gives those answers without screenshots (first run or rerun), write a truthful answers-only `sm-audit.js`: `basis.screenshots: 0`, `basis.answers: true`, `posts: []`, and `blind` stating no screenshots were provided (answers-only). Mark answer-supported steps checked with `src: "Your answer"`; mark unchecked steps, including step 4 and anything needing screenshots, `not-checked`, with counts, units, aim, fix, saw, and src blank. Update `sm-strategy.js` ticks for `doing` steps. Do not invent post evidence or add an empty rewrite section. If the owner has no social accounts and skips all answers, write nothing: no empty/stub `sm-audit.js`. If there are accounts but neither screenshots nor answers, ask for them and write nothing. A screenshot of someone else's account is not permission to audit it: explain that only the owner's accounts can be checked and stop. If a screenshot is blurry or cropped, mark only what cannot be read `not-checked`. With profile-only screenshots, leave `posts` empty and explain why in `blind`.

Never fetch, scrape, log into, or otherwise access a social profile. Never automate posting, friending, or messaging. Never quote or save another person's name or message visible in a screenshot. Keep only the owner's post text needed for the audit; use drawn thumbnails, never embed screenshots.

## Score, fix, rewrite

Score the seven steps in `../marketing/social.md` method order. Keep `steps` in that order; `order` contains all seven IDs, Doing steps first, then gaps by fix priority (its first non-Doing ID is the first gap). Data keys are documented in `../marketing-research/data-format.md`. Use states `doing`, `partly`, `not-yet`, `not-checked`. Each checked step needs one short `saw` evidence line and `src` (`Screenshot N` or `Your answer`). If answers conflict with a screenshot, trust the screenshot and note the conflict. With no evidence for a step, use `not-checked`; leave its counts, units, aim, and evidence blank. A platform with no evidence is name-only, which the page shows as `Not checked`; never add guessed counts or scores.

List at most three ranked fixes. Each needs evidence (`quote` from the owner's post or `seen` from a screenshot), why it hurts, an exact action, and existing helper-page IDs in `pages`. Rewrite two or three owner posts only when post evidence is available; include a verdict and improved text. Run each rewrite through the Human critic pass in `../marketing/method.md`. Use customer wording from saved research; quote exactly in `words` and cite it in `ref`. If research cannot support the wording, do not invent a quote or claim; ask for missing research. Never include other people's names or private messages.

Keep the current run at the top level. When an audit exists, Social strategy's Up next is the first unticked ID in audit `order`; never reorder the plan's step list. The page compares the latest history entry with current `steps`; do not add a derived `change` field.

For every re-run, first append the previous current run to top-level `history` as `{ on: basis.on, steps: { S1: state, S2: state, S3: state, S4: state, S5: state, S6: state, S7: state } }`, using each prior top-level step's `id` and `state`. Keep the existing history entries, append only, and never delete or reorder them. Then replace the top-level current run with the new audit, leaving its `steps` as the seven current step objects. History dates are valid `YYYY-MM-DD` dates in oldest-first order; `partly` is a checked state and `not-checked` is unchecked.

Before a re-run rewrites `data/sm-audit.js`, save `sm-audit.js.bak`. Set `basis.next` to the next re-run date.

## Update the strategy plan

In `data/sm-strategy.js`, update existing `plan.steps` by `id` only; never reorder or append steps. For every audited `doing` step set `done: true` and `doneOn` to the audit date. If a prior tick is no longer supported by the audit, set `done: false` and `doneOn: ""`; the audit's evidence is the note for that untick. Preserve correct existing ticks. Serialize with `JSON.stringify` and run `node --check` on each file (without Node, check that each file is one valid call with valid JSON). Save `sm-strategy.js.bak` before editing. If `sm-strategy.js` is missing or corrupt, skip the plan update and say so.
