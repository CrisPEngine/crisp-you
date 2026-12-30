import { offerWords } from "./offer";

/**
 * Whether the website is selling yet. One switch, read when the site is built.
 *
 *   enquiry  The founding offer in offer.ts is shown and new customers ask for access. No route to a checkout. The default.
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

const offer = offerWords();

const words = {
  enquiry: {
    primary: "Get launch access", primaryHref: talkHref,
    pricingLabel: "Pricing", pricingLink: "See pricing",
    pricingTitle: offer.price ? `Pricing: ${offer.price}/Month${offer.state === "available" ? " for Founding Customers" : ""} | CRISP` : "Pricing: What CRISP Core Includes | CRISP",
    pricingDescription: `${offer.sentence} See what’s included, what isn’t ready yet and how AI is paid for.`,
    pricingSummary: `${offer.sentence} What’s included, what isn’t ready yet and how AI is paid for.`,
    /** How CRISP-managed AI is covered. */
    managedAi: "We confirm how much is included in writing before you start.",
    managedAiLabel: "Confirmed before you start",
    buying: `${offer.sentence} ${offer.keep} Online checkout isn’t open yet: new customers ask for access, and we confirm the fit, the price, the usage and the terms in writing first.`.replace("  ", " "),
    newHere: "Ask for launch access. We’ll reply about whether CRISP fits and where it would start.",
    begin: { question: "What happens when we ask for access?", answer: `You send an email address and a line about your business. We reply by email to confirm whether CRISP fits, the price, how much use is included and the terms. Then you choose. ${offer.requests}` },
    bandHeading: "Know what to do next, and get it done.",
    bandBody: `${offer.sentence} Tell us one thing you want more of, and we’ll reply about where to start.`,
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
