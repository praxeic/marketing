# Changelog

## 0.3.0 — 2026-12-27

- New `/marketing` skill (`skills/marketing/`, invoked as `/empathy-map:marketing` in Claude Code or `marketing` in Codex): go from knowing your customers to having your whole marketing written in their words.
- Adds 10 marketing pages to the local website under a new **Marketing** nav group: mission statement (owner-facing), elevator pitch, marketing story, call to action, ICP description, 5-stage buyer's journey messaging, problem-aware ad, sales landing page, a week of 7 social posts, and a 3–5 email welcome sequence (Problem Aware to Offer Aware).
- Generates a standalone publishable `landing.html` with a transformation-first headline, story, audience-language proof, objections, CTA, lead-form markup with connect instructions, and zero external requests.
- No-map interview path: offers `/empathy-map` first, or walks through a resumable one-question-at-a-time interview and labels answer-sourced copy as "from your answers".
- Never-overwrite behaviour: builds only missing marketing pages, preserves existing and user-edited files, and refreshes only when explicitly asked.
- Every marketing claim cites verbatim map quotes or carries a visible flag; no invented stats, testimonials or prices.
- Extended `scripts/validate.mjs` to enforce the 3-skill layout, 0.3.0 manifest parity, marketing template/data structure, verbatim quoted-phrase verification, email stage ordering, standalone `landing.html` checks, and banned-term/no-stats rules.

## 0.2.1 — 2026-12-27

- Listing copy now leads with what you get: every plugin and marketplace description, and the README headline, open with "Know exactly what to say to get your customers to want to buy your stuff." The Codex short description (30-character limit) reads "Know exactly what to say". No skill, method or sample changes.

## 0.2.0 — 2026-12-26

- Browser fallback for blocked sites. The research step fetches normally first; when a site answers 403 or 429, shows a bot check, or sends only a JavaScript shell (as Reddit, Trustpilot, G2 and Capterra did in the first sample run), it opens the public page with the host AI's browser tool and copies quotes verbatim from the rendered page, recording the URL and "via browser, accessed <date>". Same quote-confirmation rules as every other source.
- With no browser tool, skipped sites are listed in the map's honesty notes with a suggestion to enable one, and the run continues.
- Guardrails: public pages only; never solve a CAPTCHA or work around a bot check; login walls go to the user (clear it in their own browser or skip); never post, vote or message; slow, polite pace; close opened tabs.
- Sample map re-run with the browser fallback: adds Reddit and Trustpilot quotes, verified verbatim against the live pages.

## 0.1.0 — 2026-12-26

First version.

- `empathy-map` skill: runs the empathy-map method (ICP, category spend, loves, hates, wants and meaning, obstacle and emotional pain, transformation, market gap, USP/topic/offer, content topics) from verbatim public quotes and saves it as Markdown in the project.
- Local website template: opens from disk with no server or network; overview, one page per step, and searchable quotes.
- `empathy-map-ask` skill: writes or checks marketing copy against a saved map, citing quotes.
- Packaging for Claude Code and ChatGPT / Codex from one shared `skills/` folder. Skills only: no hooks, no MCP servers.
- `scripts/validate.mjs`: manifest, policy and website checks.

Made by [Praxeic](https://free-ai-employee.praxeic.com/?utm_source=claude_plugin).
