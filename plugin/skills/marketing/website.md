# Website plan (`/marketing` → Website)

Use saved owner, audience, competitor, Marketing messaging, and business facts. Follow `../marketing-research/data-format.md` → `### Website plan pages (wb-*)`; apply the critic in `method.md` and don't restate keys.

`website-overview` has no data; write `wb-home`, `wb-results`, `wb-sales`, `wb-policies`, `wb-contact`, `wb-services`, `wb-about`, `wb-team`. Keep each page separate, on-brand. Use supplied real photos of people, work, customers; list missing assets, naming roles (you, your crew), never people. Invent no people, credentials, or proof.

## Overview and home (`wb-home`)

Explain the questions in this order; trust sits behind every answer, not in a separate section:
1. What is it? What do you offer, or what do you help with?
2. How does it work?
3. Does it get results, and will it get results for me?
4. How do I get started?
5. If it doesn't work, is there some kind of guarantee?

Make one homepage section answer each question, in order:
1. **What it is:** plain hero headline (offer + who it helps), first-step CTA (supplied form/action/download), phone in top menu.
2. **How it works:** a real case study with pain, desired result, method/USP, and a path for a similar visitor. If unsupported, explain the owner's actual method and difference.
3. **Results for me:** real testimonials with actual results from avatars matching demographically, geographically, and financially, without hidden prerequisites. Invent none; name profiles to collect, each one person in a natural sentence, not a string of traits.
4. **Get started:** exactly three steps: first CTA, doing the primary offer, living its benefits.
5. **Guarantee:** offer 2–3 frameworks the owner can honor (satisfaction/refund, correction/redo, or measurable commitment with supportable terms). State tradeoffs; ask them to choose/confirm; promise nothing for them.

Reuse `wb-sales` `faq`, `features`, and `clarity` content where it fits; do not introduce conflicting offer details. FAQ at bottom answers researched objections. Add feedback form for why visitors acted/hesitated; flag handler setup.

## Other plan pages

- **`wb-results`:** its own page plus homepage proof. Tailor real testimonials, third-party reviews, case studies, and portfolio (e.g. pair each design with its customer's testimonial); list missing proof to collect.
- **`wb-sales`:** write the complete, research-grounded primary sales page in the canonical SalesWireframe order. Keep the full `landing` object and ordered `sections[]` together in `wb-sales.js`; do not create a separate sales-copy source.
- **`wb-policies`:** owner's jurisdiction only; show have/need, policy coverage, and no-legal-advice note. No GDPR for US-only owners, CCPA for Europe-based owners, or laws inferred from visitors.
- **`wb-contact`:** current locations, service area, address, email, and working phone; phone must be tappable. Flag missing or unverified details.
- **`wb-services`:** real products for e-commerce or services for others, tailored to the business and the confirmed `wb-sales` offer; invent none. Say who it's for in one natural line, never a list of audience types.
- **`wb-about`:** use the exact interview below, write only from answers, close with Marketing messaging `mc-mission`, and check they agree.
- **`wb-team`:** separate authority page with real team names, faces, roles, and credentials, tailored to business type.

Show only real, confirmed authority badges (license, bond, insurance, certifications, awards, memberships) and team credentials.

Out of scope: funnel; booking/quote/thank-you; per-service/city; Our Work gallery; FAQ/Careers pages; mobile-loading check; Google Business matching.

## About: origin-story interview

Before the interview, say: "This story helps customers see you were once where they are. Being open about struggle and failure builds trust, not weak authority; customers buy from someone who was once where they are." Ask each question exactly and in order; invent or skip nothing. Reassure as you go: "It's okay to admit this; it helps people trust you." If they drift, steer back to the current stage. Omit unanswered parts.

**Stage 1 — just like you**
- Before you started, you were in the same spot your customers are in today. What were you struggling with back then?
- What obstacles were in your way, the same ones your customers run into?
- What did you want so badly, the same result your customers want now?
- How did it feel being stuck in that rut?
- What change were you hoping for in your life?

**Stage 2 — glimmer of hope, then failure**
- What was the moment you first saw a glimmer of hope, the idea that made you think this could work?
- You first tried it the way everyone recommends. What was that, and what little bit of success did you get?
- Then it fell apart, like it does for most people. What went wrong?

**Stage 3 — the key / USP**
- You didn't quit. What did you change about your approach?
- What was the key you discovered that finally made it work, the thing that goes against how everyone else does it?
- What problem did you keep seeing over and over, for yourself or for people like your customers?

**Stage 4 — results**
- Once you developed that, what results started happening for you that most people in your field never get?

**Stage 5 — why I offer it differently**
- Because of what you found, you offer it differently than everyone else. What do you do differently, and why?

**Stage 6 — mission**
- Now you're on a mission to help people like your customers get those same results. How would you say that mission in your own words?

Arc: same start/feelings → hope → usual way/failure → owner's key/USP → real results → different offer → mission. Never invent the key.
