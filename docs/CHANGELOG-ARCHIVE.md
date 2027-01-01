# Changelog archive

Notes for 0.10.1 and earlier moved out of `plugin/CHANGELOG.md` in 0.4.2, 0.6.0, 0.6.1, 0.6.4, 0.7.0 and 0.11.0 to keep the plugin folder under its 500 KiB limit. Newer releases are in `plugin/CHANGELOG.md`.

## 0.10.1 — 2026-12-31

- **Sharp home headline.** The home insight is one plain buyer claim, 14 words max; the validator fails lists, parentheses and priority counts.

## 0.10.0 — 2026-12-30

- **Research site redesign.** The skills generate the focus report from verified research, a three-phase implementation plan from the generated marketing kit, and a research-grounded customer practice card. The validator checks cited quotes, page links, copy-line provenance, and existing no-invented-promise rules; `/practice-customer` can reuse the saved persona.

## 0.9.1 — 2026-12-30

- **Prospecting tracker.** The tracker page notice now also links to the free Praxeic Social Media Tracker in Google Sheets ("Get the Google Sheets tracker: Make your own copy"), for owners who prefer a spreadsheet.

## 0.9.0 — 2026-12-30

- **Research homepage.** Show the client's business name followed by “Audience” in the overview heading and browser tab title; keep the audience description as the subtitle.
- **Special research requests.** Focused channel, topic, and purpose research reuses the existing empathy map method and generic page renderer, with an optional data-driven registry, namespaced pages, grouped navigation, and an evidence-linked takeaway page.
- **Research site.** Added optional registry loading with legacy-site fallback, responsive horizontal top navigation, empty-evidence honesty, and safe request labels and slugs.
- **Routing and safeguards.** `/marketing` and `/marketing-copy` route focused research requests to `/marketing-research`; every tool-running skill states the install-with-consent rule.

## 0.8.0 — 2026-12-30

- **Email area.** Added a method overview, five-email drip sequence, and six broadcast types, with quote-backed copy rules, placeholders, a Markdown mirror, and validation. The welcome sequence now lives in the drip.
- **Marketing Copy.** Removed the welcome-email page; EMAIL now owns drip and broadcast content.
- **Local site.** Replaced the Email placeholders with three data-backed pages and grouped navigation.

## 0.7.0 — 2026-12-29

- **Marketing toolkit commands.** `/marketing` is the general starting point and router; it keeps building the Offer, Marketing Copy, Social Media, and standalone sales page, and routes research, copy, and practice to the best-fit skill.
- Renamed: `/empathy-map` -> `/marketing-research`, `/empathy-map-ask` -> `/marketing-copy`; practice modes are now `/practice-customer`, `/practice-cold-call`, `/practice-sales-call` with `/practice` as router.
- `/marketing-copy` writes or checks ads, emails, headlines, posts, page sections, and other marketing copy against saved research, with cited evidence and no invented promises.

Older release notes (0.6.5 and earlier): `docs/CHANGELOG-ARCHIVE.md` in the repository.

## 0.6.5 — 2026-12-29

- Generated site pages now have a Praxeic header, seven-area top menu (Research, General, Social Media, Website, Email, Ads, Funnel; Offer pages now under Website, story ads under Ads), area-only sidebar with labelled groups for Research (Customer, Empathy map, Spending, Market gap & USP, Competitors) and Social Media (Strategy, Posts, Conversations, Planning), and Website, Email and Funnel pages/placeholders.
- The header is one slim full-width row above the sidebar: praxeıc wordmark, the top menu, and a "Get support" button (praxeic.com/services, new tab). The business blurb is gone from the header. Not on `landing.html`.
- Sites and sample output never carry a "not a real business" disclaimer; `scripts/validate.mjs` fails that wording in shipped skill text, the template and the sample.
- CSS-drawn wordmark uses installed/local fonts only; the site stays fully offline, with zero network requests and no font files shipped.
- Fixed doubled quote marks in the sample.

## 0.6.4 — 2026-12-29

- **Booking DMs use SPIN:** Situation, Pain, Implication and Need questions, one short message each (1 to 2 other wordings, then wait for their reply), then a day and time for a call you book by hand. `scripts/validate.mjs` checks the order, the questions and the close. Sample regenerated.

## 0.6.3 — 2026-12-29

- **Social cover timeline = your 7 steps.** Join groups; post in each group daily (value and booster posts); up to 100 connections a day; 1 to 2 personal profile posts a day (solution, results and offer); 10 to 20 new Messenger conversations a day with friends only; in those conversations find the pain, suggest a time for a quick call and book it yourself; after booking, send the landing page video. The old "trigger emotions" step is gone; pain hooks stay only in group posts.
- **Profile posts are solution-focused:** they lead with what you're working on, a result or the offer, never the pain. Offers ask for a comment or a message.
- **No booking or scheduling links in the Social area.** DM scripts find the pain, then suggest a specific call time; you book it by hand.
- `scripts/validate.mjs` checks the 7 steps by meaning (timeline and method block), pain-first profile posts, offer and booking-reply wording, 1 to 2 profile posts a day on the calendar, and fails any booking or scheduling URL in `sm-*` data. Coffee-shop sample regenerated.

