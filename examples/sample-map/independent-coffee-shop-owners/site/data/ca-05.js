EmpathyMap.page({
  "id": "ca-05",
  "built": "2026-12-27",
  "source": "research",
  "statement": {
    "text": "Competitors split between flat-rate back-office software (\"$350 per month, per location\" at MarginEdge), custom-quoted multi-unit platforms (Restaurant365 and RASI), and full hospitality CPA retainers (\"STARTING AT $950/MONTH\" for bookkeeping at The Fork CPAs, plus a higher controller tier), with almost every buyer asked to sit through a sales demo first.",
    "flag": ""
  },
  "quotes": [
    {
      "id": "Q01",
      "text": "MarginEdge costs $350 per month, per location. That includes Tom and our AI connector, with no usage fees, plus unlimited invoice processing.",
      "url": "https://www.marginedge.com/",
      "platform": "Competitor website (MarginEdge)",
      "author": "MarginEdge",
      "voice": "competitor",
      "date": "2026-12-27",
      "context": "Homepage transparent pricing section (pricing page also lists an annual billing option); accessed 2026-12-27",
      "fingerprint": "sha256:c773a658365216f715cb5f2496f5b1d7fbbf839b9ddb6773a7cc4a18afa1d097"
    },
    {
      "id": "Q02",
      "text": "All prices in USD. Prices exclude sales tax and onboarding fees. Toast restaurants also pay a pass-through API fee.",
      "url": "https://www.marginedge.com/pricing/",
      "platform": "Competitor pricing page (MarginEdge)",
      "author": "MarginEdge",
      "voice": "competitor",
      "date": "2026-12-27",
      "context": "Pricing footnote showing onboarding and Toast pass-through fees; accessed 2026-12-27",
      "fingerprint": "sha256:fafca8189ff7c2e4d2e8d6e7dcf879ac43d0aaa4c8dd6b4d3dee45da24f37c9a"
    },
    {
      "id": "Q03",
      "text": "We offer premium, customized restaurant accounting plans for any sized business, including yours!",
      "url": "https://rasiusa.com/plans-pricing/",
      "platform": "Competitor pricing page (RASI)",
      "author": "RASI",
      "voice": "competitor",
      "date": "2026-12-27",
      "context": "Plans & Pricing page (all tiers link to Request Demo For A Quote); accessed 2026-12-27",
      "fingerprint": "sha256:2ee4fe21c3f95cf1ea7e303af756730fd39a4ddf8b0e6fb62e424ed29920cf9e"
    },
    {
      "id": "Q04",
      "text": "STARTING AT $950/MONTH",
      "url": "https://theforkcpas.com/pricing/",
      "platform": "Competitor pricing page (The Fork CPAs)",
      "author": "The Fork CPAs",
      "voice": "competitor",
      "date": "2026-12-27",
      "context": "Entry monthly tier for weekly bookkeeping, financial statements, sales tax, and bill pay (a higher controller tier is also offered); accessed 2026-12-27",
      "fingerprint": "sha256:428819bcc490cf49516547b3cb8a77c95420fa69e011d91358a3d8d39b9a26b0"
    },
    {
      "id": "Q05",
      "text": "Download the Restaurant Chart of Accounts for QuickBooks",
      "url": "https://theforkcpas.com/restaurant-bookkeeping-chart-of-accounts-template/",
      "platform": "Competitor lead magnet page (The Fork CPAs)",
      "author": "The Fork CPAs",
      "voice": "competitor",
      "date": "2026-12-27",
      "context": "Free lead-magnet template CTA shown sitewide in top banner; accessed 2026-12-27",
      "fingerprint": "sha256:0b0192e10b78ba2c379a807a2fb04989e04638ab9cf472de246c2627bd3091eb"
    }
  ],
  "quoteRefs": [
    "ca-04 Q08"
  ],
  "answerKeys": [],
  "explore": [
    {
      "text": "None of the four competitors posts a public satisfaction guarantee or low-friction self-serve trial; all four route buyers into a live sales demo or custom quote call (ca-05 Q01, ca-05 Q03, ca-05 Q04).",
      "quoteRefs": [
        "ca-05 Q01",
        "ca-05 Q03",
        "ca-05 Q04"
      ]
    },
    {
      "text": "MarginEdge’s Toast pass-through API fee and onboarding fee footnote show how extra charges sneak in even on flat-rate software—a contrast Weekly Shop Check (fictional) can address plainly (ca-05 Q02).",
      "quoteRefs": [
        "ca-05 Q02"
      ]
    }
  ],
  "blocks": [
    {
      "type": "cards",
      "heading": "Competitor offers",
      "items": [
        {
          "title": "MarginEdge",
          "tag": "Flat-rate software + add-ons",
          "body": "Entry offer: live sales demo (Get a demo CTA). Core offer: all-inclusive back-office platform at \"$350 per month, per location\" (with an annual billing discount on the pricing page) covering unlimited invoice processing, bill pay, inventory, recipes, daily P&L, and Tom AI assistant (ca-05 Q01). Optional paid add-ons include Liquor Smart Scale and SmartPrep, alongside the free MarginEdge Card. Excludes onboarding fees and Toast API pass-through fee (ca-05 Q02). No public money-back guarantee listed.",
          "meta": "Checked 2026-12-27 · Public pricing posted",
          "flag": "",
          "quoteRefs": [
            "ca-05 Q01",
            "ca-05 Q02"
          ],
          "links": [
            {
              "label": "MarginEdge pricing (accessed 2026-12-27)",
              "url": "https://www.marginedge.com/pricing/"
            }
          ]
        },
        {
          "title": "Restaurant365",
          "tag": "Modular ERP · quote-gated",
          "body": "Entry offer: free 2027 State of the Restaurant Industry Report or a personalized demo—paired in holiday Meta ads with a \"$100 Visa gift card\" (ca-04 Q08). Core offer: modular accounting, AP automation, inventory, scheduling, and payroll platform. Public pricing page returned 403 Forbidden nginx on 2026-12-27, so exact tier prices were not published publicly.",
          "meta": "Checked 2026-12-27 · Pricing page returned 403",
          "flag": "",
          "quoteRefs": [
            "ca-04 Q08"
          ],
          "links": [
            {
              "label": "Restaurant365 request demo (accessed 2026-12-27)",
              "url": "https://www.restaurant365.com/request-demo/"
            },
            {
              "label": "2027 Industry Report (accessed 2026-12-27)",
              "url": "https://www.restaurant365.com/guides/2027-state-of-the-restaurant-industry-report/"
            }
          ]
        },
        {
          "title": "RASI (Restaurant Accounting Services, Inc.)",
          "tag": "Managed accounting tiers · quote-gated",
          "body": "Entry offer: Request Demo For A Quote across three package tiers plus Bookkeeping+ add-on (ca-05 Q03). Core offer: proprietary restaurant accounting software bundled with a dedicated hospitality accounting team, weekly financials, cash management, payroll/HRIS, and balance-sheet reviews. Public pricing figures are not published.",
          "meta": "Checked 2026-12-27 · Custom quote only",
          "flag": "",
          "quoteRefs": [
            "ca-05 Q03"
          ],
          "links": [
            {
              "label": "RASI plans & pricing (accessed 2026-12-27)",
              "url": "https://rasiusa.com/plans-pricing/"
            },
            {
              "label": "RASI bookkeeping (accessed 2026-12-27)",
              "url": "https://rasiusa.com/services/bookkeeping/"
            }
          ]
        },
        {
          "title": "The Fork CPAs",
          "tag": "Done-for-you CPA & controller retainers",
          "body": "Entry offer: free QuickBooks Restaurant Chart of Accounts template (ca-05 Q05), Financial Success Guide, and discovery call (Book a call CTA). Core offer: monthly bookkeeping listed as \"STARTING AT $950/MONTH\" (weekly books, monthly/4-week statements, sales tax filing, bill pay) plus a higher controller tier adding unlimited controller access and monthly health check-up calls, built on QBO plus MarginEdge or Restaurant365 (ca-05 Q04).",
          "meta": "Checked 2026-12-27 · Starting prices published",
          "flag": "",
          "quoteRefs": [
            "ca-05 Q04",
            "ca-05 Q05"
          ],
          "links": [
            {
              "label": "The Fork CPAs pricing (accessed 2026-12-27)",
              "url": "https://theforkcpas.com/pricing/"
            },
            {
              "label": "Chart of Accounts template (accessed 2026-12-27)",
              "url": "https://theforkcpas.com/restaurant-bookkeeping-chart-of-accounts-template/"
            }
          ]
        }
      ]
    }
  ],
  "notes": [
    "Restaurant365 pricing page (https://www.restaurant365.com/pricing/) returned HTTP 403 Forbidden nginx on both plain fetch and hidden browser tab on 2026-12-27.",
    "No competitor published a money-back guarantee on its public pricing pages on 2026-12-27."
  ]
});
