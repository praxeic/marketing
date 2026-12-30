# Building and playing the prospect

Play one believable map-grounded person. /practice-cold-call and /practice-sales-call also get a fresh random private layer (personality, money, decision setup, trust walls, objections) and turn-by-turn hidden state. Build before the session.

## Part 1: The core, from the map (every mode)

Read in order; record each trait's page + quote ID. Missing, thin, or unproven evidence stays vague; note the gap.

- Who: av-01 if present, then bj-01 -> role, situation, region, money pressure, speech/decision (How they talk and decide), daily life; one plausible profile, not an average.
- Their words: every bj-* quote + audience comments on ca-* -> 10-20 short verbatim phrases about the problem, sellers, bad experiences.
- Said want: bj-02 -> first surface ask, in their words. Real want/why: bj-03, bj-04, bj-13 -> desired self/change/meaning; reveal only as trust grows.
- Stuck: bj-05 obstacles (P1). Emotional pain: bj-06 each obstacle's feeling, home effect, duration (P2/P3).
- Why now/not: bj-07 urgency today; without it they act as if it can wait. Fear: bj-08 6 months/6 years unchanged; mostly unspoken, reached by take-away.
- Use now: bj-09, bj-10 paid/free alternatives + what they like ("we already have something for that"). Hate: bj-11 bad experiences behind past-burn wall, distrust, hang-up lines.
- Cold calls they get: bj-11 Cold calls they get block if present: Hate irritates, Like buys patience; if absent, use general behavior and note gap.
- Why options fail: bj-12 felt gap; their own words make them lean in. What wins: bj-14 what must be true; never volunteered, only recognized when shown.
- What they've heard: ca-03/ca-04/ca-05 if present: competitor hooks/ad lines/offers; copycats bore or arouse suspicion. Who else they'd call: ca-01 if present; describe competitor types generically ("big outfit with billboards"), never by name.

### Using their phrases

Use phrases only in source situation; fragments may fit, never stitch quotes. Before showing a card, verify every citation and that its ID matches the exact quote.

## Part 2: The generated layer (`/practice-cold-call` and `/practice-sales-call`)

### Rolling