## 0.6.2 — 2026-12-29

- **Social refresh mode.** Run `/marketing` again and ask for more posts or this or next month's calendar: it goes straight to refresh (no re-interview, no re-research), asks once what was posted or skipped, and appends new posts with new ids and new calendar dates. Nothing already written is deleted or rewritten; the tracker keeps every row. Rules in `skills/marketing/social.md`.
- The posting calendar shows the current month first, then what's coming up, then History by month with each entry's status (scheduled, posted or skipped) and its post link.
- `scripts/validate.mjs` checks statuses, the current month, unique hooks and titles, and that posts, days and tracker rows are append-only versus the `.bak` backup. The plugin README is shorter; the full guide moved to `docs/GUIDE.md`.

## 0.6.1 — 2026-12-29

- **Social strategy is the SOCIAL MEDIA cover page.** Goal: book more appointments, with positive, value-first outreach, not reposted content. A 7-step timeline to tick (join groups, post in each group daily, up to 100 connections a day, 1 to 2 profile posts a day, 10 to 20 new Messenger conversations a day with friends only, book the appointment, send them to the sales page before the call), each linked to its page or script. Ticks live in `data/sm-strategy.js` (`plan.steps`); the AI ticks a step when you say it's done.
- Merges the Business page (0.5.1): with `data/business.js` saved, social posts and scripts have no `[...]` placeholders; missing details are written around.
- Generated site only: the Prospecting tracker opens with a note linking Praxeic's free AI employee setup; every footer keeps the credit and that link and adds Support, Contact and Privacy Policy.
- Places research follows the browser-fallback rule, with a Facebook caution (read only, slow, never automate, stop at any checkpoint). `scripts/validate.mjs` checks the ticks, ready-mode social text, footer, note and `#anchor` links. Older notes moved to `docs/CHANGELOG-ARCHIVE.md`.

## 0.6.0 — 2026-12-29

- **New Social Media area: a done-for-you plan to book appointments from organic social.** Seven pages in a new SOCIAL MEDIA sidebar group: Social strategy (the method and a per-platform table), Where to post (real communities checked in the browser, with status, activity and self-promotion rules), Group posts (booster true/false or one-word questions from the audience's myths, each followed by its value post), Profile posts (solution, results, offer), DM and pre-call scripts, Posting calendar (each day's posts linked, plus an agenda), and Prospecting tracker (appointments goal, printable post log, totals by group vs profile post and by place). Rules: `skills/marketing/social.md`; mirror: `SOCIAL-MEDIA.md`.
- Posts come close to ready to post, with business details filled in and `[Your booking link]` / `[Your sales page link]` until given. Strategy, calendar and tracker are labelled "The method, not evidence".
- `scripts/validate.mjs` checks the new shapes (verified place links, post anchors, booster then value, no links in group posts, links on offers and scripts, calendar refs, whole-number tracker counts). The sample map has a dry run. Release notes for 0.4.3 and earlier moved to `docs/CHANGELOG-ARCHIVE.md`.

## 0.5.1 — 2026-12-29

- **Business page, so the sales page is ready to use.** A new **Business** sidebar link under the Customer avatar (`business.html`, `data/business.js`, mirrored in `BUSINESS.md`) holds the owner's own details: business name, website, phone, email, address, city and service area, hours, license or qualifications, your name and title, offer name and price, guarantee, primary call to action, landing and booking page links, social profiles, and logo and photo paths. They are labelled as the owner's statements, never evidence.
- No second interview: the name, web addresses and offer come from the owner interview, and `/marketing` asks for anything still missing once, in one short batch the owner can skip, before writing any copy. It never asks twice.
- With the details saved, `landing.html` has no bracket placeholders: it fills the business name, price, guarantee and sign-off, points every "YES! I want my ..." button at the booking page, replaces the unconnected form with the owner's booking link, phone, email, hours and area, and leaves out testimonial and image slots (the owner's photo or logo shows when given). Skipped details are simply left out so the letter reads naturally. Copy pages show the details they use, linked to the Business page, and the posts, emails and call to action use the owner's own CTA and contact details. Without a Business page the sales page works as before.
- `scripts/validate.mjs` checks the `business.js` shape and `BUSINESS.md`, that a ready `landing.html` has no placeholders and links only to the owner's own pages, phone and email, and runs fixtures that bad business data and a ready page with a leftover placeholder are refused. The sample map has a fictional Business page and a ready sales page.

## 0.5.0 — 2026-12-29

