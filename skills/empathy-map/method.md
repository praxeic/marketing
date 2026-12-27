# The empathy-map method, step by step

Read this before you start a map. It explains what each step is for, what to look for, and how each Markdown file is laid out.

## Navigation line

Put a navigation line at the top and bottom of every step file, for example:

`<sub>[← 01 Category spend](01-category-spend.md) · [Index](README.md) · [03 Hates →](03-hates.md)</sub>`

## Layout of a research step (01 to 05)

```
<nav line>

# 02 — What they LOVE (in their own words)

Category research: <the category in plain words>. No product of ours is assumed. Collected <YYYY-MM-DD>.

## The essence

<one or two plain sentences>

**Top three**
1. **<theme>** (<n> excerpts). “<verbatim quote>” (02 L01)
2. ...
3. ...

## Summary

1. <one line per finding, citing quote IDs>
... (5 to 10 lines; the last line is always the evidence limits: "<n> excerpts from <m> speakers, mostly <sources>...")

## How to read this

- Quotes are copied character for character from the public page. Typos are the poster's own.
- Excluded: <what you excluded and why>.
- <any caution about the sample, such as review clustering or one dominant source>

## Theme ranking

| # | Theme | Excerpts | Speakers |
|---|---|---|---|
| 1 | <theme> | <n> | <m> |

## 1. <Theme> — <n> excerpts / <m> speakers

**L01** · <Platform> · <handle or display name> · <YYYY-MM-DD> · <thread or review title, if any>

> <verbatim quote>

[Source](<url>)

<nav line>
```

Quote IDs use one letter per step and a two-digit number: **S** spend (01), **L** loves (02), **H** hates (03), **W** wants (04), **O** obstacle (05), **T** transformation (05b, only for quotes not already in 04 or 05). When you cite a quote anywhere, write the step and ID together, like `(03 H04)`.

## What each step looks for

### 00 — ICP
Who you research. The person (role, who decides), size, place, what they already spend money on, the **category** (the products, services and workarounds they pay for to solve the problem the user's offer solves), who is *not* the ICP, and where they talk online. No quotes needed. Say PROPOSED or CONFIRMED and by whom.

### 01 — Category spend
What they already pay for in the category and how much: subscriptions, tools, services, people they hire, workarounds. Collect quotes that state real amounts, plans, switching and double-paying. Rank themes by how much money they represent. This sets the price anchor for the offer.

### 02 — Loves
What they love about what they already pay for. Look for praise with a concrete reason: time saved, money made, stress removed, "it just works". The strongest love quotes describe the outcome, not the feature.

### 03 — Hates
What they hate about it. Look for frustration with a concrete reason: rework, hidden costs, bad support, broken promises, setup pain, lock-in. Hates are usually the richest step; collect the most here.

### 04 — Wants and meaning
What they actually want, in their words: the life outcome ("a weekend off"), the business outcome, and the conditions ("as long as I approve it"). Mark wants that someone says they already got as **realized**.

**Why it matters (required).** For each main want (each theme), find why it's meaningful to them: the emotional driver underneath, such as freedom, pride, family time, respect, security or relief. Look for quotes where they say why ("so I can be home for dinner", "I just want to feel like I'm not drowning"). Add this section after the themes:

```
## Why it matters

| Desire | Why it matters to them | Quotes |
|---|---|---|
| <theme title, exactly> | <the emotional driver, in plain words> | 04 W03, 04 W07 |
```

One row per want theme, using the theme's exact title. If no quote states the reason, write the driver you infer and start it with **Inference:**.

### 05 — Obstacle and emotional pain
What keeps them from getting what they want: money, time, skills, trust, setup, hiring, the market itself. Name the single biggest obstacle in the essence.

**Emotional pain (required).** For each main obstacle (each theme), find how it affects them emotionally: fear, shame, exhaustion, guilt, frustration, loneliness, overwhelm, resentment. Look for quotes where they express the feeling, not just the problem. Add this section after the themes:

```
## Emotional pain

| Obstacle | How it feels | Quotes |
|---|---|---|
| <theme title, exactly> | <the emotional pain, in plain words> | 05 O02, 05 O11 |
```

One row per obstacle theme, using the theme's exact title. Mark anything not stated in a quote with **Inference:**.

### 05b — Transformation
The specific change they want, in their own words. Synthesis of 04 and 05, plus any new quotes (IDs T01, T02 ...).

```
# 05b — Transformation

## The transformation

**FROM:** <their situation now, in their words> — and it feels <the feeling, from the emotional pain>.
**TO:** <the situation they want, in their words> — and it will feel <the feeling, from why it matters>.

> From “<short verbatim phrase>” to “<short verbatim phrase>”.

## The FROM side (quotes)
<3 to 6 quotes, cited by ID, that show the situation now and how it feels>

## The TO side (quotes)
<3 to 6 quotes, cited by ID, that show the situation wanted and how it would feel>
```

Example from a real map: from "everything runs through me" to "if I can take a Tuesday off and nothing breaks, that is success."

### 07 — Market gap
Synthesis only. What's missing from everything they pay for that, if it existed, would get them past the obstacle to what they want. Structure: the essence and top three; the obstacle (with quotes from 05); what they want (from 04); how they feel about what they pay for now (from 02 and 03); the real-world alternative they compare against and what it costs (from 01).

### 08 — USP, topic and offer
Synthesis only. Build it on the transformation (05b) and the emotional drivers (the pains in 05 and the meanings in 04): the offer moves them from the FROM to the TO, and speaks to the feeling, not just the task. Write:
- **The USP** in one line, plus the buyer's own words that say it.
- **The TOPIC statement**: "For <who>: how to <outcome they want> <without the thing they hate>." Show which quote each phrase comes from.
- **The OFFER**: who it's for, the transformation from → to (in their words, from 05b), what they get, why it's different from what they already pay for, the price anchor from step 01, and what's still missing (proof, guarantee).
- **A claims table**: every claim in the offer, the quote IDs behind it, and whether it's evidence or a **proposal**.
- **The five-second test**: one sentence a stranger understands immediately.

Don't invent features of the user's product. If you don't know what the product does today, say so and mark those parts as proposals.

### 09 — Content topics
From the evidence: the questions they ask over and over (FAQs), gateway topics that bring new people in, and the hottest pain points. List 8 to 13 topic ideas in a table with their category (FAQ, gateway, pain point) and the quote IDs behind each.

## README.md (the overview)

```
# <Audience> Empathy Map

<one paragraph: who, what they pay for, what they love and hate, what they want, what stops them, the gap. Built <date> from <n> verbatim public quotes.>

## The transformation (FROM → TO, in their words)
## Topic, offer and five-second test
## The essence (with top three, each with a quote)
## The chain in one screen (one line per step 01 to 08 including 05b, each with a short quote)
## Read it in order (table: #, step, what it answers, evidence count)
There's no 06, same as the method.
## Method (the rules you followed)
## Gaps and honesty notes (sources used and not used, sites reached only through the browser, sites skipped because they blocked plain fetching or needed a login (and what happened), URL re-check result, geography, skews)
```
