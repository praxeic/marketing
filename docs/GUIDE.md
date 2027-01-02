# Read Your Customers' Minds — guide (0.13.0)

`/marketing` is the single first-run entry point. If the project has no saved research map, it runs the owner interview and complete research flow, then continues in the same run through Marketing messaging, Website build-out, Social media plan, Plan/Report, and both audits. You do not need to start `/marketing` a second time. The full sales page and its canonical wireframe live together in `wb-sales.js` under Website build-out. Existing users' legacy files stay untouched.

The local website's top menu is **Plan → Empathy Map → Marketing messaging → Website build-out → Social media plan**, followed by greyed-out **Funnel** and **Ads** placeholders. Registered special research areas appear under Empathy Map. The research map ships one helper tool: `fingerprint.mjs`.

## Install

### Claude Code

```text
/plugin marketplace add praxeic/marketing
/plugin install praxeic-marketing@praxeic
```

On Claude Code 2.1.275 or later, install in one step:

```text
/plugin install praxeic-marketing --marketplace praxeic/marketing
```

### ChatGPT / Codex

With the Codex CLI:

```text
codex plugin marketplace add praxeic/marketing
codex plugin add praxeic-marketing@praxeic
```

Then start Codex in your project folder. In ChatGPT, the plugin appears in the directory once listed.

## `/marketing` — complete first run

Start `/marketing` for the full first run. When there is no saved map, it first follows `/marketing-research`: the owner interview, all 14 Buyer's Journey pages (`bj-01`–`bj-14`), Customer Avatar (`av-01`), and all 8 Competitor pages (`ca-01`–`ca-08`). When that research is complete, it continues directly; do not stop to ask the owner to invoke `/marketing` again.

It then creates Marketing messaging from the saved map and owner facts; builds the Website plan, including the full Sales page wireframe and copy in `wb-sales`; creates the Social media plan and Plan/Report; and runs Website and Social audits on a first run. It preserves edited files and never guesses owner facts or buyer evidence.

**Website audit privacy:** ask only for pasted page text, screenshots, or the owner's answers. Never visit, fetch, scrape, crawl, or log into a site; a URL is not permission. If there is no website or the owner skips, do not write empty or stub `wb-audit.js` or `wb-implement.js` data. Mention the skip in the final summary and leave the site's built-in **Not built yet** fallback.

**Social audit privacy:** ask for screenshots of the owner's profiles/posts or their answers. Never fetch, scrape, log into, or audit someone else's profile. If the owner has no social accounts or skips, do not write an empty or stub `sm-audit.js`; mention the skip and leave the site's fallback.

Standalone `/marketing-research`, `/website-audit`, `/social-audit`, `/marketing-copy`, and `/practice*` remain available for focused reruns.

## `/marketing-research` — Empathy Map

Use this command for targeted research runs or to build the research foundation on its own. The owner interview records the owner's view separately from evidence. Research then answers the 14 Buyer's Journey questions, builds the Customer Avatar, and studies competitors with eight pages. Research quotes are verbatim, dated, source-linked, and checked; thin evidence is marked honestly rather than filled with guesses.

Use the map for the audience's category, not as permission to research the owner's site or accounts. Read public sources under the rules in `skills/marketing-research/browser-fallback.md`; if a source blocks access, record the gap and ask for pasted text rather than bypassing access controls.

## Marketing messaging and Website build-out

Marketing messaging turns verified buyer language and confirmed business details into a mission, pitch, story, call to action, five-stage journey, story ads, and a week of social posts. Every claim stays tied to evidence or clearly marked as an owner statement, inference, estimate, or unproven idea.

Website build-out plans the homepage, results, sales page, policies, contact, services, about, and team pages. `wb-sales.js` contains the complete sales-page `landing` object and an ordered `sections[]` list. Its frozen canonical section IDs are `headline`, `opener`, `cost`, `market-gap`, `better-way`, `clarity`, `benefits`, `offer-1`, `features`, `plan`, optional `offer-2`, `guarantee`, optional `urgency`, `faq`, `letter`, and `offer-final`. `wb-home` and `wb-services` reuse `wb-sales` FAQ, features, and clarity where useful; Social strategy S7 points to `wb-sales`.

## `/website-audit` — owner-provided evidence only

Paste page text, share screenshots, or answer checks such as whether a phone link works. The audit compares evidence with the Website plan, writes ranked `wb-audit` findings and `wb-implement` steps, and marks anything without evidence not checked. It never fetches, scrapes, crawls, or logs into a website.

## `/social-audit` — the owner's own activity

Share screenshots of the owner's profiles and recent posts and answer a few questions. It writes `sm-audit`, scores the seven-step method, shows up to three fixes, and can update the Social strategy plan. It never logs in, scrapes, posts, sends friend requests, or messages on the owner's behalf.

## `/marketing-copy` and `/practice*`

Use `/marketing-copy` for a one-off piece or a copy check grounded in saved research. Use `/practice` to select a customer conversation, cold call, or sales call; the specific `/practice-customer`, `/practice-cold-call`, and `/practice-sales-call` commands remain available. Practice uses the saved map and does not turn role-play into evidence.

## Local files

Each map lives under `empathy-map/<audience-slug>/` in the owner's project. The main files include:

- `OWNER.md` and `BUSINESS.md`: the owner's statements, not research evidence.
- `BUYERS-JOURNEY.md` and `COMPETITIVE-ANALYSIS.md`: plain-text research mirrors.
- `MARKETING-COPY.md` and `SOCIAL-MEDIA.md`: current messaging and social plan mirrors.
- `site/index.html`: local site home, opened directly from disk.
- `site/website.html`, `site/website-audit.html`, and `site/website-implementation.html`: Website plan and evidence-only audit pages.
- `site/data/wb-sales.js`: full Sales page copy and wireframe data.
- `practice/`: reports and transcripts from practice sessions.

The plugin has no background service, tracking, or automatic sends. The local site works from disk. Keep owner data local and use only the evidence authorized for each task.

## Why the method is careful

- **Category first:** buyer research studies the category, not the owner's brand.
- **Owner view is not evidence:** interview answers are labeled separately from buyer and competitor statements.
- **Verbatim with receipts:** research claims cite exact quotes, sources, and dates.
- **No invented promises:** owner-confirmed details supply business facts; unknown terms remain clearly marked for confirmation.
- **Honest limits:** missing evidence, blocked pages, and skipped audits are reported as gaps; no data stubs are created to disguise a skip.

## What's inside the repository

- `plugin/skills/marketing-research/`: owner interview, research methods, data format, website template, and the single map helper tool, all packed as Markdown.
- `plugin/skills/marketing/`: `/marketing` first-run routing, Marketing messaging, Website build-out, Social plan, and Plan/Report guidance.
- `plugin/skills/website-audit/` and `plugin/skills/social-audit/`: privacy-preserving owner-evidence audits.
- `plugin/skills/marketing-copy/` and `plugin/skills/practice*/`: targeted copy and rehearsal skills.
- `examples/sample-map/`: complete local sample project.
- `scripts/`: repository checks and packing tools.