- **Owner interview first, no quick mode.** `/marketing` and `/empathy-map` open a new map with "Awesome. I'm going to do a deep dive on your target audience and your industry..." and interview the owner in seven questions, one at a time: ideal audience, what they know about them, who they target, business name and web addresses, offer, the audience's big obstacle, and their desires. Answers are saved after each reply to `site/data/owner.js` and mirrored in `OWNER.md`, then reused by every research page, `/practice` and `/empathy-map-ask`. The 10-question copy-only interview is retired: `/marketing` now runs the full research before writing copy, and older quick-interview folders have their answers reused as the owner interview. The one shared rule is `skills/empathy-map/owner-interview.md`.
- **Three perspectives on every research page.** Each Buyer's Journey page and the Customer avatar show "What you said" (the owner's view, labelled "Your view, not evidence"), "What your audience says" (verbatim quotes, as before), and "What your competitors say" (competitor-voice quotes from the Competitive Analysis, each with its source and date), then a Confirmation read: whether competitors confirm, contradict, are mixed or silent, and whether the owner's view matches, partly matches, misses or was not said. Competitive Analysis is now part of every new map. `BUYERS-JOURNEY.md` carries the same sections.
- Page shells load only `assets/site.js`, which adds every data file itself (in order), cutting about 49 KB from the plugin.
- `scripts/validate.mjs` enforces `owner.js` (seven keys in order), `OWNER.md`, the perspective fields on every `av-01` and `bj-*` page, competitor refs that resolve only to `ca-*` competitor quotes, verdict values, the rendered section order, and the shared owner-interview rule, with fixtures that broken pages are refused. The sample map has a fictional owner interview and the three perspectives on all 14 Buyer's Journey pages.

Release notes for 0.4.3 and earlier are in `docs/CHANGELOG-ARCHIVE.md` in the plugin repository.

## 0.4.3 — 2026-12-29

- `/practice` sales-call rules close the gaps a winning-call test found: when Q2 is a yes, repeatable `own ability` drops, what counts as handled (Finance, Trust), a partner joining the call, money sources rolled by money situation, earmarked money release, and exact paid-in-full, two-pay and promise bands. Reports score `Getting paid` on a rubric and mark isolation `n/a` after a clean ask.

## 0.4.2 — 2026-12-29

- New **Customer avatar** page (`av-01`, `avatar.html`), its own sidebar link right under Overview and a card at the top of the Overview. It covers demographics, geographics, psychographics, likely DISC personality with how they talk and decide, the financial picture (gross, after payroll or tax, after bills, typical budget, how they pay), money and time situation, where the money sits (cash, earmarked, credit card, 401k, HELOC, loan), who else decides, likely objections (time, finance, decision power, trust) and trust walls (all nine), A to B, buying behaviour, trusted alternatives, media and channels, a day in the life, and an industry avatar for business buyers (skipped, with the reason, for households). Each tagged item carries a `high`, `medium`, or `low` likelihood, shown as a chip and summed up in a "Most likely, at a glance" box.
- Evidence rules: the avatar reuses Buyer's Journey quotes through `quoteRefs`, researches only the gaps (`method.md`), and may quote public statistics as a new `data` voice (shown as "Public data"). Every item is quote-backed or flagged `estimate`, `inference`, or `unproven`; unquoted figures must be flagged.
- `/practice` rolls its hidden persona traits from the avatar's likelihoods (high 3, medium 2, low 1) and falls back to even rolls when the page or a section is missing.
- Older maps get the page on re-run: refreshing `assets/site.js` adds the sidebar link everywhere and loads `data/av-01.js` even from older page shells; the empathy-map skill builds the page from the existing quotes.
- `scripts/validate.mjs` enforces the 18 avatar sections, labels, tags, likelihoods and flags, and runs fixture tests that a complete avatar passes and broken ones are refused. The sample map has no avatar yet (no re-checked avatar research was run for it).
- Release notes for 0.3.8 and earlier moved to `docs/CHANGELOG-ARCHIVE.md` in the plugin repository to keep the plugin under its 500 KiB size limit.

## 0.4.1 — 2026-12-29

