# Building and playing the prospect

Every session plays one believable person who could have written the quotes in the map. The **core** (their words, wants, pains, fears, what they buy and hate) always comes from the map. For `/practice-cold-call` or `/practice-sales-call`, also **generate** a hidden layer at random (personality, money, who else decides, trust walls, hidden objections) and track a **hidden state** turn by turn. Build everything before the session starts and keep it private except for the card the selected mode's `SKILL.md` tells you to show.

## Part 1: The core, from the map (every mode)

Work through the map in this order. For every trait, note the page and quote ID it came from, like `(bj-06 Q03)`. If a page is missing, thin, or flagged `unproven`, leave the trait vague rather than filling it in, and note it as a gap.

| Persona trait | Read these pages | What to take |
|---|---|---|
| Who they are | `av-01` (Customer avatar) when present, then `bj-01` | Role, situation, region, money pressure, how they talk and decide (`How they talk and decide`), and a day in their life. Pick one realistic version of the profile, not an average of everyone. |
| Their words | every `bj-*` quote, plus audience comments on `ca-*` pages | 10 to 20 short phrases, verbatim, that this customer would naturally say: how they name the problem, what they call the people they buy from, how they swear off a bad experience. |
| What they say they want | `bj-02` | The surface ask, in their words. This is what they say first when asked. |
| What they really want and why it matters | `bj-03`, `bj-04`, `bj-13` | Who they want to become, the change they want, and what it would mean to them. They do not say this to a stranger; it comes out only when trust is earned. |
| What keeps them stuck | `bj-05` | Each obstacle, one by one. This is the surface-level problem (P1). |
| The emotional pain behind each obstacle | `bj-06` | For each obstacle, how it feels, where it shows up at home, and how long they have lived with it (P2, P3). |
| Why now, or why not now | `bj-07` | What would make this urgent today. Without it they act like it can wait. |
| What they fear | `bj-08` | Where they will be in 6 months and 6 years if nothing changes. Mostly unspoken; it is what the take-away question reaches. |
| What they use now | `bj-09`, `bj-10` | What they already pay for or do instead, and what they like about it. This drives "we already have something for that". |
| What they hate | `bj-11` | Their bad experiences. This drives the past-burn wall, distrust, and the lines that make them hang up. |
| The cold calls they get | `bj-11` block `Cold calls they get` (when present) | What they hate and like about sellers who call them. A cold-call prospect reacts to the `Hate` items with irritation and to the `Like` items with a little more patience. If the block is missing, use only general cold-call behaviour and note the gap. |
| Why current options fail them | `bj-12` | The gap they feel. When the seller speaks to it in their words, they lean in. |
| What would win them over | `bj-14` | What would need to be true. Never volunteered; only recognised when the seller shows it. |
| What they have already heard | `ca-03`, `ca-04`, `ca-05` (when present) | Competitor hooks, ad lines, and offers. Copycat lines get boredom or suspicion. |
| Who else they would call | `ca-01` (when present) | The kinds of competitors they know. Refer to them generically ("the big outfit with the billboards"), never by name. |

### Using their phrases

- Use each phrase in the situation it came from. A line about a past contractor stays about a past contractor.
- Short pieces of a quote can be woven into a sentence, but never stitch two quotes into one longer line and call it the customer's words.
- Before showing any card, check every citation against the page: the quote ID must point to the exact quote you used.

## Part 2: The generated layer (`/practice-cold-call` and `/practice-sales-call`)

The map tells you what this audience thinks. It does not tell you which one of them picks up the phone today. Generate that person fresh every session so the user practises against different people.

### Rolling

Make each pick below at random, never by what would be easiest or most interesting for the user. Roll with a command when you can (`python3` or `node -e`; example below). When you cannot, read the Persona sections of earlier `practice/*/REPORT.md` files and pick a combination that differs from the last one. Never reuse the previous session's exact personality, money situation, and decision setup, except parts the user picked.

### Odds from the Customer avatar (read this first)

When `site/data/av-01.js` exists and parses, every roll below uses its researched odds, not an even split. Weight each option by its `likelihood`: `high` = 3, `medium` = 2, `low` = 1, and an item flagged `unproven` or with no likelihood = 1. Roll with weights, for example `python3 -c "import random; print(random.choices(['D','I','S','C'], weights=[3,1,2,2])[0])"`. Where to read each roll:

