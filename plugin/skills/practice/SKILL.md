---
name: practice
description: "Choose the right customer practice and start it: an open customer conversation, a cold call, or a sales call. Use to role-play a customer, rehearse a cold or sales call, or practice objections."
---

# Practice router (`/practice`)

Route the request to one practice mode; do not run a session from this router.

- If the user names or clearly implies an open conversation with a customer, learning from an interview, or trying marketing statements, say in one line which command fits and why, then read and follow `../practice-customer/SKILL.md`.
- If the user names or clearly implies an unsolicited call to book a meeting, say in one line which command fits and why, then read and follow `../practice-cold-call/SKILL.md`.
- If the user names or clearly implies a booked sales conversation, offer, objections, or payment, say in one line which command fits and why, then read and follow `../practice-sales-call/SKILL.md`.
- If the mode is unclear, ask once: `Which practice? /practice-customer — an open conversation with a customer; /practice-cold-call — a call to book an appointment; or /practice-sales-call — a booked sales conversation.` After the user chooses, read and follow that mode's `SKILL.md`.

Example handoffs:
- `Use /practice-customer because you want to explore what the customer thinks, not rehearse a scored call.`
- `Use /practice-cold-call because you want to earn a booked appointment from an owner who didn't expect your call.`
- `Use /practice-sales-call because you want to rehearse a booked conversation through objections and payment.`