- `/practice` now has three modes. **Mock interview:** ask the customer persona about their pains and desires to absorb the research; it ends with no report, synthesis, or save-back (`PRACTICE-NOTES.md` and the `Practice interview` gaps lines are gone). **Mock cold call:** a busy, impatient owner; the goal is a booked appointment they will show up to. **Mock sales call:** a prospect who booked an hour and filled in a short booking form. The old in-person and warm follow-up scenarios are folded into these.
- Cold and sales calls generate a fresh hidden prospect every session on top of the map-grounded core (`persona.md`): a DISC type, a money situation (the gross they quote vs. what is left after payroll and bills), time, who else decides and their real authority, 2 or 3 of nine trust walls, and hidden primary objections (time, finance, decision power, trust). The prospect inflates the gross until chunked down, resists pain when comfortable until they name who is getting ahead of them, shuts down on overt "how does that make you feel" questions, opens up when the seller shares a real story first, doubts stories that fail the BS meter, and ambushes the commitment ask with any objection not handled earlier.
- Hidden state tracked every turn and never shown: guard, trust in nine layers, cortisol, dopamine, oxytocin, and urgency (labelled as the framework's names for the simulated buyer's felt state, not measured biochemistry), relevance, clarity on the four buyer questions, and commitment.
- `report-format.md` now holds the full rubric and one report for every selling style: the outcome first (sale, or appointment booked and how likely they are to show), pain P1 to P3, desire D1 to D3, the take-away, offer relevance, trust and clarity, decision authority, Q1 and Q2, objection isolation, covertness, "they said it", the trust-by-layer trajectory with the exact lines, chemicals triggered and sufficient, trust walls, hidden objections handled or ambushed, talk ratio, and the seller's own lines with better covert alternatives.
- **Step 6, getting paid on the call:** each sales-call prospect has hidden money sources (cash, money earmarked for rent or payroll, a credit card, a 401(k), a home equity line, a loan they never considered). Outcomes are paid in full, two-pay, promise to pay, or nothing, with the amount collected, and are far more likely after strong pain, urgency, and relevance.
- **Buying gap:** each sales-call prospect has where they say they are and want to be (a small gap) and where they really are and need to be (a big one), their confidence in their own ability, and the other solutions they believe in. The seller widens the gap by chunking down and chunking up, and closes it through relevance and trust by getting the prospect to doubt doing it alone and rule out their alternatives themselves. A small gap or other trusted bridges end in "let me think about it".
- **The report is a small local website** (`report-site.md`): one page per section with a left-hand menu (Overview, Persona, Solution presented, Objections, Personality, Emotions and chemicals, Trust, Commitment, Finance, Buying gap, Your lines done better, Transcript), written at the end of the call into `practice/<date>-sales-call/` (or `-cold-call/`, without Finance and Buying gap), reusing the map site's own stylesheet, plus a `REPORT.md` mirror. The plugin ships no HTML, CSS, or scripts for it. DISC handling is now graded too.
- `/empathy-map` also collects what the audience says about the cold calls they receive (what they hate and like) as `bj-11` quotes plus a `Cold calls they get` block, and offers `/practice` as a next step.

## 0.4.0 — 2026-12-29

- New `/practice` skill (`praxeic-marketing:practice`). It builds one realistic prospect persona strictly from the saved empathy map (and Competitive Analysis when present): the customer's own phrases, wants and what makes them meaningful, obstacles and the feeling behind each, fears, what they pay for now, what they hate, objections, and awareness stage, each traced to its page and quote. With no map it points to `/empathy-map` or offers a quick 5-question version labelled `from your answers`.
- Mode A, **Interview the customer**: the persona answers in character; the session ends with new insights to verify, gaps in the map, phrases worth stealing, and what was improvised. Saving writes `PRACTICE-NOTES.md` and appends `Practice interview` lines to `site/data/map.js` `gaps`; role-play answers never become quotes or touch `bj-*` / `ca-*` pages.
- Mode B, **Mock call**: cold phone call, cold in-person conversation, or warm follow-up at a chosen awareness stage. The prospect is busy and skeptical, raises objections from the research, and can hang up. Persona turns are short spoken sentences with no Markdown, lists, or stage directions, so they work in plain text and read aloud. `pause` steps out; `end call` ends.
- Every session saves a numbered transcript, the report, and improvisation notes to `practice/YYYY-MM-DD-HHMM-<mode>.md` in the map folder. The scoring rubric and report layout live only in `skills/practice/report-format.md`, currently a placeholder; until it is filled the report is a neutral recap (objections raised, which were responded to, the customer's words vs. the seller's words) with no score.
- `scripts/validate.mjs` expects the fourth skill.

## 0.3.11 — 2026-12-29

- Research now has one shared browser-fallback rule, `plugin/skills/empathy-map/browser-fallback.md`. When any fetch, API, web tool, or script gets a 403 or 429, a bot wall or "verify you are human" page, a login wall, an empty JavaScript page, a truncated page, or text without the expected content, the agent switches to the user's real browser (such as Chrome or Safari) through the host's browser-control tool and reads the page like a person: waits for it to load, scrolls, expands "read more" and "more replies", copies the words verbatim, and goes at a human pace.
- With no browser-control tool, the agent tells the user which pages were blocked and asks whether they can turn one on; otherwise it skips and lists them. It never invents content, never solves or bypasses CAPTCHAs, paywalls, or bot checks, and never logs in as the user; if a page needs the user's login, it asks them to sign in themselves and then continues.
- Browser quotes keep the `via browser, accessed YYYY-MM-DD` note and are now counted in `gaps` and the final report.
- Replaced the separate browser sections in the empathy-map `SKILL.md` and `competitive.md`, and the browser lines in `method.md`, with pointers to the shared rule; `empathy-map-ask` and `/marketing` point to it for any web research the user asks for. Updated `plugin/README.md` to match.
- `scripts/validate.mjs` now checks that each research skill file points to `browser-fallback.md` and that no other skill file keeps its own copy of the triggers.

## 0.3.10 — 2026-12-28

- The sales-letter rules now require each quote lead-in to be followed immediately by its quote and keep named sources, domains, publications, companies, platforms, and authors out of letter prose; use only a generic role there.
- Unstated terms, timelines, and other promises must stay bracketed placeholders and appear in the `copy-landing.html` Before-you-publish checklist, including in benefit bullets and FAQ answers.
- `scripts/validate.mjs` now checks rendered `landing.html` for dangling quote lead-ins, source names/domains (including quote URL hosts), and unstated commitment terms.

