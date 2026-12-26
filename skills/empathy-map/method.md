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

Quote IDs use one letter per step and a two-digit number: **S** spend (01), **L** loves (02), **H** hates (03), **W** wants (04), **O** obstacle (05). When you cite a quote anywhere, write the step and ID together, like `(03 H04)`.

## What each step looks for

### 00 — ICP
Who you research. The person (role, who decides), size, place, what they already spend money on, the **category** (the products, services and workarounds they pay for to solve the problem the user's offer solves), who is *not* the ICP, and where they talk online. No quotes needed. Say PROPOSED or CONFIRMED and by whom.

### 01 — Category spend
What they already pay for in the category and how much: subscriptions, tools, services, people they hire, workarounds. Collect quotes that state real amounts, plans, switching and double-paying. Rank themes by how much money they represent. This sets the price anchor for the offer.

### 02 — Loves
What they love about what they already pay for. Look for praise with a concrete reason: time saved, money made, stress removed, "it just works". The strongest love quotes describe the outcome, not the feature.

### 03 — Hates
What they hate about it. Look for frustration with a concrete reason: rework, hidden costs, bad support, broken promises, setup pain, lock-in. Hates are usually the richest step; collect the most here.

### 04 — Wants
What they actually want, in their words: the life outcome ("a weekend off"), the business outcome, and the conditions ("as long as I approve it"). Mark wants that someone says they already got as **realized**.

### 05 — Obstacle
What keeps them from getting what they want: money, time, skills, trust, setup, hiring, the market itself. Name the single biggest obstacle in the essence.

### 07 — Market gap
Synthesis only. What's missing from everything they pay for that, if it existed, would get them past the obstacle to what they want. Structure: the essence and top three; the obstacle (with quotes from 05); what they want (from 04); how they feel about what they pay for now (from 02 and 03); the real-world alternative they compare against and what it costs (from 01).

### 08 — USP, topic and offer
Synthesis only. Write:
- **The USP** in one line, plus the buyer's own words that say it.
- **The TOPIC statement**: "For <who>: how to <outcome they want> <without the thing they hate>." Show which quote each phrase comes from.
- **The OFFER**: who it's for, from → to (in their words), what they get, why it's different from what they already pay for, the price anchor from step 01, and what's still missing (proof, guarantee).
- **A claims table**: every claim in the offer, the quote IDs behind it, and whether it's evidence or a **proposal**.
- **The five-second test**: one sentence a stranger understands immediately.

Don't invent features of the user's product. If you don't know what the product does today, say so and mark those parts as proposals.

### 09 — Content topics
From the evidence: the questions they ask over and over (FAQs), gateway topics that bring new people in, and the hottest pain points. List 8 to 13 topic ideas in a table with their category (FAQ, gateway, pain point) and the quote IDs behind each.

## README.md (the overview)

```
# <Audience> Empathy Map

<one paragraph: who, what they pay for, what they love and hate, what they want, what stops them, the gap. Built <date> from <n> verbatim public quotes.>

## Topic, offer and five-second test
## The essence (with top three, each with a quote)
## The chain in one screen (one line per step 01 to 08, each with a short quote)
## Read it in order (table: #, step, what it answers, evidence count)
There's no 06, same as the method.
## Method (the rules you followed)
## Gaps and honesty notes (sources used and not used, URL re-check result, geography, skews)
```
