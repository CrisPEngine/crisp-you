import type { LandingPageContent } from "@/content/landing-page";

export const freePlannerLandingPage: LandingPageContent = {
  path: "/free-ai-content-planner",
  seoTitle: "Editorial Workflow & AI Content Planning Guide | CRISP",
  description:
    "Structure your brand context, editorial briefs and human review workflow with CRISP before moving drafts into your CMS.",
  eyebrow: "Editorial Planning",
  headline: "Plan brand-led AI content without starting from a blank prompt",
  heroCopy:
    "Most AI content planners stop at a list of dates. CRISP connects your brand profile, structured briefs, human review and controlled CMS draft handoff so planning turns into publish-ready work your team actually trusts.",
  primaryCta: "Request access",
  primaryCtaHref: "contact",
  primaryCtaEvent: "cce_contact_sales_click",
  sections: [
    {
      type: "cards",
      heading: "What a working editorial plan needs",
      cards: [
        {
          title: "Structured brand context (C01 Pilot)",
          body: "Store audience, tone rules, offers and exclusions once so every brief starts from accurate brand knowledge.",
        },
        {
          title: "Repeatable topic pillars",
          body: "Connect recurring business expertise and buyer questions to planned drafts rather than chasing ad-hoc prompts.",
        },
        {
          title: "Researched first drafts (C02 Pilot)",
          body: "Move from brief to brand-contextual draft without copy-pasting long context prompts into generic chat windows.",
        },
        {
          title: "Exact-revision human review (C03 Pilot)",
          body: "Keep editors in control with explicit revision approval before any draft moves forward.",
        },
        {
          title: "Draft-only CMS handoff (C05 Pilot)",
          body: "Transfer approved revisions to Payload CMS as drafts only; Webflow (C06) and WordPress (C07) connectors are Planned.",
        },
        {
          title: "Transparent pilot onboarding (C12)",
          body: "Request pilot access to discuss your editorial workflow and current terms.",
        },
      ],
    },
    {
      type: "steps",
      heading: "Four steps to replace spreadsheet planning",
      steps: [
        {
          title: "Document your brand rules",
          body: "Capture voice, target readers, verified facts and explicit claims you will never make.",
        },
        {
          title: "Map weekly or monthly themes",
          body: "Group topics around real customer questions and commercial priorities.",
        },
        {
          title: "Review exact revisions",
          body: "Assign a human owner to verify accuracy, tone and evidence before signoff.",
        },
        {
          title: "Hand off as a CMS draft",
          body: "Deliver approved copy into your CMS draft queue and publish on your own schedule.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is there a self-serve free tier available right now?",
      answer:
        "Request access to discuss current pilot availability and terms.",
    },
    {
      question: "How is this different from a standard content calendar?",
      answer:
        "A calendar only tracks dates. CRISP connects brand context, drafting, exact-revision human approval and controlled CMS draft handoff in one workflow.",
    },
  ],
  finalCtaHeading: "Move from spreadsheets to a brand-led editorial workflow.",
  finalCtaCopy:
    "Request pilot access to evaluate brand context, human review and draft-only CMS handoff with your team.",
  finalCta: "Request access",
  finalCtaHref: "contact",
  finalCtaEvent: "cce_contact_sales_click",
  relatedLinks: [
    { label: "Product overview", href: "/product" },
    { label: "Brand profile", href: "/features/brand-profile" },
    { label: "Content calendar vs CRISP", href: "/compare/content-calendar-vs-content-engine" },
    { label: "Pricing & pilot access", href: "/pricing" },
  ],
};