## 0.3.9 — 2026-12-28

- The `/marketing` sales page (`landing.html`) now reads top to bottom as one continuous, single-column persuasive sales letter instead of 22 labelled cards: headline and subhead, flowing short paragraphs with only a few natural persuasive sub-headlines, inline verbatim buyer words and generic-role attributed pull-quotes (`<figure>`/`<figcaption>`), one full value stack (with a `Total value` row) plus two shorter recaps with `"YES! I want my ..."` calls to action, 3-step plan, guarantee, FAQ, and a "From the desk of" closing letter.
- Moved traceability and pre-publish items off `landing.html`: `landing.html` uses short inline bracket placeholders (`[TESTIMONIAL]`, `[IMAGE]`, `[DEMONSTRATION VIDEO]`, `[TESTIMONIAL SECTION]`, `[Owner result]`, `[Your stat]`, `[What others charge]`, `[Your price]`, `[Your guarantee]`, `[Your name]`, `[Your city]`, `[Your title]`) with zero `"Confirm before publishing"` sentences, zero quote IDs, and zero platform/source tags; `copy-landing.html` and `MARKETING-COPY.md` hold the paragraph-to-quote traceability and one short `"Before you publish"` checklist.
- Removed the 22-item framework outline from the site sidebar and `copy-landing.html`; Marketing Copy now shows a single `"Sales page"` entry (`copy-landing.html`).
- Updated `plugin/skills/marketing/SKILL.md`, `plugin/skills/marketing/method.md`, `plugin/skills/empathy-map/data-format.md`, `scripts/validate.mjs` (replacing per-section PPD checks with beat-order, flow, voice, button, blocklist, off-page verbatim/buyer-voice, and placeholder checks), and regenerated the coffee-shop sample sales page and `MARKETING-COPY.md`.

Older releases (0.1.0 to 0.3.8) are in `docs/CHANGELOG-ARCHIVE.md` in the plugin repository.

## 0.3.8 — 2026-12-28

- Renamed the plugin slug from `marketing` to `praxeic-marketing` across all manifests to avoid conflicting with Anthropic's Marketing plugin in the Claude directory. The plugin now installs as `praxeic-marketing@praxeic` (skills listed as `praxeic-marketing:empathy-map`, `praxeic-marketing:empathy-map-ask`, and `praxeic-marketing:marketing`). Short commands (`/empathy-map`, `/empathy-map-ask`, `/marketing`), display name "Read Your Customers' Minds", marketplace `praxeic`, and GitHub repository `praxeic/marketing` are unchanged.
- Updated browser guidance to browse public community, review, and ad-library pages like a human reader using the host's real or visual browser capability instead of programmatic fetching or a browser extension, using provider-neutral wording with all safety guardrails intact (public pages only, signed out, no CAPTCHA solving, never submitting forms or posting). If no browser is available, the user can open a page themselves and paste quotes, which are kept verbatim, marked as user-pasted, and counted separately.
- Updated the generated-site footer to a plain credit (`Made with Read Your Customers' Minds by Praxeic` linking to `https://praxeic.com/`), switched listing homepage, website, and author/owner URLs to `https://praxeic.com/`, and switched the support URL to `https://github.com/praxeic/marketing/issues`.
- `validate.mjs` now checks the new name, the praxeic.com site URLs, the GitHub issues support URLs, and the plain footer credit (HTML-escaped).

## 0.3.7 — 2026-12-28

- The Claude plugin directory now shows the title "Read Your Customers' Minds": `displayName` is set in `.claude-plugin/plugin.json`, matching the Codex `interface.displayName`. The install name stays `marketing@praxeic`.

## 0.3.6 — 2026-12-28

- Ready for Anthropic's plugin directory. The plugin now lives in the `plugin/` folder of the repository and ships only Markdown, JSON and images: the three skills, README, CHANGELOG, LICENSE and TRADEMARK.md, both plugin manifests and the listing icons. The Claude icon moved to `.claude-plugin/` next to `plugin.json`. The repository root keeps both marketplace files (now pointing at `./plugin`), the editable template sources, the sample map, the brand source and the checker, so install commands are unchanged: `marketing@praxeic`.
- The local website template and the two map tools (the quote fingerprint stamper and the landing page builder) now ship as Markdown files inside the empathy-map skill (`template/` and `tools/`). On first use the skill writes a small unpacker into the map's `.tools/` folder (Node, with a Python 3 version and a write-it-by-hand fallback) that writes every file out byte for byte. The generated website and `landing.html` are exactly the same as before. Repeat runs keep the same rules: missing shells only, user-edited pages never overwritten, assets refreshed only when they differ (with a `.bak` backup).
- Removed the **Your page vs the framework** Marketing Copy page and the question that asked for an existing sales page URL. Marketing Copy returned to the Perfect Product Descriptions sales landing page with all 22 sections and the 7 posts.
- Browser guidance now says to use a browser tool if your host provides one (for example Claude in Chrome), signed out, on public pages only. Login walls are always skipped and recorded in the map's gaps; the skills never sign in or use any account.
- Skill descriptions are fully quoted in their frontmatter. An owner's track record is now called their qualifications throughout.
- The repository checker adds a file-type audit of the plugin folder and a pack, unpack and compare round trip of the template; the agent-plugins root `plugin.json`, which Claude never read, is gone.

