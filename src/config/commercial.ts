/**
 * Whether the website is selling yet. One switch, read when the site is built.
 *
 *   enquiry  New customers talk to us. No prices and no route to a checkout. The default.
 *   selling  New customers choose a plan from the approved catalogue and continue in the application.
 *
 * Only an owner sets WEBSITE_COMMERCIAL_LAUNCH=true, after the gate in LAUNCH_CHECKLIST.md is met.
 * A build in the selling state stops if the application has no approved catalogue to show, so the
 * previous site stays live.
 */
export type SalesState = "enquiry" | "selling";

/** next.config.ts puts the result into the build, so pages and browser code always agree. */
export const resolveSalesState = (value = process.env.WEBSITE_COMMERCIAL_LAUNCH): SalesState => value === "true" ? "selling" : "enquiry";

export const salesState: SalesState = process.env.CRISP_SALES_STATE === "selling" ? "selling" : "enquiry";
export const selling = salesState === "selling";

export const talkHref = "/contact#request-access";
export const plansHref = "/pricing#plans";

const words = {
  enquiry: {
    primary: "Talk to us", primaryHref: talkHref,
    pricingLabel: "Plans", pricingLink: "See how plans work",
    pricingTitle: "Plans: What CRISP Includes and How to Start | CRISP",
    pricingDescription: "What’s in CRISP Core, which optional modules are planned, how AI is paid for and how to start with one marketing goal.",
    pricingSummary: "What’s in the core platform, which modules are planned and how to start.",
    /** How CRISP-managed AI is covered. */
    managedAi: "We agree what’s included for that with you before you start.",
    managedAiLabel: "Agreed before you start",
    buying: "New customers start by talking to us, and we agree the scope, cost and terms in writing. Buying a plan online isn’t open yet. There are no published prices.",
    newHere: "Tell us about your business and what you want more of. We’ll reply about where CRISP would start.",
    begin: { question: "How do we start?", answer: "Talk to us. We’ll ask about your business, the tools you use and one marketing goal. If CRISP is a good fit, we agree what’s included, the cost and the terms before you commit to anything." },
    bandHeading: "Add the layer your marketing is missing.",
    bandBody: "Tell us which tools you use and one thing you want more of. We’ll reply by email about where CRISP would start.",
  },
  selling: {
    primary: "Get started", primaryHref: plansHref,
    pricingLabel: "Pricing", pricingLink: "Choose your plan",
    pricingTitle: "Pricing & Plans | CRISP",
    pricingDescription: "Choose a CRISP plan. See the price, the workspaces and work included, how AI is paid for, and how renewal and cancellation work.",
    pricingSummary: "Current plans, what each one includes, how AI is paid for and how to cancel.",
    managedAi: "Each plan shows what’s included for that.",
    managedAiLabel: "Included as your plan shows",
    buying: "New customers choose a plan on the pricing page and set up their workspace in the application.",
    newHere: "Choose a plan, set up your workspace and start with one marketing goal.",
    begin: { question: "How do we start?", answer: "Choose a plan and create your account. You confirm your email address, pay on a secure checkout and set up your workspace. Then record what’s true about your business in Brand Brain and take one opportunity through. If you’d like to talk first, contact us." },
    bandHeading: "Add the layer your marketing is missing.",
    bandBody: "Choose a plan, connect the tools you already use and start with one marketing goal. You can talk to us first if you’d rather.",
  },
} as const;

export type SalesCopy = { [K in keyof (typeof words)["enquiry"]]: K extends "begin" ? { question: string; answer: string } : string };
export const salesCopyFor = (state: SalesState): SalesCopy => words[state];
export const sales = salesCopyFor(salesState);

/** Button labels that are the same in both states. */
export const talkLabel = "Talk to us";
export const actionLabel = "See CRISP in action";
