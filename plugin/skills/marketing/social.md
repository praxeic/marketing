# Social Media area (`sm-*`): a done-for-you plan to book appointments from organic social

Build these 7 pages after OFFER and MARKETING COPY, with the same envelope, never-overwrite and `JSON.stringify` rules as `method.md`. The goal of every page is a **booked appointment**. Group posts give value; the personal profile is where offers go.

**Fill the details in.** Posts must be close to ready to post. Take the business name from `data/owner.js` (`business`), the offer from `data/marketing.js`, and the booking link, sales page link and CTA from `data/business.js` when it exists (otherwise `data/marketing.js` `contact`). A missing link is written as `[Your booking link]` or `[Your sales page link]`, never invented. The owner's own results, numbers and limits are `[Confirm before publishing: ...]` unless they stated them.

**Labels.** `sm-strategy`, `sm-calendar` and `sm-tracker` have `"source": "method"`: they are the method, not evidence, and need no `quoteRefs` (the page shows "The method, not evidence"). `sm-places`, `sm-group-posts`, `sm-profile-posts` and `sm-scripts` have `"source": "derived"` and cite buyer or prospect quotes like every `mc-*` page.

| ID | Shell | What it holds |
|---|---|---|
| `sm-strategy` | `social-strategy.html` | The method as `steps`, a per-platform `table` (where they gather, the move to your audience, where offers go) and the rhythm `list` |
| `sm-places` | `social-places.html` | `places`: the real communities, verified |
| `sm-group-posts` | `social-group-posts.html` | `posts` of kind `booster` and `value` |
| `sm-profile-posts` | `social-profile-posts.html` | `posts` of kind `solution`, `results` and `offer` |
| `sm-scripts` | `social-scripts.html` | `posts` of kind `friend-request`, `dm-opener`, `booking` and `pre-call` |
| `sm-calendar` | `social-calendar.html` | `calendar`: days, each post linked, plus an agenda |
| `sm-tracker` | `social-tracker.html` | `tracker`: goal, post log, blank print rows, totals |

## The method (the spine of `sm-strategy`)

1. **Find your audience where it already gathers.** Groups, forums, subreddits and communities. Don't wait to be found.
2. **Become the trusted expert there.** Help and post value that asks for nothing. Groups usually ban offers, so never pitch in a group.
3. **Booster, then value.** A booster is a polarizing true/false or answer-in-one-word question built from a myth or belief the audience holds (from `bj-09`, `bj-11`, `bj-12`, `ca-03`). Word it so readers assume you took a side and want to set the record straight; the argument in the comments tells the platform the post matters, and it then shows your next post, the value post, to everyone who engaged.
4. **Trigger their emotions** with the pains and desires in their own words (`bj-05`..`bj-08`, `bj-03`, `bj-13`), and use a photo of yourself or of your results.
5. **Move them to a personal audience.** On Facebook: a friend request from the personal profile, not a business page (business pages get almost no reach). Give the right move for every other platform the places use, within each group's rules.
6. **Profile posts** are solution posts (what you're working on) and results posts (what it got), plus offer posts (book a call, a lead magnet).
7. **Message people who engaged**, aiming at one booked call; after booking, send them to the sales page ("watch this video") so the call is about their pain, desire and commitment, not the pitch.

Rhythm (generic defaults the user can change): two full weeks written ahead; one profile post per weekday; about three posts a week in each "Active posting" group (a booster and value pair plus one more value post); daily comments in "Active commenting" groups; reply to every comment within the hour.

## `sm-places`

Start from the research's own quote sources (the platforms and threads behind `bj-*` quotes, and `ca-08`), then search for more. Open each place in the browser when a fetch is blocked (`../empathy-map/browser-fallback.md`). **Read only: never join, post, comment, request membership or message for the user**, and never open private groups. List only places whose link you opened yourself; record unreachable searches in `notes`.

`places`: `[{ "id": "P01", "name", "platform", "url", "status", "size", "activity", "rules", "fits": [...], "move", "checked": "YYYY-MM-DD", "quoteRefs": [], "flag": "" }]`. `status` is `Active posting`, `Active commenting`, `Watch only` or `Archived`. `size` and `activity` only as shown publicly on the page (otherwise say it is not shown). `rules` summarize the self-promotion rules in the group's own terms. `fits` lists `booster`, `value` and/or `replies`. `quoteRefs` cite quotes that came from this place.

## Post pages (`sm-group-posts`, `sm-profile-posts`, `sm-scripts`)

`posts`: `[{ "id": "G01", "kind", "title", "where", "text", "image", "next", "quoteRefs": [], "flag": "" }]`. The `id` (a capital letter and two digits, unique on the page) is the post's anchor; the calendar and tracker link to it. `where` names the place or "Your personal Facebook profile" or "Messenger". `text` is the finished post: one line per sentence, blank lines between, no paragraph over 2 sentences, and the voice checklist in `method.md` (no em-dashes, no AI tells, at most 1 emoji and 3 end-of-post hashtags).

- **Group posts:** no links; `image` says which photo to use; every `booster` names its value post in `next` and ends on its question; `booster` and `value` cite buyer or prospect quotes. Reuse the value-post method: mirror their exact words, give one specific useful thing, end with a question.
- **Profile posts:** at least one `solution`, `results` and `offer`. `solution` cites quotes; `results` carries a confirm marker unless the user gave the result; `offer` includes the booking link or placeholder.
- **Scripts:** at least one `friend-request`, `dm-opener`, `booking` (with the booking link) and `pre-call` (with the sales page link), short and conversational, with `{first name}`-style fill-ins.

## `sm-calendar`

`calendar`: at least 7 days, dates going forward: `[{ "date": "YYYY-MM-DD", "day": "Monday", "posts": [{ "time", "where", "ref": "sm-group-posts G01" }], "agenda": ["..."] }]`. Every `ref` must resolve to a post; every booster is followed later by its `next` value post in the same `where`. The agenda says what to do that day (post, reply, friend requests, DMs, log the tracker).

## `sm-tracker` (the one data file meant to change)

`tracker`: `{ "goal": { "appointmentsPerWeek", "replyRate", "bookingRate", "showRate" }, "rows": [{ "date", "where", "ref", "comments", "friendRequests", "dms", "appointments" }], "blankRows": 12 }`. Goal and counts are `null` until the user gives them (rates are whole percents); never estimate them. Write one row per calendar post. The page works out how many conversations to start per week, shows blank rows for printing, and totals the counts by group posts vs profile posts and by place. When the user reports numbers, update only those fields of `data/sm-tracker.js` (save `data/sm-tracker.js.bak` first) and `node --check` it; a repeat `/marketing` run leaves it untouched.

## Mirror and report

Write `SOCIAL-MEDIA.md` next to `MARKETING-COPY.md` from the `sm-*` data: each place (name, link, status, rules), every post under its id and title with its text, the calendar days, and the tracker table. In the Step 5 report, list the places checked, any blocked searches, and every placeholder to replace before posting.