## 0.3.5 — 2026-12-28

- The sales page now follows the Perfect Product Descriptions framework (Byrdziak Media), top to bottom: headline, others' results, their painful situation, desired solution, a proof callout, cost of inaction, empathy and authority, prevailing knowledge / market gap / emotional agitation, the unique selling proposition with "Imagine..." lines, the clarity announcement ("Perfect for..."), "You'll be able to:" benefits, a value stack with a "YES! I want my ..." call to action, features, the 3-step plan, a second value stack, guarantee, a testimonial callout, urgency and scarcity, FAQ, a "From the desk of" closing letter, a testimonials section and a final value stack with the lead form. Every section carries a `data-ppd` marker in that order.
- Source rules are unchanged: the painful situation, desired solution, cost of inaction, market gap, agitation and FAQ come from the empathy map and cite buyer-voice quotes. Results, guarantee, prices, scarcity, authority and the letter's name, city and title appear as `[Confirm before publishing: ...]` unless you stated them. Urgency must be real: no countdowns or clock deadlines. Photos, videos and real customer words you do not have yet show as `[IMAGE]`, `[DEMONSTRATION VIDEO]`, `[TESTIMONIAL]` and `[TESTIMONIAL SECTION]` placeholders.
- New Marketing Copy page, **Your page vs the framework** (`copy-page-review.html`, `data/mc-page-review.js`). `/marketing` first asks whether the business already has a sales page or funnel. With a public URL it reads the page and marks each framework section present, weak or missing, with suggested copy from the research for every gap. With no URL the page says none was given and lists every section as not reviewed. The full framework `landing.html` is still written as a test variant either way.
- The site shows the framework outline: the Sales landing page has a Page outline card with each section's fill-in prompt, and the sidebar lists the same sections under it.
- `landing.html` data (`data/mc-landing.js` `landing`) has a new shape for the framework sections; `data-format.md`, `method.md`, the `/marketing` skill, `OFFER.md` / `MARKETING-COPY.md` mirrors and the fallback skeleton are updated to match.
- `scripts/validate.mjs` checks the section order, the placeholders, the repeated call to action, confirm markers on owner-only facts, no manufactured urgency, the page review table, the sidebar outline, and that none of the framework's private worked examples ship anywhere in the repo.
- A week of posts now uses six post formats instead of seven "Day 1" to "Day 7" cards tagged by awareness stage: the 7-Question post (with its outline on the page), I had it backwards, Problem / Solution / Story, Here's exactly how I do it, If you had to..., and Life-update proof. `/marketing` writes one post per format plus a second 7-Question post on a different myth. Each post is stored in a new `posts` array in `data/mc-posts.js` with its parts in the format's order, and the site shows each post as ready-to-publish text. The owner's own qualifications, numbers and stories are marked Confirm before publishing unless stated.
- Posts follow a voice checklist that `scripts/validate.mjs` enforces: no em-dashes, no AI-tell wording, at most 1 emoji and 3 hashtags at the end, no paragraph over 2 sentences, Unicode bold only on the hook and one other line, and each format's part order and required lines. The old Day/stage post check is gone.
- The coffee-shop sample uses the new landing and post structures; every unstated item is marked Confirm before publishing, `landing.html` was rebuilt, and `MARKETING-COPY.md` was regenerated.

## 0.3.4 — 2026-12-28