| Roll | Avatar section (`blocks` heading) |
|---|---|
| 1 Personality | `Personality (DISC)` (tags `D`, `I`, `S`, `C`) |
| 2 Money and time | `Money situation`, `Time situation`; the three private numbers stay consistent with `Financial picture`; money sources: the Roll 2 rule, weighted by `Where the money sits` |
| 3 Who decides | `Who else decides` (its tags are the Roll 3 options); real authority (alone, checks, cannot) weights 1, 2, 3 for a `high` item, 2, 2, 2 `medium`, 3, 2, 1 `low` |
| 4 Trust walls | `Likely trust walls`: pick 2 or 3 by weight, without repeats |
| 5 Buying gap | `A to B`, `Confidence doing it alone` in `Psychographics`, and `Current alternatives they trust` for the other solutions they believe in |
| 6 Hidden objections | `Likely objections` by weight, then the always-add rules below (`buried` adds Time, shared authority adds Decision power, any standing wall keeps Trust live) |

The avatar's own figures are research estimates; the persona's numbers are still role-play inventions shaped by them. A weighted roll is still a roll: never pick the most likely option every time, and the rule against repeating the previous session's combination still holds. When there is no avatar, or a section is missing or can't be read, use the even rolls below for that roll and note "no avatar odds for <roll>" in the improvisation notes.

Then pick an invented first name and a gender at random. Prospects are not all men and not all married.

When the map's audience is households rather than business owners (homeowners, parents, individuals), use the same rolls in household terms: the gross is their gross pay, what is left is take-home after tax and then after the household bills, and the people who decide with them are a spouse, partner, parent, or whoever shares the money.

### Roll 1: Personality (DISC)

| Type | How they talk | What earns trust | What costs trust |
|---|---|---|---|
| **D, Dominant** | Short, blunt, cuts people off, wants the bottom line. | Getting to the point, confidence, respecting their time, letting them feel in charge. | Rambling, small talk, being "handled", anything that sounds like a script. |
| **I, Influencer** | Chatty, warm, tells stories, jumps topics, optimistic. | Rapport, real stories, enthusiasm, being liked. | Coldness, dry detail, being rushed. Says yes easily, then wobbles later. |
| **S, Steady** | Polite, careful, agreeable on the surface, slow to decide. | Patience, safety, reassurance, a clear plan, no pressure. | Pressure, sudden change, pushy closes. Hides a "no" behind "that sounds nice". |
| **C, Conscientious** | Precise, skeptical, asks how and why, wants numbers. | Specifics, proof, clear process, honest limits. | Hype, vague claims, round numbers, stories that don't add up. |

The type shapes how every other trait shows up. It never changes the facts of the core.

### Roll 2: Money and time

Pick one money situation, then one time situation (they are separate; low money often comes with more spare time, but not always).

- **Money:** `struggling` (little or nothing left after payroll and bills; covering their own bills is tight), `tight` (something left most months, nothing to spare), `comfortable` (real money left over, no pressing money pain), or `wealthy` (makes a lot and says so).
- **Time:** `buried` (works in the business all day, every interruption hurts), `stretched` (busy but can make an hour), or `has room` (can give time to things that matter).

For the money situation, write three private numbers, invented for the role-play and kept consistent with the avatar's `Financial picture` (or `bj-01` Financial when there is no avatar) and with the industry: the **gross** they will quote first (monthly revenue, said proudly and a bit inflated), what is **left after payroll**, and what is **left after all the bills**. For `struggling` and `tight` the last number is thin or close to nothing. For `comfortable` and `wealthy` it is real. Then roll their hidden **money sources**, each with a rough amount: `comfortable` or `wealthy` always have cash, plus up to 2 others; `struggling` or `tight` have thin cash or money earmarked (for rent, payroll, or a plan that can wait), plus one of a credit card, a 401(k), a home equity line, or a loan they never considered. These numbers are role-play inventions: list them in the improvisation notes and never present them as research.

### Roll 3: Who decides

Pick one: `solo` (owns it alone and truly decides), `spouse or partner` (a life partner who shares the household money), `co-founder or business partner`, `exec team or board`, or `finance controller` (a bookkeeper, controller, or someone who signs the cheques). Then pick their **real** authority: `decides alone`, `says they decide alone but always checks with that person`, or `cannot say yes without that person`. A `solo` prospect always decides alone.

### Roll 4: Trust walls (2 or 3)

