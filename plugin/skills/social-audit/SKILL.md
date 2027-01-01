---
name: social-audit
description: "Audit my social media or check my social accounts from my screenshots and answers."
---

# Social audit (`/social-audit`)

Audit only the owner's social activity against the seven-step method. Read `/marketing` Step 1 to locate the owner's `empathy-map/<slug>/site/`; use `../marketing/social.md` and `../marketing/method.md` for the seven steps and `../marketing-research/data-format.md` for site data. Do not rewrite those rules here.

## Evidence first

Use screenshots the owner supplies of their own profiles and recent posts, on any platform, plus their answers. Ask for these counts: groups joined; group posts per day; friend requests per day; new conversations per day; reply time. Also ask: “How do you book a call, and what do you send before it?” Use the counts for steps 1–3 and 5 and reply timing; use the call answer for steps 6–7. Check step 4 and post evidence from screenshots. Record a number only if the owner states it or it is legible in a screenshot; never derive one from platform norms.

If there are no screenshots and no answers, ask for them and write nothing. A screenshot of someone else's account is not permission to audit it: explain that only the owner's accounts can be checked and stop. If a screenshot is blurry or cropped, mark only what cannot be read `Not checked`.

Never fetch, scrape, log into, or otherwise access a social profile. Never automate posting, friending, or messaging. Never quote or save another person's name or message visible in a screenshot. Keep only the owner's post text needed for the audit; use drawn thumbnails, never embed screenshots.

## Score, fix, rewrite

Score the seven steps in the exact order and meaning in `../marketing/social.md`. In `data/sm-audit.js`, use these state values: `doing`, `partly`, `not-yet`, `not-checked`. Each checked step needs one short `saw` evidence line and its `src` (`Screenshot N` or `Your answer`). If answers conflict with a screenshot, trust the screenshot and note the conflict. With no evidence for a step, use `not-checked`; leave its counts, units, aim, and evidence blank. A platform with no evidence is name-only, which the page shows as `Not checked`; never add guessed counts or scores.

List at most three ranked fixes. Each fix needs the evidence (`quote` from the owner's post or `seen` from a screenshot), why it hurts, an exact action, and `pages` containing existing helper-page IDs. Rewrite two or three of the owner's posts with a verdict and the improved text. Use customer wording from saved research data; quote it exactly, put exact phrases in `words`, and cite the source in `ref`. If the research cannot support the wording, do not invent a quote or claim; ask for the missing research instead. Never include other people's names or private messages.

Keep the current run at the top level. The page renders `basis`, `gap`, `blind`, `steps`, `reply`, `fixes`, `posts`, `platforms`, `order`, and `answers`; set `id`, `built`, and `source: "audit"` for the data file and validator. The page ignores `example` and does not render `business`. `basis` has screenshot/answer counts and run dates; `order` contains the seven IDs only. The page compares the latest history entry with the current top-level `steps`; do not add a derived `change` field.

For every re-run, first append the previous current run to top-level `history` as `{ on: basis.on, steps: { S1: state, S2: state, S3: state, S4: state, S5: state, S6: state, S7: state } }`, using each prior top-level step's `id` and `state`. Keep the existing history entries, append only, and never delete or reorder them. Then replace the top-level current run with the new audit, leaving its `steps` as the seven current step objects. History dates are valid `YYYY-MM-DD` dates in oldest-first order; `partly` is a checked state and `not-checked` is unchecked.

Set `basis.next` to the next re-run date.

## Update the strategy plan

In `data/sm-strategy.js`, update existing `plan.steps` by `id` only; never reorder or append steps. For every audited `doing` step set `done: true` and `doneOn` to the audit date. If a prior tick is no longer supported by the audit, set `done: false` and `doneOn: ""`; the audit's evidence is the note for that untick. Preserve correct existing ticks. `SocialStrategyPage` reads `plan.steps[].done` and `doneOn`; its Up next is the first unticked step in the original method order. Never set an audit `order` by rearranging the strategy data.