- Quotes are now in the buyer's own voice. Every quote carries a required `voice`: `buyer`, `prospect`, or (on Competitive Analysis pages only) `competitor`. Buyer's Journey pages and the evidence behind Offer and Marketing Copy (page evidence, landing-page proof and objections) must be first-person words of a buyer or prospect: reviews, forum posts, comments, or interview lines quoting the buyer directly. Journalist narration, editorial lines and vendor or consultant blog advice no longer count as buyer proof. Verifier helpers now check each quote is verbatim and in an allowed voice, and drop it if either fails. Thin pages keep fewer quotes and are flagged rather than padded.
- No invented promises. Any guarantee, risk reversal, trial, price, timeframe, contract term, feature or policy the user did not state is written as `[Confirm before publishing: ...]`. It shows as a highlighted `confirm-before-publishing` note on the site pages and in `landing.html`, and word for word in `OFFER.md` and `MARKETING-COPY.md`. `/marketing` lists these suggestions in its report so the user can confirm or remove them.
- Quote counts in page notes, gaps and mirrors are written after the live re-check, from what survived it, so a note can no longer say "5 own quotes" when the page shows 3.
- Sites that block plain fetching: README and the blocked-site guidance now point Claude Code users to the Claude in Chrome browser tool for public Reddit, ad library and review pages. Guardrails are unchanged: public pages only, no logins, never solving CAPTCHAs.
- The local website's navigation is now a left sidebar instead of the four scrolling rows across the top: Overview first, then Buyer's Journey, Competitive Analysis, Offer and Marketing Copy as collapsible groups (the current page's group open and its link highlighted). The sidebar scrolls on its own. On screens 800px wide or narrower it hides behind a Menu button and opens as a drawer that the overlay, the Close button or Escape closes. `landing.html` has no sidebar.
- `scripts/validate.mjs` checks all of this: a voice tag on every quote with an allowed value for its page, buyer or prospect voice for Offer and Marketing Copy evidence, note counts and the "URL re-check: N of N" line against the data, unmarked commitment words in Offer and Marketing Copy data, confirm markers rendered on the site, in `landing.html` and in the Markdown mirrors, and the sidebar structure, styles and drawer script.
- The coffee-shop sample now conforms: every quote is voice-tagged (fingerprints unchanged, since they cover only quote text and URL), competitor quotes were removed from Offer and Marketing Copy evidence, the trial, setup, contract and feedback terms the sample owner never stated are marked Confirm before publishing, and `landing.html` was rebuilt.

## 0.3.3 — 2026-12-27

- Filled the five listing placeholders for directory submission: added the Praxeic dotless-i icon (an SVG source, a 512×512 icon and a 1024×1024 logo) and set Codex `interface.composerIcon` and `interface.logo`; set `interface.supportURL` to https://praxeic.com/support/, `interface.privacyPolicyURL` to https://praxeic.com/privacy/ and `interface.termsOfServiceURL` to https://praxeic.com/terms/.
- Research cost rule: `/empathy-map` (`skills/empathy-map/SKILL.md`, new "Cost" section, plus steps 4 and 5) and Competitive Analysis (`skills/empathy-map/competitive.md`) now tell the host, when it supports sub-agents or sub-tasks, to hand page fetching, quote extraction and verbatim re-checks to helpers on the cheapest capable model, in parallel where allowed, and keep the main model for synthesis and writing. Hosts without sub-agents work exactly as before. All verbatim, fingerprint and guardrail rules still apply to helper output. `/marketing` and `empathy-map-ask` read only local files, so they are unchanged.
- Claude listing fields: `.claude-plugin/plugin.json` now sets `icon`, `documentationUrl` (the GitHub README), `supportUrl`, `privacyPolicyUrl` and `termsOfServiceUrl`, which Anthropic's directory reads for the listing.
- README now states what the plugin sends over the network (nothing on its own) and discloses the footer credit link on the local website, for the directories' data-handling and security review.
- `claude plugin validate` no longer warns ICON_MISSING; `scripts/validate.mjs` reports 0 TODO.

## 0.3.2 — 2026-12-27

- Set the display title to "Read Your Customers' Minds" in the Codex `displayName` (`.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json`), README, marketplace descriptions, LICENSE and TRADEMARK.md. Install name stays `marketing@praxeic`.

## 0.3.1 — 2026-12-27

- Renamed the plugin from `empathy-map` to `marketing` in every manifest (`plugin.json`, `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, both marketplace files). The marketplace is still `praxeic`, so it now installs with `/plugin install marketing@praxeic` (or `/plugin install marketing --marketplace praxeic/marketing`, `claude plugin install marketing@praxeic`, `codex plugin add marketing@praxeic`). Display name was set to a placeholder title (replaced in 0.3.2).
- Skills keep their names, so Claude Code and Codex now list them as `marketing:empathy-map`, `marketing:empathy-map-ask`, and `marketing:marketing`. The short forms `/empathy-map`, `/empathy-map-ask`, and `/marketing` still work in Claude Code.
- `scripts/validate.mjs` now checks that every manifest uses the plugin name `marketing`.
- Replaced the placeholder Apache-2.0 license with the Praxeic Free Use License: free to use, including for your business, and everything you create is yours, but it is not open source (no redistributing, reselling or rebranding). Every manifest now says `"license": "SEE LICENSE IN LICENSE"`. Added `TRADEMARK.md`.

## 0.3.0 — 2026-12-27

- Rebuilt the local website around four clear areas—**BUYER'S JOURNEY** (14 pages), **COMPETITIVE ANALYSIS** (8 pages), **OFFER** (3 pages), and **MARKETING COPY**—plus **Overview** (`index.html`), removing the old step layout and the separate All quotes page.
- Unified page rule across all 34 content pages: every page leads with one main statement tailored to your industry and offer, followed by the verbatim quotes behind it (with source link, platform, and date), structured blocks, and 1–3 focused **Worth exploring** angles labelled as exploratory.
- Reworked `/empathy-map` around the 14 Buyer's Journey questions (`bj-01` through `bj-14`), writing `BUYERS-JOURNEY.md`, and added an integrated 8-question **Competitive Analysis** method (`skills/empathy-map/competitive.md`, `ca-01` through `ca-08`, `COMPETITIVE-ANALYSIS.md`) covering competitors, social posts by stage, hooks and angles, paid ad words by stage, offers, step-by-step mapped funnels, scroll-stopping media (described and linked, never re-hosted), and distribution channels under public-only guardrails. Includes a non-destructive v0.2 upgrade path (`site/_v0.2/`).
- New `/marketing` skill (`skills/marketing/`, invoked as `/marketing` in Claude Code or `marketing` in Codex): builds the **Offer** area (Core offer + Big Domino belief statement, Headline Generator variables + 8–10 hot/warm/cold headlines + benefits + friend-text CTAs, and a 3-message Offer drop) and **Marketing Copy** area (mission statement, elevator pitch, marketing story, 3-step call to action, 5-stage buyer's journey messaging, 3-stage story ads funnel from cold value to warm lead magnet to hot offer, sales landing page, a week of 7 social posts, and a 3–5-message welcome sequence from Problem Aware to Offer Aware), plus `OFFER.md` and `MARKETING-COPY.md`.
- Standalone publishable `landing.html` generated by `skills/marketing/build-landing.mjs`: transformation-first headline and subhead, story, "In their own words" proof (quote text and platform only), objections, offer, 3-step CTA, lead-form markup with no action attribute, a "Before you publish" connect note (visible + HTML comment), inline CSS, zero external requests, and no footer credit.
- No-map interview mode in `/marketing`: offers `/empathy-map` first, or walks through a resumable one-question-at-a-time interview with `"skip"` support and labels answer-sourced copy as `"from your answers"`.
- Never-overwrite behavior: `/marketing` builds only missing pages, preserves existing and user-edited files byte-identically, and refreshes only when explicitly asked.
- Updated `empathy-map-ask` to read and cite the four-area map (`bj-*`, `ca-*`, `of-*`, `mc-*`).
- Updated `scripts/validate.mjs` to SPEC v2: enforces the 3-skill layout, 0.3.0 manifest parity across all 5 manifests, exact 35 template shells and script order with zero data stubs, identical four-group navigation and single unchanged Praxeic footer credit on site pages, page data envelopes, cross-page quote reference resolution, verbatim quoted-phrase verification, per-page required structures, standalone `landing.html` section order and zero-external-request rules, and banned-term/no-stats rules.

- Tamper-evident research quotes: every `bj-*` / `ca-*` quote carries a `fingerprint` (SHA-256 of its normalized text and URL) written by `skills/empathy-map/fingerprint.mjs` right after the quote is verified live; `scripts/validate.mjs` recomputes it and fails on any changed word or URL. The validator also cross-checks every quote in `BUYERS-JOURNEY.md`, `COMPETITIVE-ANALYSIS.md`, `OFFER.md`, and `MARKETING-COPY.md` against `site/data/`, and flags a stale `OFFER.md` / `MARKETING-COPY.md` missing a page's current main statement. The sample's 123 quotes are fingerprinted.
- `/marketing` now regenerates `OFFER.md` / `MARKETING-COPY.md` from the current data whenever any page in that area is built or refreshed, so partial rebuilds no longer leave stale mirrors; existing data and HTML stay byte-identical.
- Installs as `praxeic/marketing`: marketplace renamed to `praxeic` (Claude and Codex), so the plugin installs from the `praxeic` marketplace. Removed the 0.1.0-era install proof transcripts.

## 0.2.1 — 2026-12-27

- Listing copy now leads with what you get: every plugin and marketplace description, and the README headline, open with "Know exactly what to say to get your customers to want to buy your stuff." The Codex short description (30-character limit) reads "Know exactly what to say". No skill, method or sample changes.

## 0.2.0 — 2026-12-26

- Browser fallback for blocked sites. The research step fetches normally first; when a site answers 403 or 429, shows a bot check, or sends only a JavaScript shell (as Reddit, Trustpilot, G2 and Capterra did in the first sample run), it opens the public page with the host AI's browser tool and copies quotes verbatim from the rendered page, recording the URL and "via browser, accessed <date>". Same quote-confirmation rules as every other source.
- With no browser tool, skipped sites are listed in the map's honesty notes with a suggestion to enable one, and the run continues.
- Guardrails: public pages only; never solve a CAPTCHA or work around a bot check; login walls go to the user to clear or skip; never post, vote or message; slow, polite pace; close opened tabs.
- Sample map re-run with the browser fallback: adds Reddit and Trustpilot quotes, verified verbatim against the live pages.

## 0.1.0 — 2026-12-26

First version.

- `empathy-map` skill: runs the empathy-map method (ICP, category spend, loves, hates, wants and meaning, obstacle and emotional pain, transformation, market gap, USP/topic/offer, content topics) from verbatim public quotes and saves it as Markdown in the project.
- Local website template: opens from disk with no server or network; overview, one page per step, and searchable quotes.
- `empathy-map-ask` skill: writes or checks marketing copy against a saved map, citing quotes.
- Packaging for Claude Code and ChatGPT / Codex from one shared `skills/` folder. Skills only: no hooks, no MCP servers.
- `scripts/validate.mjs`: manifest, policy and website checks.

Made by [Praxeic](https://praxeic.com/).
