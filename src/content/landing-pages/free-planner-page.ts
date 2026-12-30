import type { LandingPageContent } from "@/content/landing-page";

export const freePlannerLandingPage: LandingPageContent = {
  path: "/free-ai-content-planner",
  parent: { label: "Insights", href: "/blog" },
  crumb: "Planning guide",
  seoTitle: "How to Plan Marketing Content: A Practical Guide | CRISP",
  description: "A free guide to deciding what to publish next. Four questions to ask of any idea, and a simple way to run the plan with or without CRISP.",
  headline: "Plan fewer things. Finish more of them.",
  heroCopy: "This is a guide you can use today with a spreadsheet. It’s how we think about choosing marketing work, whether or not you ever use CRISP.",
  sections: [
    {
      type: "table",
      heading: "Four questions for every idea.",
      body: "If an idea fails the first question, drop it, however popular the topic is.",
      table: {
        headers: ["Ask", "Warning sign", "Good answer"],
        rows: [
          ["Does it lead to something we sell?", "It’s popular, but we don’t offer it", "It helps people choose a service we want more of"],
          ["Do customers ask about it?", "A tool said it had volume", "We heard it on three calls this month"],
          ["Do we know something useful?", "We’d be repeating other websites", "We can explain it from experience"],
          ["Can we finish it?", "It’s waiting for a quiet week", "Someone has time to check and approve it"],
        ],
      },
    },
    {
      type: "steps",
      heading: "Run the plan.",
      steps: [
        { title: "Write down what’s true", body: "Your services, customers, voice, and the claims you’ll never make. One page is enough." },
        { title: "Choose one idea", body: "Put the reason next to it. If you can’t explain the choice in a sentence, choose again." },
        { title: "Look for a page to fix first", body: "Often the quickest win is a page you already have. Read its search title and description as a stranger would, then the first paragraph. Correct what’s out of date before you write anything new." },
        { title: "Check before you polish", body: "Agree the facts and sources first. Rewriting is expensive once the wording is finished." },
        { title: "Name one approver", body: "One person approves one version. Record who and when, then publish." },
      ],
    },
  ],
  faq: [
    { question: "What does a filled-in row look like?", answer: "For a renovation firm: “How to plan a kitchen budget. Leads to kitchen projects, which we want more of. Asked on most first calls. We know which decisions move the price. A colleague can check it by Friday.” If any part is hard to write, that’s the part to settle first. The firm is made up." },
    { question: "Is there a free version of CRISP?", answer: "This guide is free, and there’s nothing to download or sign up for. Access to CRISP’s new commercial plans is by request, with the scope, cost and terms agreed before you commit." },
    { question: "What does CRISP add to this?", answer: "It recommends ideas against what it knows about your business, prepares the research and draft, and keeps a record of approval." },
  ],
  relatedLinks: [
    { label: "See CRISP choose an idea", href: "/demo#discover" },
    { label: "Calendar or CRISP?", href: "/compare/content-calendar-vs-content-engine" },
    { label: "All insights", href: "/blog" },
  ],
};
