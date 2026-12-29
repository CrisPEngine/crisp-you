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
        { title: "Check before you polish", body: "Agree the facts and sources first. Rewriting is expensive once the wording is finished." },
        { title: "Name one approver", body: "One person approves one version. Record who and when, then publish." },
      ],
    },
  ],
  faq: [
    { question: "Is there a free version of CRISP?", answer: "No. This guide is free to use. CRISP itself is available by request, with the scope, cost and terms agreed before any commitment." },
    { question: "What does CRISP add to this?", answer: "It recommends ideas against what it knows about your business, prepares the research and draft, and keeps a record of approval." },
  ],
  relatedLinks: [
    { label: "See CRISP choose an idea", href: "/demo#discover" },
    { label: "Calendar or CRISP?", href: "/compare/content-calendar-vs-content-engine" },
    { label: "All insights", href: "/blog" },
  ],
};