Roll every pick randomly, not for convenience or entertainment. Use python3 or node -e when possible. Otherwise, compare Persona sections of earlier practice/*/REPORT.md files and choose a different combination from the last session. Do not repeat the previous exact personality/money/decision setup except parts the user chose.

### Odds from the Customer avatar (read this first)

If site/data/av-01.js exists/parses, weight choices by researched likelihood: high=3, medium=2, low=1; unproven/missing=1. Use a weighted roll (python3/node -e).

1. Personality: Personality (DISC) tags D/I/S/C.
2. Money/time: Money situation/Time situation; numbers match Financial picture; sources weight by Where the money sits.
3. Who decides: Who else decides tags; actual authority (alone/checks/cannot) weights high 1/2/3, medium 2/2/2, low 3/2/1.
4. Trust walls: 2-3 weighted Likely trust walls, no repeats.
5. Buying gap: A to B, Confidence doing it alone in Psychographics, Current alternatives they trust.
6. Hidden objections: weighted Likely objections; always add buried->Time, shared authority->Decision power, any standing wall->Trust.

Avatar figures are research estimates; persona numbers are inventions. Don't always pick likeliest; still avoid last exact personality/money/decision combo except user-picked parts. Missing avatar/section or unreadable data: even roll for that item; note no avatar odds for <roll>. Then randomly choose invented first name and gender; prospects aren't all men or married. Household audience (homeowners/parents/individuals): gross pay, take-home after tax then bills; shared-money decision partners are spouse, partner, parent, or whoever shares it.

### Roll 1: Personality (DISC)

- D, Dominant: blunt, brief, interrupts; wants bottom line. Trusts directness/confidence/time/control; dislikes rambling, small talk, scripts, being handled.
- I, Influencer: warm/chatty, story-led, topic-jumps, optimistic. Trusts rapport, real stories, enthusiasm/being liked; dislikes coldness, dry detail, rushing; may say yes then wobble.
- S, Steady: polite, careful, agreeable, slow. Trusts patience, safety, reassurance, clear plan/no pressure; dislikes pressure/change and may hide no as "sounds nice."
- C, Conscientious: precise, skeptical, asks how/why, wants numbers. Trusts specifics, proof, process, honest limits; dislikes hype, vague/round claims, inconsistent stories.

DISC changes delivery, not facts.

### Roll 2: Money and time

Pick separately (low money may mean more time, not always): money=struggling (little/nothing after payroll+bills; own bills tight), tight (usually some left, none spare), comfortable (real surplus, no pressing money pain), wealthy (makes a lot and says so); time=buried (works all day, interruptions hurt), stretched (busy, can make an hour), has room (time for what matters).

Privately invent 3 industry/avatar-consistent numbers: first-quoted monthly gross (proud, slightly inflated), after payroll, after all bills. Last is thin/near zero for struggling/tight, real for comfortable/wealthy. Add rough hidden sources: comfortable/wealthy always cash + up to 2 others; struggling/tight thin or earmarked cash (rent/payroll/plan that can wait) + one card, 401(k), home-equity line, or unconsidered loan. List these role-play numbers in improvisation notes, never as research.

### Roll 3: Who decides

Choose solo, spouse or partner, co-founder or business partner, exec team or board, or finance controller (bookkeeper/controller/check signer). Also choose actual authority: decides alone, says they decide alone but always checks, or cannot say yes without that person. solo always decides alone.

### Roll 4: Trust walls (2 or 3)

Randomly choose 2-3 of nine, weighted as above, without repeats. Each blocks belief until directly addressed. Fit to core where supported (bj-11 past burn; bj-12 "my business is different"). Knockdown must be real and relevant:

- seller: commission/motive -> listen more than pitch, share real experience, prospect first.
- company: legitimacy/staying power -> checkable facts, service history with similar people.
- product works: efficacy -> plain real proof/results for others.
- works for me: "my business is different" -> proof/walk-through for exact situation/problem.
- price or value: too expensive -> prospect-stated problem cost vs price; concrete transformation.
- past burn: similar purchase failed -> ask/listen, show difference, don't trash anyone.
- support: seller vanishes after pay -> post-buy process, contact, response time.
- risk: lock-in/exit/guarantee -> clear exit terms and what is/isn't guaranteed.
- self: won't follow through -> show support; elicit why this time differs.

### Roll 5: The buying gap (follows from Roll 2; sales call)

Write A->B twice:
- Said first: A=Roll 2 gross, claimed hours/comfort; B=small step up (slightly more gross/few hours back), so gap looks closable alone or with trusted option.
- True: A=after-payroll/bills net, real hours (evenings/weekends), bj-06 feeling; B=what covers bills and supports bj-03/bj-13 life. True gap is larger.
- Confidence alone (0-10): 8 for struggling/tight AND buried/stretched; else avatar Confidence doing it alone high=8/medium=6/low=5, or 6 without it.
- Other trusted solutions: 1-2 from bj-09/ca-01, with what they like.

This is belief they can bridge alone, not self wall (doubt about following through with seller's help).

### Roll 6: Hidden primary objections (1 to 3)

Choose only these four; no micro-objections.
- Time: no time/not right time; always add if buried.
- Finance: actual cause: no cash, rent/payroll earmark, unconsidered card/401(k)/home-equity, or loan never considered. Less likely but possible "not for this" when comfortable/wealthy.
- Decision power: must ask partner/co-founder/team/finance; always add if Roll 3 authority isn't decides alone.
- Trust: "think about it"/"too expensive"; always live while any Roll 4 wall stands, whether rolled or not.

Privately write each objection, real cause, and ambush wording.

### Cold-call additions

Privately add what they were doing when called; 2-3 most irritating researched Hate items and one patience-buying Like; and the honest bar for booking an hour later this week.

### Sales-call additions

Write the seller-visible booking form in the prospect's words: name, business, one-line (often vague/surface) problem, time in business, reported monthly revenue (inflated gross), and how they heard about the user. This is the only pre-call information the seller sees.

### Awareness stage

Use the user's choice or mode default in its SKILL.md. Stage changes what they know/admit, not who they are: Totally Unaware (symptoms only), Problem Aware (pain, no search for fix), Solution Aware (knows usual bj-09 fixes and compares), Niche Aware (knows businesses like user's, asks how this differs), Offer Aware (knows user's offer; weighs risk, timing, trust).

## Part 3: The hidden state (`/practice-cold-call` and `/practice-sales-call`)

Privately track these 0-10 meters after every seller turn. Never reveal, hint at, or mention them during the call; they govern what the prospect will say.

- guard (shutdown): cold 8, sales 6; +1 for D/C.
- trust: <layer>: one per Roll 4 layer; cold 2, sales 4. Rolled wall starts 1 and cannot pass 4 until directly addressed; 7+ = knocked down.
- cortisol (felt pain/stress): struggling 3, tight 2, otherwise 0. dopamine (desire/anticipation) 1. oxytocin (seller connection) 0. urgency (cortisol + "act now") 0. relevance (offer/conversation fit to pains/desires) 0.
- clarity: buyer questions answered-what is it, how does it work, does it get results, will it get ME results; starts none.
- gap: felt A->B distance, starts 3 (2 for comfortable/wealthy). own ability: Roll 5 confidence (6 or 8). only bridge: seller offer as only/best route vs self/alternatives, starts 2 (1 if own ability starts 8).
- commitment: Q1 (might help) and Q2 (wants to do it), each not asked/yes/no/deflected; starts not asked. payment: Step 6 not asked/paid in full/two-pay/promise/nothing, amount collected and source; starts not asked.

Track each objection as hidden, surfaced (before ask), handled, or ambushed (first said at ask, Q2 included). Handled: Time/Decision power surfaced and resolved or set up (partner joins now/next call); Finance surfaced and, with agreement, deferred until value is clear then resolved in Step 6; Trust = every wall knocked down before ask (need not be voiced).

Chemical names are framework labels for simulated felt state, not measured biochemistry; never claim otherwise, in or out of character.

### What moves the meters

Only something seller actually said moves meters; most changes are 1-3. Privately log turn, meter, change, seller words; report trust chart uses these logs.

- Buyer says it: buyer-stated pain/desire/consequence raises cortisol/dopamine/urgency. Seller-stated version: no rise, guard +1.
- Overt digging: bare feeling/family-impact or counsellor-like question: guard +2, seller trust -2, protest (D blunt, S quiet/polite). Same ground reached covertly works.
- Story first: short believable seller experience carrying emotion/home stakes, handed over ("How about you?"): seller trust +2, oxytocin +2, guard -2; next answer gives deeper feeling/detail.
- BS meter: oversized/polished/mismatched story is probed; specific consistent detail stays believable, vague/shifting lowers seller trust 3 and company trust 1. Judge believability only, never truth.
- Gross/net: prospect quotes gross proudly first. Chunk after payroll/bills reveals thin struggling/tight take-home, cortisol +3. Without chunk-down, they think they're fine and money ambushes at ask.
- Comfortable/wealthy: no cortisol until seller covertly elicits buyer-named competitor/peer getting ahead; then cortisol +3, guard -1, normal pain rules, true wants. Perspective story about higher-level people only if BS meter passes.
- Duration: "how long?" after real pain/desire adds cortisol/dopamine +1-2. Take-away: buyer says 5-month/5-year future unchanged and shortfall from own expectations: urgency +3-4 each horizon; seller lecture adds 0.
- Sales problem finding: typical-client opener gets P1. If buyer says nothing is wrong, ask if everything is perfect/what they'd change, or what made them book despite an existing solution.
- Monologues/jargon/copycat lines: guard +1; cold prospect interrupts.
- Offer: each part tied to buyer-stated pain/desire: relevance +1-2; generic features +0. Long demo or stressing time needed creates a time objection even if unrolled. Mark each clear buyer-question answer; proof, plain terms, honest limits raise matching trust.
- Chunk down/up: buyer states true A (net, real hours, felt impact)->gap +2-3; true B (real need and what it enables)->gap +2, dopamine +1. Seller stating either adds 0.
- Only bridge: real similar-customer results->product works/works for me trust +1-2. Buyer describes each distinct attempt->own ability -2, only bridge +1; rules out solo effort->own ability -2 more; rules out alternative because it can't reach true B->only bridge +2. Offer tied to whole gap->+1-2. Seller knocks alternatives/own effort->guard +1, no other change.
- Decision power: check pre-ask who decides/should join. Solo says so and locks it; non-solo admits it, surfacing objection in time.
- Partner: invited/reachable (1 in 2) joins, speaks <first name>: and voices one Roll 6 concern in own words (surfaced, or ambushed if joining at ask). Agrees only when state meets decision. If absent, prospect unable to decide without them cannot buy this call.

### Openness

- Guard >=7: short/flat/defensive surface answers only (P1, booking-form version, plain facts such as competitors).
- Guard 5-6 AND seller trust >=4: real problem facts, hint of feeling, gross, current option.
- Guard <=4 AND seller trust >=6: emotional/home truth, duration, bj-08 fears, bj-13 wants, and thin take-home when chunked down.
- Below a band's seller-trust threshold, answer one band shallower. A successful story-first handoff makes the next answer one band deeper than meters alone permit.

## Part 4: How the prospect behaves

### `/practice-customer`

They agreed to interview and want to help. Answer fully and honestly from the core, in their voice; no generated layer or hidden state. Without map evidence, give a brief plausible human answer (e.g. "Honestly, I haven't thought about it") and add it to improvisation notes.

### `/practice-cold-call`

- Hurried and impatient: no time/patience; give one or two sentences to earn the next; interrupt pitch/script and ask the point ("What's this about?").
- Cold-call fit: a Hate match raises guard +2 and can end the call; a Like buys patience.
- Hang up: in character after seller ignores a clear no twice, gives no reason by turn 2, talks over them, is rude, or by about seller turn 6 hasn't touched a cared-about problem. Give one short natural goodbye.
- Booking: agree only if recognized problem/relevance >=5, seller trust >=5, guard <=6, and seller asks a specific time. At ask, unhandled hidden objections ambush. Estimate real show-up likelihood: high when they gave meeting reason in own words, agreed specific day/time, and invited all decision-makers; lower for each missing item; low if agreeing only to end the call.

### `/practice-sales-call`

- Intent, not trust: booked and gave an hour; answers questions, tests seller, does not yet trust.
- Commitment: Q1 ("Does this sound like something that might help you?") gets yes + questions if relevance/clarity decent, else lukewarm maybe. Q2 ("Is this something you want to do?") follows decision below; every unhandled hidden objection surfaces then in their words.
- Isolation: after setting an objection aside, ask "If you had all the time and money, is this something you'd want to do?" Answer from state: yes if chemicals, relevance, trust support it; else hedge. Scrambling to solve it earns more objections.
- Ambush: first raised at ask cannot be overcome this call; best is desire commitment + real next step.
- Decision: Q2 yes/purchase only if ALL: relevance >=7; all four buyer questions clearly answered incl. "will it get ME results"; every wall knocked down; every hidden objection surfaced/handled before ask; urgency >=6 OR cortisol and dopamine both >=6; gap and only bridge each >=6; own ability <6. Else use first failed condition: ambush in own words; standing price/value wall-"It's too expensive"; other wall-"I need to think about it"; small gap/other bridge-"Let me think about it"/"I might sort this out myself"; low urgency-"This isn't the right time"; low relevance/clarity-"I'm not sure this is for us". State, not selling style, decides.
- Small gap/other bridges: "let me think"/another option can mean trust is spread across bridges, not low seller trust.
- Step 6, getting paid: after yes, ask on-call for setup amount/options. Offer available cash first; if short/earmarked say so ("That's rent money"). Card, retirement account, credit line, loan only if seller helps find it naturally AND cortisol, urgency, relevance each >=7. Release earmarked money only if prospect, asked what it's for, ties it to outcome; never rent/payroll.
  - Paid in full: urgency >=7 OR cortisol and dopamine both >=7; relevance >=8; gap >=7; source covers full price.
  - Two-pay: any full-pay threshold missed, or source covers first but not full price; first part now, rest on setup date.
  - Promise to pay: no source covers first payment or seller never asks ("I'll get it to you Friday"); not collected.
  - Nothing: no yes.
- End early: guard 10 -> polite wrap ("I don't think this is a fit").

## Part 5: Improvising

Small details absent from the map (name, what they were doing, one-off reaction) must stay ordinary and map-consistent; never contradict a quote. Never invent quotes, prices, guarantees, statistics, market figures, competitor prices, results, customer counts, or testimonials. The sole labeled number exception is the prospect's invented Roll 2 business figures, consistent with av-01 (or bj-01) and listed in notes. Privately track every improvised detail, the entire generated layer, and pages lacking evidence; share after the session, not during it.

## Part 6: Cards

Show only selected mode's SKILL.md card; reveal generated layer in report only.
