# Social Media area (`sm-*`): book appointments from organic social

Build these 7 pages after Marketing messaging and Website build-out (`wb-sales`); use `../marketing-research/data-format.md` for IDs/envelopes and `method.md` for shared writing rules, including its Human critic pass before saving every post. Every path ends in a **booked appointment**. Groups get value; offers go on the personal profile. **No booking/scheduling links anywhere** (no service, booking page, or `bookingUrl`): suggest a call time in conversation and book it by hand.

**Ready to post.** Use business name from `data/owner.js`, offer from `data/marketing.js`, and links/CTA from `data/business.js` (otherwise `data/marketing.js` `contact`). With a `business.js` `name`, use no `[...]` placeholders: offers ask for comment/message; booking replies suggest a time; pre-call includes `landingUrl` when given; links are owner-owned; write around missing facts ("I'll send you the page before our call"); results state only owner-provided facts (`flag: "from your answers"`). Without `business.js`, keep `[Your sales page link]`; mark unstated results, numbers, and limits `[Confirm before publishing: ...]`.

**Labels.** `sm-strategy`, `sm-calendar`, `sm-tracker`: `source: "method"` ("The method, not evidence"; no `quoteRefs`). `sm-places` and post pages: `source: "derived"`, citing buyer/prospect quotes like `mc-*`.

## `sm-strategy` (`social-strategy.html`), the cover page

`plan.steps`: `{ "id": "S1", "text", "key", "done": false, "doneOn": "" }`, `S1`–`S7` in order; tailor `text` to this audience. Optional `key`: the target shown before the step's unit (`1`, `up to 100`, `1–2`, `15 min`); omit if none; `unit` only to change the unit words. Only the user's report marks a step done: back up to `data/sm-strategy.js.bak`, set `done: true` and `doneOn` (`YYYY-MM-DD`), then `node --check`.

The 7 steps, in this order (the site prints each title; `text` says how for this audience and platforms):

1. **Join groups that have your audience** (groups, forums, subreddits, communities). Read each one's rules first.
2. **Post 1 time per day in each Active posting group: a booster today, its value post tomorrow.** Value asks nothing; never pitch in groups (offers are usually banned). A booster is a polarizing true/false or one-word question from audience myths/beliefs (`bj-09`, `bj-11`, `bj-12`, `ca-03`), phrased to invite correction; comment debate helps the next value post reach engagers. Group posts may open with audience pains/desires (`bj-03`–`bj-08`, `bj-13`); only here use pain hooks.
3. **Make connections:** up to 100 friend requests/follows daily. On Facebook request from personal profile, never business page (near-zero reach). Match the platform and group rules.
4. **Post on your personal profile 1–2 times daily:** solution/work, results, and offers. **Solution-focused only:** never lead with problem/pain.
5. **Start 10–20 Messenger conversations daily,** only with people you've friended.
6. **Book the appointment yourself with SPIN:** one short question per message; wait for each reply: **Situation** (setup/day; `bj-01`, `bj-09`), **Pain** (current difficulty; `bj-05`, `bj-06`), **Implication** (cost if it continues; `bj-07`, `bj-08`), **Need** (meaning of solving it; `bj-03`, `bj-04`, `bj-13`). Then suggest a specific phone-call day/time and add it to your calendar.
7. **After booking, send a short owner-approved video walk-through of `wb-sales`** before the call so it can focus on pain, desire, and commitment.

The plugin only gives instructions: **the user handles every request, post, message, join, and like by hand; never automate them.**

Blocks: those 7 steps in a `steps` block (exactly 7, same order, no others), a per-platform `table` (where audience gathers, what to do, where offers go), and a rhythm `list`.

Default rhythm: write 2 weeks ahead; steps 2–5 daily (step 2: one post per group per day; comment in `Active commenting` groups); reply to every comment within an hour.

## `sm-places` (`social-places.html`)

Start from quote sources (`bj-*` platforms, `ca-08`) and search for more. On any fetch/site block (including Facebook group search), follow `../marketing-research/browser-fallback.md` in the user's real browser; no fetch/script workaround. **Read only:** never join, post, comment, request membership, message for the user, or open private groups. List only opened links; note blocked searches.

`places`: `[{ "id": "P01", "name", "platform", "url", "status", "size", "activity", "rules", "fits", "move", "checked": "YYYY-MM-DD", "quoteRefs", "flag" }]`. `status`: `Active posting`, `Active commenting`, `Watch only`, or `Archived`; `size`/`activity` only as public; `rules` = self-promotion rules; `fits` = `booster`, `value`, and/or `replies`.

