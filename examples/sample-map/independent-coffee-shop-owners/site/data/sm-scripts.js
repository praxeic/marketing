EmpathyMap.page({
  "id": "sm-scripts",
  "built": "2026-12-29",
  "source": "derived",
  "statement": {
    "text": "Four short scripts take a coffee shop owner from a comment on your post to a friend request, a conversation, SPIN questions (Situation, Pain, Implication, Need) that end in a call time you suggest and book yourself, and a pre-call video so the call is about their shop.",
    "flag": ""
  },
  "quotes": [],
  "quoteRefs": [
    "bj-05 Q08"
  ],
  "answerKeys": [],
  "explore": [
    {
      "text": "A watched-vs-not-watched note before each call would show whether the pre-call video changes how calls go.",
      "quoteRefs": []
    }
  ],
  "blocks": [],
  "notes": [
    "Fill {first name} and {what they said} for each person. D03 asks the SPIN questions one message at a time, waiting for each reply, then suggests a time; when they say yes, put the call in your calendar yourself. No booking page or scheduling link. No sales page link was given, so D04 says you'll send it; add landingUrl on the Business page once your sales page is published."
  ],
  "posts": [
    {
      "id": "D01",
      "kind": "friend-request",
      "title": "After a comment on your group post",
      "where": "Facebook friend request, then Messenger",
      "text": "Hey {first name}, thanks for jumping in on my post about Monday numbers. Sent you a friend request so I can keep sharing this stuff.",
      "quoteRefs": [],
      "flag": ""
    },
    {
      "id": "D02",
      "kind": "dm-opener",
      "title": "Start the conversation",
      "where": "Messenger",
      "text": "Hey {first name}, saw your comment about {what they said}.\n\nCurious, what's the hardest part of knowing whether the week paid you?",
      "quoteRefs": [
        "bj-05 Q08"
      ],
      "flag": "inference"
    },
    {
      "id": "D03",
      "kind": "booking",
      "title": "Ask SPIN questions, then suggest a time",
      "where": "Messenger",
      "text": "Situation: Quick question, {first name}. How do you find out how the week went right now?\nOr: Who does the books at your shop, you or someone else?\nOr: When do you usually sit down with the numbers?\n(wait for their reply)\n\nPain: What's the hardest part about that right now?\nOr: What usually catches you off guard when the numbers come in?\n(wait for their reply)\n\nImplication: If it keeps going like this through the slow months, what does that mean for your own pay?\nOr: What has it cost you so far, in hours or in savings?\nOr: How long can the shop keep covering the gap like that?\n(wait for their reply)\n\nNeed: If you knew every Monday that the shop was healthy and could pay you, what would that change for you?\nOr: What would you do with your evenings if the books weren't on you?\n(wait for their reply)\n\nClose: That's exactly what I help shop owners sort out.\nCould we hop on a quick call Thursday at 2? 15 minutes, and we'll look at your last few weeks together.",
      "quoteRefs": [
        "bj-01 Q01",
        "bj-05 Q04",
        "bj-08 Q01"
      ],
      "flag": "inference"
    },
    {
      "id": "D04",
      "kind": "pre-call",
      "title": "After they book",
      "where": "Messenger or email",
      "text": "You're booked, {first name}. Looking forward to it.\n\nBefore we talk, I'll send you a short page with a video on how the Monday note works. Give it a few minutes.\n\nThat way our call is all about your shop.",
      "quoteRefs": [],
      "flag": ""
    }
  ]
});
