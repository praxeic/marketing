EmpathyMap.page({
  "id": "sm-scripts",
  "built": "2026-12-29",
  "source": "derived",
  "statement": {
    "text": "Four short messages take a coffee shop owner from a comment on your post to a friend request, a conversation about whether last week paid them, a booked call, and a pre-call video so the call is about their shop.",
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
    "Fill {first name} and {what they said} for each person. The booking link is from data/business.js. No sales page link was given, so D04 says you'll send it; add landingUrl on the Business page once landing.html is published."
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
      "text": "Hey {first name}, saw your comment about {what they said}.\n\nCurious, is knowing whether the week paid you something you're working on right now, or more of a someday thing?",
      "quoteRefs": [
        "bj-05 Q08"
      ],
      "flag": "inference"
    },
    {
      "id": "D03",
      "kind": "booking",
      "title": "When they say right now",
      "where": "Messenger",
      "text": "Makes sense, a lot of owners say the same.\n\nWant to grab a short call? We'll look at your last few weeks together.\n\nPick a time here: https://example.com/weekly-shop-check/book",
      "quoteRefs": [],
      "flag": ""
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
