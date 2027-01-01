EmpathyMap.page({
  "id": "sm-audit",
  "built": "2026-12-28",
  "source": "audit",
  "business": "Weekly Shop Check",
  "basis": {
    "screenshots": 6,
    "answers": true,
    "on": "2026-12-28",
    "next": "2027-01-11"
  },
  "gap": "you post from a business page",
  "blind": "your private messages, posts older than the ones you sent, and how fast you really reply. Your counts are your own estimates, and we took them as given.",
  "steps": [
    {
      "id": "S1",
      "state": "doing",
      "you": "4",
      "unit": "groups",
      "aim": "3–5",
      "saw": "You’re in four groups where coffee shop owners talk.",
      "src": "Your answer"
    },
    {
      "id": "S2",
      "state": "partly",
      "you": "2",
      "unit": "a week",
      "aim": "1 a day per group",
      "saw": "You post in groups, but the last one was a pitch with a link.",
      "src": "Screenshot 4",
      "fix": 2
    },
    {
      "id": "S3",
      "state": "not-yet",
      "you": "0",
      "unit": "a day",
      "aim": "up to 100",
      "saw": "You haven’t sent any. A business page can’t send friend requests.",
      "src": "Your answer",
      "fix": 1
    },
    {
      "id": "S4",
      "state": "not-yet",
      "you": "0",
      "unit": "a day",
      "aim": "1–2",
      "saw": "Your own profile has been quiet since Nov 30. Everything goes out from the page.",
      "src": "Screenshot 1",
      "fix": 1
    },
    {
      "id": "S5",
      "state": "partly",
      "you": "1",
      "unit": "a day",
      "aim": "10–20",
      "saw": "You start about one a day, always with someone you know.",
      "src": "Your answer",
      "fix": 3
    },
    {
      "id": "S6",
      "state": "not-yet",
      "you": "Link",
      "unit": "to pick a slot",
      "aim": "suggest a time",
      "saw": "You send a booking link and wait for them to pick a slot.",
      "src": "Screenshot 3",
      "fix": 3
    },
    {
      "id": "S7",
      "state": "doing",
      "you": "Sent",
      "unit": "before every call",
      "saw": "You send your 90-second video as soon as a call is booked.",
      "src": "Your answer"
    }
  ],
  "reply": {
    "you": "the same evening",
    "ok": false
  },
  "fixes": [
    {
      "title": "You post from a business page",
      "steps": [
        "S3",
        "S4"
      ],
      "seen": "Your last three Facebook posts all came from the Weekly Shop Check page. Together: 4 likes, no comments.",
      "shot": {
        "n": 2,
        "label": "Your Facebook page",
        "box": [
          4,
          14
        ]
      },
      "why": "Pages get almost no reach. A page can’t send friend requests either, so you have nobody new to talk to.",
      "do": "Post today’s update from your own profile, as Sam. Keep the page as somewhere people can look you up, and stop posting there.",
      "pages": [
        "sm-profile-posts",
        "sm-scripts"
      ]
    },
    {
      "title": "You pitched inside a group, with a link",
      "steps": [
        "S2"
      ],
      "quote": "First month is $49, sign up here: example.com/weekly-shop-check",
      "shot": {
        "n": 4,
        "label": "Your group post, Dec 18",
        "box": [
          18,
          18
        ]
      },
      "why": "Most groups ban offers and links. The post comes down, and you can lose your welcome with the owners you want to meet.",
      "do": "Delete the Dec 18 post. Tomorrow, post the booster G01 in the same group. The day after, post its value post, G02.",
      "pages": [
        "sm-group-posts",
        "sm-places"
      ]
    },
    {
      "title": "You send a booking link instead of asking for a time",
      "steps": [
        "S5",
        "S6"
      ],
      "quote": "Book your free call: example.com/weekly-shop-check/book",
      "shot": {
        "n": 3,
        "label": "Your page post, Dec 22",
        "box": [
          27,
          12
        ]
      },
      "why": "A link ends the conversation before you’ve learned the one job that still waits on them. That job is the reason they’d take the call.",
      "do": "End posts with “Comment MONDAY”. When someone does, ask a question or two, then suggest a time: “Could we talk Thursday at 2pm, once the rush is over?”",
      "pages": [
        "sm-scripts"
      ]
    }
  ],
  "posts": [
    {
      "verdict": "The first line opens with the pain, and it ends on a booking link",
      "platform": "Facebook page",
      "on": "2026-12-22",
      "shot": 3,
      "before": "Tired of doing the books at midnight and still not knowing where the money went? 😩\n\nWeekly Shop Check gives coffee shop owners clarity and peace of mind.\n\nBook your free call: example.com/weekly-shop-check/book",
      "bad": [
        "Tired of doing the books at midnight and still not knowing where the money went?",
        "Book your free call: example.com/weekly-shop-check/book"
      ],
      "after": "This week I’m writing Monday notes for independent coffee shops.\n\nOne page, plain words. It answers one question: did last week pay you?\n\nBecause some months you’re swarmed, and others you’re struggling to pay yourself. A note every Monday shows you which one you’re in.\n\nComment MONDAY and I’ll send you a sample.",
      "words": [
        "swarmed",
        "struggling to pay yourself"
      ],
      "ref": "bj-05 Q08",
      "where": "Post it on your own profile"
    },
    {
      "verdict": "It’s a pitch with a link, in a group",
      "platform": "Facebook group",
      "on": "2026-12-18",
      "shot": 4,
      "before": "Hey everyone! Just launched Weekly Shop Check, a weekly money report for coffee shops. First month is $49, sign up here: example.com/weekly-shop-check",
      "bad": [
        "First month is $49, sign up here: example.com/weekly-shop-check"
      ],
      "after": "If your coffee is good and your location is right, the money takes care of itself.\n\nTrue or false?",
      "words": [],
      "ref": "",
      "where": "Booster G01. Post its value post, G02, the next day"
    },
    {
      "verdict": "There’s nothing for the reader to do next",
      "platform": "Instagram",
      "on": "2026-12-20",
      "shot": 6,
      "before": "Working from a neighborhood café today ☕ Love seeing small shops do their thing!\n\n#coffeelovers #shoplocal #smallbusiness",
      "bad": [
        "#coffeelovers #shoplocal #smallbusiness"
      ],
      "after": "Working on the winter page of the Monday note today.\n\nOne owner said, “I knew the winter months would be slow, but I didn’t realize how slow.”\n\nSo this page shows how many slow weeks your cash covers, while you can still do something about it.\n\nMessage me WINTER and I’ll send you the page.",
      "words": [
        "I knew the winter months would be slow, but I didn’t realize how slow."
      ],
      "ref": "bj-05 Q06",
      "where": "Post it on Instagram and on your own profile"
    }
  ],
  "platforms": [
    {
      "name": "Facebook",
      "saw": "A busy page, a quiet profile, and four good groups you mostly read.",
      "change": "Move posting to your own profile. In the groups, ask questions and leave offers out.",
      "shots": [
        1,
        2,
        3,
        4
      ]
    },
    {
      "name": "Instagram",
      "saw": "11 posts, mostly café photos. Your bio says “Clarity for coffee shops”.",
      "change": "Put your elevator pitch in the bio. End each caption with “message me” or a word to comment.",
      "shots": [
        5,
        6
      ]
    },
    {
      "name": "LinkedIn"
    },
    {
      "name": "X"
    },
    {
      "name": "Reddit"
    }
  ],
  "order": [
    "S1",
    "S7",
    "S4",
    "S2",
    "S6",
    "S3",
    "S5"
  ],
  "answers": [
    [
      "How many groups are you in?",
      "4"
    ],
    [
      "How often do you post in groups?",
      "2 a week"
    ],
    [
      "How many posts a day on your own profile?",
      "0"
    ],
    [
      "How many friend requests a day?",
      "0"
    ],
    [
      "How many new conversations a day?",
      "About 1"
    ],
    [
      "How fast do you reply to comments?",
      "Same evening"
    ],
    [
      "How do you book a call, and what do you send before it?",
      "Link, then video"
    ]
  ],
  "history": [
    {
      "on": "2026-12-14",
      "steps": {
        "S1": "doing",
        "S2": "not-yet",
        "S3": "not-yet",
        "S4": "partly",
        "S5": "not-yet",
        "S6": "not-yet",
        "S7": "not-yet"
      }
    }
  ]
});