**Facebook caution: protect the user's account above all.** Read only, a few pages per run, slow human pace. At any checkpoint, security check, temporary block, or rate warning, stop, tell the user, and never retry around it.

## Post pages (`social-group-posts.html`, `social-profile-posts.html`, `social-scripts.html`)

`posts`: `[{ "id": "G01", "kind", "title", "where", "text", "image", "next", "quoteRefs", "flag" }]`. Unique capital letter + two digits `id` anchors calendar/tracker. `text` is finished copy: one sentence/line, blank lines between, max 2 sentences/paragraph, following `method.md` voice checklist.

- **`sm-group-posts`:** `booster`/`value`, no links; `image` names photo; each booster ends in its question and names its value post in `next`; both cite quotes. Value mirrors exact audience words, gives one useful thing, ends with question.
- **`sm-profile-posts`:** at least one `solution` (quoted), `results` (confirm marker unless supplied), and `offer`. First line is work, result, or offer, never pain/problem. Offers end `comment WORD` or `message me`.
- **`sm-scripts`:** short `friend-request`, `dm-opener` question, `booking`, and `pre-call` `wb-sales` video scripts with `{first name}`. **`booking` uses SPIN** in buyer language (step 6): ordered `Situation:`, `Pain:`, `Implication:`, `Need:` lines, each 1–2 short question-ending lines, matching voice checklist; then 1–2 `Or:` alternatives, `(wait for their reply)`, and `Close:` with a specific day/time for a hand-booked phone call.

## `sm-calendar` (`social-calendar.html`)

`current` is the in-progress month (`YYYY-MM`). `calendar` has 7+ future days from it: `[{ "date", "day", "posts": [{ "time", "where", "ref": "sm-group-posts G01", "status": "scheduled" }], "agenda": [...] }]`. Status stays `scheduled` until the user reports `posted`/`skipped`; future dates never become `posted`. Every ref resolves; each booster is followed later by its `next` post in the same place, and each day has 1–2 profile posts. Agenda includes posts, replies, friend requests, DMs, suggested call times, and tracker logging. Display current month, later months, then History (earlier months with status and post link).

## `sm-tracker` (`social-tracker.html`), the one file meant to change

`tracker`: `{ "goal": { "appointmentsPerWeek", "replyRate", "bookingRate", "showRate" }, "rows": [{ "date", "where", "ref", "comments", "friendRequests", "dms", "appointments" }], "blankRows": 12 }`. Keep goals/counts `null` until user-provided; rates are whole percents, never estimates. One row per calendar post. Page computes conversations/week, shows blank rows, and totals group/profile posts and each place. On reported numbers, back up to `data/sm-tracker.js.bak`, update only those fields, and `node --check`; repeat runs leave it alone. The site adds a notice and "Make your own copy" Google Sheets link; neither belongs in data.

## Refresh: more posts or a new month

When `sm-*` pages exist and the user asks for posts/calendar ("plan January"), refresh directly. Reuse map, `owner.js`, `business.js`, and `sm-places`; no interview/research unless asked (then follow browser-fallback and Facebook rules).

1. **Ask once** whether past `scheduled` entries were posted/skipped and for tracker counts; unanswered entries remain `scheduled`.
2. **Read history first** (three post pages, `mc-posts`, calendar); new posts need a new angle, hook, and title.
3. **Back up, then append only.** Copy each changed file to `data/<id>.js.bak`, write with `JSON.stringify`, and `node --check`.
   - Posts: append next free ID per letter (e.g. `G06` after `G05`) with `added: "YYYY-MM-DD"`; never edit, delete, or reuse a written post.
   - Calendar: preserve all days, agendas, and entries; apply reported statuses; add days/entries as `scheduled`; set `current` to this month and plan 7+ days at default rhythm. Replace a planned post by marking it `skipped` and adding the new one after it.
   - Tracker: preserve rows/counts; add one row per new calendar entry.
4. Update page `statement`/`notes`, regenerate `SOCIAL-MEDIA.md`, and leave `sm-strategy`/`sm-places` unchanged unless asked (archive dead places; never delete).
5. Report new post ids, dates, statuses marked and `.bak` files.

## Mirror and report

For an audit of the owner's own accounts and progress on reruns, use `/social-audit`.

Write `SOCIAL-MEDIA.md` from `sm-*`: places (name/link/status/rules), every exact post under `### <id> · <title>`, calendar (current, upcoming, then month-by-month History with status), and tracker. Report places checked, blocked searches, remaining placeholders (none in ready mode), and that the user can report timeline completion or post results.
