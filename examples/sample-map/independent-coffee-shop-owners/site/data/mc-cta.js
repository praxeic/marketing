EmpathyMap.page({
  "id": "mc-cta",
  "built": "2026-12-27",
  "source": "derived",
  "statement": {
    "text": "Here's how to know every week that your shop can pay you: 1. Tell us about your shop in the short form 2. Connect your POS and payroll read-only in one short setup call 3. Read your first Monday note with your morning coffee. So, tell us about your shop, and get a plain answer every Monday, so that you can run the shop you are proud of without the late-night bookkeeping shift.",
    "flag": "inference"
  },
  "quotes": [],
  "quoteRefs": [
    "bj-05 Q08",
    "bj-10 Q01",
    "bj-03 Q01",
    "bj-06 Q03"
  ],
  "answerKeys": [],
  "explore": [
    {
      "text": "Owners already check numbers from wherever they are (bj-10 Q01); test a reply-by-text first step instead of a form.",
      "quoteRefs": [
        "bj-10 Q01"
      ]
    }
  ],
  "blocks": [
    {
      "type": "steps",
      "items": [
        {
          "label": "Tell us about your shop",
          "text": "Fill in the short form: your name, your shop, and which POS and payroll you use.",
          "flag": "inference",
          "quoteRefs": []
        },
        {
          "label": "Connect read-only",
          "text": "One short setup call connects your POS and payroll read-only. Nothing changes at the counter.",
          "flag": "inference",
          "quoteRefs": [
            "bj-11 Q07",
            "bj-11 Q14"
          ]
        },
        {
          "label": "Read your Monday note",
          "text": "Every Monday: is the shop OK, did last week pay you, and the one thing to watch.",
          "flag": "inference",
          "quoteRefs": [
            "bj-05 Q08"
          ]
        }
      ]
    },
    {
      "type": "fields",
      "heading": "Slots",
      "items": [
        {
          "label": "RESULT",
          "text": "know every week that your shop can pay you",
          "flag": "",
          "quoteRefs": [
            "bj-05 Q08"
          ]
        },
        {
          "label": "CONTACT",
          "text": "Tell us about your shop in the short form (this fictional sample has no real contact details yet)",
          "flag": "unproven",
          "quoteRefs": []
        },
        {
          "label": "ACTION",
          "text": "Connect your POS and payroll read-only in one short setup call",
          "flag": "inference",
          "quoteRefs": [
            "bj-10 Q01"
          ]
        },
        {
          "label": "DESIRE",
          "text": "run the shop you are proud of",
          "flag": "",
          "quoteRefs": [
            "bj-03 Q01"
          ]
        },
        {
          "label": "PAIN",
          "text": "the late-night bookkeeping shift",
          "flag": "",
          "quoteRefs": [
            "bj-06 Q03",
            "bj-04 Q04"
          ]
        }
      ]
    }
  ],
  "notes": [
    "Weekly Shop Check is a fictional sample business. Everything it does, offers or promises is a proposal built from the map and is flagged inference; nothing here is a real result. Trial, setup, contract and feedback terms the sample owner never stated are written as Confirm before publishing suggestions.",
    "Contact path not set: a real business adds its own before publishing."
  ]
});
