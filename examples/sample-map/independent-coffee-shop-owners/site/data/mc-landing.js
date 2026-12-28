EmpathyMap.page({
  "id": "mc-landing",
  "built": "2026-12-27",
  "source": "derived",
  "statement": {
    "text": "The landing page promises independent coffee shop owners they will know every Monday that the shop is OK and can pay them, then walks from their story to their own words, honest answers to doubts, the Monday note offer and three easy steps to a short form.",
    "flag": "inference"
  },
  "quotes": [],
  "quoteRefs": [
    "bj-05 Q08",
    "bj-05 Q07",
    "bj-06 Q01",
    "bj-04 Q03",
    "bj-03 Q06",
    "bj-11 Q03",
    "bj-11 Q05",
    "bj-11 Q14"
  ],
  "answerKeys": [],
  "explore": [
    {
      "text": "A short screen recording of a sample Monday note could sit above the form; operator videos stop the scroll in this category (ca-07 Q04).",
      "quoteRefs": [
        "ca-07 Q04"
      ]
    }
  ],
  "blocks": [
    {
      "type": "text",
      "heading": "Hero promise",
      "text": "Know every Monday that your coffee shop is OK and can pay you.\n\nOne plain-words note from the POS and payroll you already use, so you stop finding out months too late.",
      "flag": "inference"
    },
    {
      "type": "list",
      "heading": "Page flow",
      "items": [
        {
          "text": "Story: the owner who opened for the coffee and ended up as the unpaid bookkeeper.",
          "tag": "Story",
          "flag": "inference",
          "quoteRefs": [
            "bj-06 Q03",
            "bj-01 Q01"
          ]
        },
        {
          "text": "In their own words: five owner quotes, shown with platform only.",
          "tag": "Proof",
          "flag": "",
          "quoteRefs": [
            "bj-05 Q08",
            "bj-05 Q07",
            "bj-06 Q01",
            "bj-04 Q03",
            "bj-03 Q06"
          ]
        },
        {
          "text": "Common questions: accountant, POS reports, built for groups, another app or contract.",
          "tag": "Objections",
          "flag": "inference",
          "quoteRefs": [
            "bj-11 Q03",
            "bj-11 Q05",
            "ca-01 Q03",
            "bj-11 Q14"
          ]
        },
        {
          "text": "Offer: the Monday note. [Confirm before publishing: free setup, four-week trial, honest feedback, no lock-in.]",
          "tag": "Offer",
          "flag": "inference",
          "quoteRefs": [
            "ca-04 Q08"
          ]
        },
        {
          "text": "Three steps and a short form with a Before you publish note.",
          "tag": "CTA",
          "flag": "inference",
          "quoteRefs": []
        }
      ]
    },
    {
      "type": "text",
      "heading": "Before you publish",
      "text": "Open landing.html to see the standalone page. Connect the form to your own form handler or email tool and replace the fictional business name before going live.",
      "flag": ""
    }
  ],
  "landing": {
    "headline": "Know every Monday that your coffee shop is OK and can pay you",
    "subhead": "One plain-words note from the POS and payroll you already use. No new app at the counter and no demo call, so you stop finding out months too late. [Confirm before publishing: no contract.]",
    "story": [
      "You opened the shop for the coffee, the regulars and the little drinks you love making. Somewhere along the way you also became the janitor, the scheduler and the bookkeeper, and the books only get done after close.",
      "Then the slow months come. You are watching the money closely now, but the reports tell you what already happened. By the time it is clear, you have stopped paying yourself, the savings are thinner, and the evenings that were supposed to be family time are spent on spreadsheets.",
      "The problem is not that you are bad at numbers. It is that the numbers arrive late and the tools built to fix that are made for restaurant groups. You need one plain answer every week: is the shop OK, and can it pay you?"
    ],
    "proof": [
      "bj-05 Q08",
      "bj-05 Q07",
      "bj-06 Q01",
      "bj-04 Q03",
      "bj-03 Q06"
    ],
    "objections": [
      {
        "stage": "Problem Aware",
        "objection": "My accountant already does my books.",
        "answer": "Keep your accountant. The Monday note is not bookkeeping or tax work; it is a weekly early read so the slow season and the year-end file hold no surprises.",
        "quoteRefs": [
          "bj-11 Q03",
          "bj-11 Q13"
        ],
        "flag": "inference"
      },
      {
        "stage": "Solution Aware",
        "objection": "My POS already has reports.",
        "answer": "Your POS is great at recording sales. The note answers the question it does not: after payroll and this week's bills, was there money left for you? In one plain sentence, not a chart you have to decode.",
        "quoteRefs": [
          "bj-11 Q05",
          "bj-10 Q01"
        ],
        "flag": "inference"
      },
      {
        "stage": "Niche Aware",
        "objection": "Isn't this the kind of software built for restaurant groups?",
        "answer": "No. It is built for one coffee shop and the tools it already uses. There is no multi-location dashboard and no sales demo to sit through.",
        "quoteRefs": [],
        "flag": "inference"
      },
      {
        "stage": "Offer Aware",
        "objection": "I don't want another app to learn or another contract.",
        "answer": "There is no app at the counter. It connects read-only, so nothing changes during a rush. [Confirm before publishing: no contract, and you can disconnect anytime.]",
        "quoteRefs": [
          "bj-11 Q06",
          "bj-11 Q14"
        ],
        "flag": "inference"
      }
    ],
    "offer": {
      "heading": "The Monday note, for your one shop",
      "text": "Every Monday morning you get three plain answers: is the shop OK, did last week cover your own pay, and the one thing to watch this week.\n\nIt reads your POS and payroll read-only, so there is nothing to enter and nothing new at the counter. [Confirm before publishing: setup is free and the first four weeks are a trial for a small first group of shops; in return we ask for real use and honest feedback, and a few words we may share only if it genuinely works for you; no contract, no lock-in, disconnect anytime.]"
    },
    "cta": {
      "heading": "Three simple steps to know where you stand",
      "steps": [
        "Tell us about your shop in the short form below.",
        "Connect your POS and payroll read-only in one short setup call.",
        "Read your first Monday note with your morning coffee."
      ],
      "button": "Save my spot"
    },
    "form": {
      "fields": [
        {
          "name": "name",
          "label": "Your name",
          "type": "text"
        },
        {
          "name": "shop",
          "label": "Your shop",
          "type": "text"
        },
        {
          "name": "email",
          "label": "Email address",
          "type": "email"
        },
        {
          "name": "tools",
          "label": "Which POS and payroll do you use?",
          "type": "text"
        },
        {
          "name": "message",
          "label": "Anything we should know?",
          "type": "textarea"
        }
      ],
      "button": "Save my spot"
    },
    "connectNote": "Connect this form before publishing: point the form action attribute to your form handler or email tool, send one test submission, replace the fictional business name, then delete this Before you publish note."
  },
  "notes": [
    "Weekly Shop Check is a fictional sample business. Everything it does, offers or promises is a proposal built from the map and is flagged inference; nothing here is a real result. Trial, setup, contract and feedback terms the sample owner never stated are written as Confirm before publishing suggestions.",
    "Proof quotes are public statements from coffee shop owners, not customers of this business, and are shown as their own words with platform only."
  ]
});