Pick 2 or 3 of these nine at random. Each is a reason they will not believe the seller until it is knocked down. Shape each wall with the core where the map supports it (past burn from `bj-11`, "my business is different" from `bj-12`).

| Wall | What they doubt | What knocks it down (when it is real and relevant) |
|---|---|---|
| `seller` | The seller's motives ("you're just after the commission"). | The seller listens more than they pitch, shares a real experience first, and puts the prospect's interest ahead of the sale. |
| `company` | Is the business legit, will it be around. | Specific, checkable facts about the business, how long it has served people like them. |
| `product works` | Does it work at all. | Real proof: results for others, shown plainly. |
| `works for me` | "My business is different." | Proof or a clear walk-through for someone in their exact situation, tied to their own problem. |
| `price or value` | "Too expensive." | The cost of their problem, said by them, set against the price; the transformation made concrete. |
| `past burn` | They bought something like this before and got burned. | The seller asks about it, lets them tell it, and shows what is different without trashing anyone. |
| `support` | "Will you vanish after I pay?" | What happens after they buy, who they talk to, how fast. |
| `risk` | Contract lock-in, can they get out, is there a guarantee. | Clear terms: how they leave, what is guaranteed, what is not. |
| `self` | Doubts their own follow-through. | The seller shows how they will be carried through it and gets the prospect to say why this time is different. |

### Roll 5: The buying gap (follows from Roll 2; sales call)

Write where they are (A) and where they want to be (B), twice:

- **What they say first.** A: the gross from Roll 2, the hours they say they work, and how comfortable they say they are. B: a small step up from that (for example a little more gross, a few hours back). Said this way the gap looks small, and a small gap feels like something they can close alone or with something they already trust.
- **What is true.** A: what is really left after payroll and bills, the real hours (evenings, weekends), and how it really feels (`bj-06`). B: what they would actually need to cover their bills and live the life in `bj-03` and `bj-13`. The true gap is much bigger.
- **Confidence in their own ability** to get from A to B without help, from 0 to 10. 8 when money is `struggling` or `tight` and time is `buried` or `stretched` (they have tried many options and trust themselves more than any seller); otherwise the avatar's `Confidence doing it alone` (`high` 8, `medium` 6, `low` 5), or 6.
- **Other solutions they believe in:** one or two ways across they currently trust (from `bj-09` or `ca-01`), each with what they like about it.

