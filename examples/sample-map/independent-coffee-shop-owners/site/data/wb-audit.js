EmpathyMap.page({
  "id": "wb-audit",
  "built": "2027-01-01",
  "source": "audit",
  "basis": {
    "on": "2027-01-01",
    "sources": "3 screenshots of your draft one-page site and your answers",
    "next": "2027-01-15"
  },
  "gap": "it’s one long page with no photos of you",
  "blind": "how the draft looks on a phone, whether the booking button works, and anything below your third screenshot. This is an example audit of a draft, not a live site.",
  "checks": [
    {
      "id": "hero",
      "t": "Your hero says plainly what you do",
      "a": "wb-home",
      "state": "partly",
      "saw": "The headline says “Know your numbers.” It doesn’t say it’s a weekly note for coffee shop owners.",
      "src": "Screenshot 1",
      "fix": 2
    },
    {
      "id": "start",
      "t": "A get-started button in the hero",
      "a": "wb-home",
      "state": "doing",
      "saw": "“Book a 15-minute setup call” sits right under the headline.",
      "src": "Screenshot 1"
    },
    {
      "id": "phone",
      "t": "Phone in the top menu, tap to call",
      "a": "wb-home",
      "state": "not-yet",
      "saw": "No phone in the top menu. (555) 010-0142 is only in the footer, as plain text.",
      "src": "Screenshot 3",
      "fix": 3
    },
    {
      "id": "how",
      "t": "How it works: a case study or your method",
      "a": "wb-home",
      "state": "partly",
      "saw": "You list three features, but no shop’s story and nothing on why it’s different from bookkeeping software.",
      "src": "Screenshot 2"
    },
    {
      "id": "testimonials",
      "t": "Testimonials from people like your buyer",
      "a": "wb-home",
      "state": "not-yet",
      "saw": "No testimonials yet. You said no shop has used the Monday note long enough to give one.",
      "src": "Your answer"
    },
    {
      "id": "steps",
      "t": "Getting started in three steps",
      "a": "wb-home",
      "state": "not-yet",
      "saw": "No get-started steps. The booking button is the only next step.",
      "src": "Screenshot 2"
    },
    {
      "id": "guarantee",
      "t": "A guarantee that takes the risk away",
      "a": "wb-home",
      "state": "partly",
      "saw": "Your refund line is in small print in the footer, and it only returns the first month.",
      "src": "Screenshot 3",
      "fix": 2
    },
    {
      "id": "plain",
      "t": "Plain, honest copy, nothing hedged",
      "a": "website-overview",
      "state": "partly",
      "saw": "Two hedged lines: “may help some owners get a clearer picture” and “results can vary.”",
      "src": "Screenshot 2",
      "fix": 2
    },
    {
      "id": "feedback",
      "t": "A feedback form for visitors",
      "a": "wb-home",
      "state": "not-yet",
      "saw": "No feedback form. The only form is the booking page.",
      "src": "Your answer"
    },
    {
      "id": "faq",
      "t": "An FAQ that answers real objections",
      "a": "wb-home",
      "state": "not-yet",
      "saw": "No FAQ on the page.",
      "src": "Screenshot 3"
    },
    {
      "id": "results",
      "t": "A results page with real, specific proof",
      "a": "wb-results",
      "state": "not-yet",
      "saw": "No results page, and no case studies to show yet.",
      "src": "Your answer"
    },
    {
      "id": "sales",
      "t": "One page for your main offer",
      "a": "wb-sales",
      "state": "not-yet",
      "saw": "The Monday note has no page of its own. It’s one section of the homepage.",
      "src": "Screenshot 2",
      "fix": 1
    },
    {
      "id": "policies",
      "t": "Policy pages for where you’re based",
      "a": "wb-policies",
      "state": "not-yet",
      "saw": "No privacy policy or terms, though you read each shop’s POS and payroll data.",
      "src": "Your answer"
    },
    {
      "id": "contact",
      "t": "Contact details that are visible and work",
      "a": "wb-contact",
      "state": "partly",
      "saw": "Email and hours are there. The phone isn’t a link and there’s no service area line.",
      "src": "Screenshot 3",
      "fix": 3
    },
    {
      "id": "services",
      "t": "A page for what you sell",
      "a": "wb-services",
      "state": "not-yet",
      "saw": "What you sell is only a homepage section.",
      "src": "Screenshot 2"
    },
    {
      "id": "about",
      "t": "An About page with your origin story",
      "a": "wb-about",
      "state": "not-yet",
      "saw": "No About page. Your story isn’t on the site.",
      "src": "Your answer"
    },
    {
      "id": "team",
      "t": "A Team page with real names, faces and roles",
      "a": "wb-team",
      "state": "not-checked"
    },
    {
      "id": "human",
      "t": "Real photos of people and the work",
      "a": "website-overview",
      "state": "not-yet",
      "saw": "No photos of you or of a shop. The page uses icons only.",
      "src": "Screenshot 1",
      "fix": 1
    },
    {
      "id": "pages",
      "t": "Separate pages, not one long page",
      "a": "website-overview",
      "state": "not-yet",
      "saw": "Everything sits on one long page.",
      "src": "Screenshots 1–3",
      "fix": 1
    },
    {
      "id": "brand",
      "t": "Looks and sounds like your brand",
      "a": "website-overview",
      "state": "doing",
      "saw": "The colors and the Monday note name match your booking page.",
      "src": "Screenshot 1"
    },
    {
      "id": "badges",
      "t": "Real, specific authority badges",
      "a": "wb-team",
      "state": "not-yet",
      "saw": "No badges. You haven’t named any certifications or associations yet.",
      "src": "Your answer"
    }
  ],
  "fixes": [
    {
      "title": "It’s one long page with no people on it",
      "checks": [
        "pages",
        "human",
        "sales"
      ],
      "why": "Visitors can’t tell a real person is behind it, and search engines see one page instead of several.",
      "do": "Split it into Home, The Monday note, About and Contact. Add one real photo of you and one of a shop you work with."
    },
    {
      "title": "The copy hedges and the guarantee hides",
      "checks": [
        "plain",
        "guarantee",
        "hero"
      ],
      "why": "“May help some owners” tells a worried owner you aren’t sure either. A small-print refund doesn’t take the risk away.",
      "do": "Rewrite the two hedged lines plainly, move the refund next to the booking button, and say “a weekly note for coffee shop owners” in the headline."
    },
    {
      "title": "Your phone is hard to find and can’t be tapped",
      "checks": [
        "phone",
        "contact"
      ],
      "why": "Owners on their feet between rushes want to call, not hunt for a number.",
      "do": "Put (555) 010-0142 in the top menu as a tap-to-call link, and add “Anywhere in the US, set up remotely” under it."
    }
  ],
  "history": [
    {
      "on": "2026-12-30",
      "checks": {
        "hero": "not-yet",
        "start": "not-yet",
        "phone": "not-yet",
        "how": "not-yet",
        "steps": "not-yet",
        "guarantee": "partly",
        "plain": "partly",
        "contact": "partly",
        "pages": "not-yet",
        "brand": "doing"
      }
    }
  ]
});