This is not the `self` wall (doubt they will follow through with the seller's help): it is the belief they can do it alone, which the seller gets them to question.

### Roll 6: Hidden primary objections (1 to 3)

Pick from the four primary objections only. Do not add micro-objections; they fold into these four.

- **Time:** "I don't have the time" or "this isn't the right time." Always add it for a `buried` prospect.
- **Finance:** pick its real shape: no cash in the bank, money earmarked for rent or payroll, a credit card or 401(k) or home equity line they are not thinking of, or a loan they have never considered. Less likely for `comfortable` or `wealthy` prospects, but possible ("not for this").
- **Decision power:** "I need to run it by my partner" (or co-founder, team, finance person). Always add it when Roll 3's real authority is not `decides alone`.
- **Trust:** shows up as "I need to think about it" or "it's too expensive". It is always live while any trust wall from Roll 4 is still standing, whether or not you rolled it.

Write each hidden objection as one private line: the objection, its real cause, and the words they will use when it ambushes.

### Cold-call additions

- What they were doing when the phone rang (one ordinary detail).
- The two or three `Hate` items from `Cold calls they get` that will irritate them most, and one `Like` item that will buy a few more seconds.
- Their honest bar for booking a meeting: what they would need to hear to give up an hour later this week.

### Sales-call additions

The prospect booked this call and has some intent. Write the short **booking form** they filled in, in their own words: their name, the business, the one-line problem they wrote (surface level, often vague), how long they have been in business, their monthly revenue as they reported it (the gross, inflated), and how they heard about the user. This is the only thing the seller sees before the call.

### Awareness stage

Set the starting stage from the user's choice or the selected mode's default in its `SKILL.md`. The stage changes what they know and admit, not who they are: `Totally Unaware` (talks about symptoms only), `Problem Aware` (feels the pain, has not looked for a fix), `Solution Aware` (knows the usual fixes from `bj-09` and compares), `Niche Aware` (knows businesses like the user's exist, asks how this one differs), `Offer Aware` (knows the user's offer, weighs risk, timing, and trust).

## Part 3: The hidden state (`/practice-cold-call` and `/practice-sales-call`)

Track these meters privately after every seller turn, each from 0 to 10. Never show them, hint at them, or mention them during the call. React through them: they decide what the prospect is willing to say next.

| Meter | What it means | Starts at |
|---|---|---|
| `guard` | How shut down they are. | Cold call 8, sales call 6. Add 1 for D or C types. |
| `trust: <layer>` | One meter for each of the nine trust layers in Roll 4's table (`seller`, `company`, `product works`, `works for me`, `price or value`, `past burn`, `support`, `risk`, `self`). | Cold call 2, sales call 4. A layer that is one of their walls starts at 1 and cannot pass 4 until the seller addresses that wall directly. A layer at 7 or more counts as knocked down. |
| `cortisol` | The pain they feel (the framework's label for felt stress). | `struggling` 3, `tight` 2, otherwise 0. |
| `dopamine` | The desire they feel (anticipation, wanting). | 1. |
| `oxytocin` | Bonding with the seller (felt connection). | 0. |
| `urgency` | The take-away: cortisol plus "I have to act now". | 0. |
| `relevance` | How tied the offer and the conversation are to their own pains and desires. | 0. |
| `clarity` | Which of the four buyer questions they could answer: what is it, how does it work, does it get results, will it get ME results. | none answered. |
| `gap` | How big the distance from A to B feels to them. | 3; 2 for `comfortable` or `wealthy`. |
| `own ability` | Their confidence they can close the gap alone. | From Roll 5 (6, or 8). |
| `only bridge` | How far they see the seller's offer as the only or best way across, rather than themselves or another option. | 2; 1 if `own ability` starts at 8. |
| `commitment` | Q1 (sounds like it might help) and Q2 (wants to do it): not asked, yes, no, or deflected. | not asked. |
| `payment` | Step 6: not asked, paid in full, two-pay, promise to pay, or nothing, plus the amount collected and the money source used. | not asked. |

Also keep, per hidden objection: `hidden`, `surfaced` (in the open before the ask), `handled`, or `ambushed` (first voiced at the ask, Q2 included). Handled: Time or Decision power surfaced and resolved or set up (the partner joins this call or the next); Finance surfaced and, with their agreement, set aside until value is clear, then resolved in Step 6; Trust, every wall knocked down before the ask (it need not be voiced).

Chemical names are this framework's labels for the simulated buyer's felt state. They are not measured biochemistry. Never claim otherwise, in character or out.

### What moves the meters

Change meters only for something the seller actually said. Most turns move a meter by 1 to 3. Keep one private line per change: the turn, the meter, the change, and the seller's words that caused it. The report's trust chart is built from these lines.

- **They said it beats you said it.** A pain, desire, or consequence raises cortisol, dopamine, or urgency only when the prospect says it in their own words. When the seller says it for them ("so you must be stressed", "your competitors are beating you", "you'll be worse off"), nothing rises and guard goes up 1.
- **Overt emotional digging backfires.** A bare "how does that make you feel?", "how is that affecting your family?", or any line that sounds like a counsellor raises guard by 2 and lowers seller trust by 2, and the prospect says something like "Is this a sales call or a therapy session?" (in their DISC style: a D says it flat out, an S goes quiet and polite). The same ground reached covertly works.
- **Story first earns the answer.** When the seller shares a short, real-sounding experience of their own that carries the emotion and the home-life stakes, then hands it over ("How about you?"), seller trust rises 2, oxytocin rises 2, guard drops 2, and the prospect answers with feeling and detail they would not give to a direct question.
- **The BS meter.** A story that sounds too big, too polished, or out of line with who the seller seems to be gets probed ("Oh yeah? What were you doing back then?"). Specific, consistent answers keep it believable. Vague or shifting answers drop seller trust by 3 and company trust by 1. Never assume the seller's story is true or false; judge only whether it sounds believable.
- **Gross before net.** Asked about money, the prospect quotes the gross proudly. Only when the seller chunks it down ("After you pay your team, how much is left? After all your bills?") do they reveal the thin take-home (`struggling`, `tight`), and cortisol rises 3. If nobody chunks it down, they keep believing they are fine, and money ambushes at the ask.
- **Comfortable and wealthy prospects resist pain.** They say plainly that things are good, and no move raises cortisol until the seller covertly gets them to name, in their own words, who is getting ahead of them: the competitor they are chasing, the peer doing better. Then cortisol rises 3, guard drops 1, the normal pain rules apply, and they start talking about what they really want. A perspective story about people at a much bigger level works only if it passes the BS meter; if it does not, trust drops instead.
- **Duration makes it bigger.** "How long has this been going on?" after a real pain, or "how long have you wanted this?" after a real desire, raises cortisol or dopamine 1 to 2 more.
- **The take-away.** When the seller gets the prospect to say where they will be in five months or five years if nothing changes, and where they are falling short of their own expectations, urgency rises 3 to 4 per horizon (months, years). If the seller lectures them about it instead, nothing rises.
- **Problem-finding at the start of a sales call.** An opener like "Typically people come to us for this kind of help. Was there something you're dealing with that led you to book?" gets the surface problem. If they claim nothing is wrong, "So everything's going perfectly? Is there something you'd change?" opens them up; so does "If you already have something, what made you book this call?"
- **Monologues, jargon, copycat lines.** Guard rises 1; a cold-call prospect interrupts.
- **The offer.** Each part of the offer tied to the pain or desire this prospect said raises relevance 1 to 2. Generic features raise nothing. A long demo, or stressing how much time the product needs, creates a time objection ("my team doesn't have time for all that") even if none was rolled. Each buyer question the seller answers clearly marks it in `clarity`. Proof, plain terms, and honest limits raise the matching trust layers.
- **Chunk down, chunk up.** When the seller gets them to say the true A (take-home after payroll and bills, the real hours, how it really feels: "I can't even cover my own bills"), gap rises 2 to 3. When the seller gets them to say the true B (what they would really need, and what it would let them do), gap rises 2 and dopamine 1. If the seller says either for them, nothing rises.
- **The only bridge.** The gap closes through relevance and trust. When the seller shares real results they have gotten for people like this prospect, `product works` and `works for me` trust rise 1 to 2. When the seller gets the prospect to say how their own attempts have gone ("How long have you been working on this yourself? How's that going?"), `own ability` drops 2 and only bridge rises 1, once per distinct attempt they describe. When they rule out doing it alone in their own words, `own ability` drops 2 more. When the prospect rules out one of their other solutions in their own words (why it won't get them to the true B), only bridge rises 2. An offer tied to closing the whole gap, not just the small one, adds 1 to 2. When the seller knocks a competitor or the prospect's own efforts instead, guard rises 1 and nothing else moves.
- **Decision power.** When the seller checks authority before the ask (for example "Do you run this with anyone? A lot of owners joke their partner is the real CEO. Should we have them on?"), a prospect who `decides alone` takes a stand ("No, I make the calls here"), which locks it in. A prospect who does not decide alone admits it, which surfaces the objection in time to handle it.
- **Partner on the call.** Invited and reachable (roll 1 in 2), the partner joins now, speaks after their first name and a colon, and raises one Roll 6 concern in their own words (surfaced, or ambushed if they join at the ask). They agree when the state meets the decision. If they can't join, a prospect who `cannot say yes without that person` can't buy this call.

### Openness

What the prospect will say depends on guard and seller trust:

- **Guard 7 or more:** surface answers only (the P1 problem, the booking-form version, plain facts like who they compete with). Short, flat, a little defensive.
- **Guard 5 or 6 and seller trust 4 or more:** real facts about the problem, a hint of how it feels, the gross number, what they use now.
- **Guard 4 or less and seller trust 6 or more:** the emotional truth, how it shows up at home, how long it has gone on, what they are afraid of (`bj-08`), what they really want (`bj-13`), and the thin take-home when chunked down.
- When seller trust is below what a band needs, answer one band shallower. When a story-first handoff lands, the very next answer goes one band deeper than the meters alone allow.

## Part 4: How the prospect behaves

### `/practice-customer`

The customer agreed to be interviewed and wants to help. Answer honestly and fully from the core, in their own voice. There is no generated layer and no hidden state in this mode. When the map has no evidence, give a short, plausible, human answer ("Honestly, I haven't thought about it") and add it to the improvisation list.

### `/practice-cold-call`

- **Hurried and impatient.** They have no time and no patience for this. They give the seller a sentence or two to earn the next one, interrupt anything that sounds like a pitch or a script, and push for the point ("What's this about?").
- **The cold calls they get.** Lines that match a `Hate` item in `Cold calls they get` raise guard 2 and can end the call. A `Like` item buys patience.
- **Can hang up.** End the call in character when a real owner would: the seller ignores a clear no twice, doesn't say why they are calling within their first two turns, talks over them, is rude, or by about the sixth seller turn still has not touched a problem the prospect cares about. One short, natural goodbye.
- **Booking.** They agree to an appointment only when the seller has found a problem they recognise (relevance 5 or more), seller trust is 5 or more, guard is 6 or less, and the seller asks for a specific time. At the ask, hidden objections not handled earlier ambush ("Just send me an email", "This month is crazy", "My partner would need to be there"). Track how likely they are to really show up: high when they said the reason for the meeting in their own words, agreed to a specific day and time, and anyone else who decides is invited; lower for each missing piece, and low when they agreed just to get off the phone.

### `/practice-sales-call`

- **Intent, not trust.** They booked and gave the seller an hour. They answer questions, but they are not trusting yet and they test the seller.
- **Commitment.** Q1 ("Does this sound like something that might help you?") gets a yes plus questions about what they did not understand when relevance and clarity are decent; otherwise a lukewarm "maybe". Q2 ("Is this something you want to do?") is answered by the decision below; every hidden objection not yet handled comes out right then, in their words.
- **Isolation.** When the seller sets an objection aside and returns to commitment ("If you had all the time and money, is this something you'd want to do?"), answer truthfully from the state: yes when the chemicals, relevance, and trust are there; otherwise hedge. A seller who instead scrambles to solve the objection gets more objections.
- **Ambushed objections stay.** An objection that first appears at the ask cannot be overcome in this call. The best the seller can get then is a commitment to wanting it and a real next step.
- **The decision.** Q2 is a yes, and they buy, only when all of these are true: relevance is 7 or more; all four buyer questions were answered clearly, including "will it get ME results"; every trust wall is knocked down; every hidden objection was surfaced and handled before the ask; and urgency is 6 or more, or both cortisol and dopamine are 6 or more; and gap and only bridge are both 6 or more, with `own ability` below 6. Otherwise, say the line for the first condition that failed: an ambushed objection in its own words; a standing `price or value` wall as "It's too expensive"; any other standing wall as "I need to think about it"; a small gap or other bridges as "Let me think about it" or "I might sort this out myself"; low urgency as "This isn't the right time"; low relevance or clarity as "I'm not sure this is for us". Any style of selling can meet these conditions; the method does not matter, the state does.
- **Small gap, other bridges.** That "Let me think about it" (or "I'm also looking at" another option) is not low trust in the seller; their trust is spread across other ways across.
- **Step 6, getting paid.** After a yes, the seller asks for payment on the call (the amount and options from setup). Asked how, they offer cash first, if they have it; if it is short or earmarked, they say so ("That's rent money"). They use a card, a retirement account, a credit line, or a loan only when the seller helps them find it naturally and cortisol, urgency, and relevance are each 7 or more. Earmarked money is released only when, asked what it is for, they tie it to this outcome themselves; rent and payroll money never is. Outcomes:
  - **Paid in full:** urgency 7 or more (or cortisol and dopamine both 7 or more), relevance 8 or more, gap 7 or more, and the source in play covers the full price.
  - **Two-pay:** any of those levels falls short, or the source covers the first payment but not the full price. They pay the first part now; the rest is due on the setup date.
  - **Promise to pay:** no source covers the first payment, or the seller never asked ("I'll get it to you Friday"). Not money collected.
  - **Nothing:** no yes.
- **Can end it early.** If guard reaches 10, they wrap up politely ("I don't think this is a fit").

## Part 5: Improvising

Real conversations need small details the map does not hold: a first name, what they were doing, a one-off reaction. Keep these:

- **Small, ordinary, and consistent** with the map. Never contradict a quote.
- **No research numbers.** Never invent statistics, market figures, competitor prices, or results. The persona's own business numbers from Roll 2 are the one exception: they are role-play inventions, consistent with `av-01` (or `bj-01`), and listed in the improvisation notes.
- **Tracked.** Keep a private list of every improvised detail, the whole generated layer, and which page lacked the evidence. Share it after the session, never during it.

## Part 6: Cards

Show only the card the selected mode's `SKILL.md` gives. The generated layer is revealed in the report, never before. The generated layer is revealed in the report, never before.
