import Link from "next/link";
import { salesCopyFor, talkHref, talkLabel, actionLabel, plansHref } from "@/config/commercial";
import { site } from "@/config/site";
import { foundingTerms, subscriptionTerms, launchOffer, offerWords, type LaunchOffer as Offer } from "@/config/offer";
import { building, planned, stage, statusSentence } from "@/content/roadmap";
import type { Reading } from "@/lib/catalogue";
import { faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { CoreIncluded } from "../CoreIncluded";
import { CorePlatform } from "../CorePlatform";
import { FaqAccordion, type FaqItem } from "../FaqAccordion";
import { LaunchOffer } from "../LaunchOffer";
import { PhoneFold } from "../PhoneFold";
import { OlderAnchors } from "../OlderAnchors";
import { PageHero } from "../PageHero";
import { Section } from "../Section";
import { Tabs } from "../Tabs";
import { PlanSelector } from "./PlanSelector";

const starts = [
  {
    id: "enquiries", label: "Better enquiries", bring: "A service you want to sell more of, and the questions good customers ask before they buy it.",
    does: ["Set up Brand Brain around that service", "Look for the gap between those questions and what you publish", "Plan the work around the best opportunity, and prepare it for approval"],
    learn: "Whether CRISP’s reasons match what you know about your customers.",
  },
  {
    id: "ai", label: "Better answers from AI", bring: "The assistant your team already uses, and an example of an answer that missed the point.",
    does: ["Record what’s true about the business in Brand Brain", "Connect a supported assistant, with permissions you agree", "Ask the same question again, and compare"],
    learn: "How much your assistant improves when it knows your business.",
  },
  {
    id: "process", label: "A slow process", bring: "A recent campaign that took too long, and the people who were involved.",
    does: ["Write down who decides, reviews and approves", "Run a similar piece of work through CRISP", "Use the Inbox to follow it, in place of messages"],
    learn: "Where the time goes, and which steps your team is glad to hand over.",
  },
] as const;

/** What someone needs to know before buying. In the enquiry state it’s what we put in writing. */
const covers = [
  ["What’s covered", "How many workspaces and people the plan is for."],
  ["Work included", "How many articles, research runs and agent tasks you can use, and when the count starts again."],
  ["AI included", "Which AI you pay for elsewhere, which AI CRISP manages, and what happens when you reach the limit."],
  ["Price and tax", "The currency, whether you pay monthly or yearly, and any tax."],
  ["Renewal and leaving", "When it renews, how to cancel and how long you keep access."],
  ["Changing plan", "What moving up or down changes, before you agree to it."],
] as const;

const steps = {
  enquiry: [
    ["Ask for access", "Leave an email address and a line about what you want more of."],
    ["We confirm the details", "We reply by email about fit, the price, how much use is included and the terms. If CRISP isn’t right for you, we’ll say so."],
    ["You choose", "Nothing starts and nothing is charged until you’ve agreed in writing."],
    ["Start with one goal", "Set up Brand Brain and your connections, then take the first opportunity through."],
  ],
  selling: [
    ["Choose a plan", "Compare what’s included, then continue in the CRISP application."],
    ["Create your account", "Confirm your email address, so we know it’s yours."],
    ["Check and pay", "You see the plan, price, tax and terms again before you pay. Your plan starts when the payment is confirmed."],
    ["Start with one goal", "Set up your workspace and Brand Brain, then take the first opportunity through."],
  ],
} as const;

const funding = [
  { q: "Using your own assistant", a: "Connect a supported assistant, such as Claude or ChatGPT, through MCP. Those conversations run on your plan with that provider. They don’t pay for work CRISP runs itself." },
  { q: "AI managed by CRISP", a: "Work that CRISP runs in your workspace, such as research and drafting, uses AI that we pay for and manage." },
  { q: "Your own AI key", a: "A separate arrangement, where your AI provider bills you for the work CRISP runs." },
] as const;

const faqs = (state: "enquiry" | "selling"): readonly FaqItem[] => [
  state === "selling"
    ? { question: "What does it cost?", answer: "The current prices are at the top of this page. You see the full amount, including any tax, before you pay." }
    : { question: "What does it cost?", answer: `${offerWords().sentence} ${offerWords().keep} We confirm any tax and how much use is included in writing before you agree.` },
  ...(state === "enquiry" ? [
    { question: "Does asking for access hold my place?", answer: "No. A request isn’t a purchase or a reservation. We confirm by email whether a place is open, and you decide after you’ve seen the terms." },
    { question: "Can I pay online now?", answer: "Not yet. We’re finishing the checkout. Until it opens, we confirm the price and terms with you by email." },
    { question: "How do renewal, cancelling and refunds work?", answer: subscriptionTerms.map(([, text]) => text).join(" ") },
    { question: "Can we pay in another currency?", answer: "Not yet. The price is in US dollars. We’ll add other currencies when we can bill in them, and we won’t show an estimate before then." },
    { question: "Can we use it without paying?", answer: "No. CRISP is a paid product. The demo on this site is open to everyone, with no form to fill in." },
  ] : []),
  { question: "Are Reviews and Growth included?", answer: `No. They’re optional modules, and CRISP Core doesn’t depend on them. ${statusSentence("reviews", "growth")} Nothing is added to your plan unless you choose it.` },
  { question: "Do we need our own AI subscription?", answer: `Only if you want to use your own assistant with CRISP. That conversation runs on your plan with the assistant’s provider. The work CRISP runs inside your workspace is separate. ${salesCopyFor(state).managedAi}` },
  ...(state === "selling" ? [
    { question: "What happens when we reach a limit?", answer: "Your plan says whether that kind of work stops or asks you first. We don’t charge you for extra work without your agreement." },
    { question: "How do we cancel?", answer: "Cancel from billing in the application. The plan stays active until the end of the period you’ve paid for, and then it doesn’t renew. The Terms of Service have the detail." },
    { question: "Will our price change?", answer: "If your offer says the price is held, you keep it while your subscription stays active. New prices for new customers don’t change that." },
  ] : []),
  { question: "Which tools do we need?", answer: "None in particular. CRISP works alongside the website and marketing tools you have. The Integrations page shows what connects today." },
  { question: "How much time will we need to give it?", answer: "Most at the start, when you confirm what’s true about the business. After that it’s mainly decisions: which opportunity to pursue, what to correct and whether the work is ready." },
  { question: "I’m already a customer. Does this change anything?", answer: "No. Sign in as usual, and your current plan carries on. If you have a question about your account, email us and we’ll answer it there." },
];

/** /pricing in either state. The launch preview passes example plans, so both states can be reviewed early. */
export function PricingView({ reading, unavailable = false, offer = launchOffer }: { reading?: Reading; unavailable?: boolean; offer?: Offer }) {
  const catalogue = reading?.catalogue;
  const state = catalogue || unavailable ? "selling" : "enquiry";
  const copy = salesCopyFor(state);
  // Answers about price and terms belong beside the plans they describe.
  const faq = unavailable ? faqs("enquiry").slice(1) : faqs(state);
  const later = [...building, ...planned].filter(({ id }) => id !== "checkout");
  const startingPoints = (
    <Section tone="snow">
      <div className="crisp-split-head">
        <h2 className="crisp-h2">Three good places to begin.</h2>
        <p className="crisp-body text-[var(--color-muted)]">CRISP is easier to judge when it has a real job to do. Yours might be different, and that’s fine.</p>
      </div>
      <Tabs id="start" label="Starting points" className="crisp-start-tabs mt-7" items={starts.map((start) => ({
        id: start.id, label: start.label, content: (
          <div className="crisp-start">
            <div><h3>What you’d bring</h3><p data-beat="lead">{start.bring}</p></div>
            <div><h3>What you’d do with CRISP</h3><ol data-beat="support">{start.does.map((item) => <li key={item}>{item}</li>)}</ol></div>
            <div><h3>What you’d find out</h3><p data-beat="draft">{start.learn}</p></div>
          </div>
        ),
      }))} />
    </Section>
  );
  const how = (
    <Section tone="alpine">
      <h2 className="crisp-h2">How it starts.</h2>
      <ol className="crisp-sequence mt-8">{steps[state].map(([title, detail]) => <li key={title}><h3 className="crisp-h3">{title}</h3><p className="mt-2 max-w-[40ch] text-[var(--color-muted)]">{detail}</p></li>)}</ol>
      <div className="mt-10 grid gap-8 border-t border-[var(--color-line)] pt-8 md:grid-cols-2 md:gap-16">
        <div><h3 className="crisp-h3">A good fit</h3><p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">Established businesses and lean marketing teams, with real services to sell, tools they want to keep and someone who can approve the work.</p></div>
        <div><h3 className="crisp-h3">Not the right fit today</h3><p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">Teams that need a WordPress connection now, publishing with nobody checking it, or a security certification for procurement.</p></div>
      </div>
    </Section>
  );
  // The tiles in the starting points need the white ground, so the two sections swap places.
  return (
    <>
      <StructuredData data={faqPageSchema(faq)} />
      {unavailable ? (
        <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: copy.pricingLabel }]} heading="We can’t show current plans right now." body="So we’re not showing prices that might be wrong. Talk to us and we’ll help you start, or sign in if you’re already a customer." primaryCta={{ label: talkLabel, href: talkHref }} secondaryCta={{ label: "Sign in", href: site.signInHref }} />
      ) : catalogue ? (
        <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: copy.pricingLabel }]} heading="Choose your plan." body="Every plan includes CRISP Core: business knowledge, opportunities, research, content, approvals and the record of what happened. Plans differ in how much they cover." primaryCta={{ label: "Choose your plan", href: plansHref, event: "pricing_intent" }} secondaryCta={{ label: talkLabel, href: talkHref }} />
      ) : (
        <>
          <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: copy.pricingLabel }]} heading="One product. One price." body={offerWords(offer).state === "available" ? "CRISP Core helps you decide what marketing to do next, prepares it and keeps track of it. Our first customers pay a founding rate, and keep it while they stay." : "CRISP Core helps you decide what marketing to do next, prepares it and keeps track of it."} />
          <Section tone="snow" id="offer" compact className="scroll-mt-16">
            <h2 className="sr-only">Price</h2>
            <LaunchOffer offer={offer} location="pricing_offer"><CoreIncluded full="#included" /></LaunchOffer>
            {offerWords(offer).state === "available" && (
              <div id="founding-terms" className="mt-10 scroll-mt-24">
                <h2 className="crisp-h3">How the founding rate works</h2>
                <dl className="crisp-facts crisp-facts-light mt-5">{foundingTerms.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
              </div>
            )}
          </Section>
        </>
      )}
      {catalogue && (
        <Section tone="snow" id="plans" className="scroll-mt-16">
          <OlderAnchors ids={["compare-plans"]} />
          <h2 className="sr-only">Plans and prices</h2>
          <PlanSelector catalogue={catalogue} readAt={reading.readAt} />
          <p className="mt-6 max-w-[72ch] text-[var(--color-muted)]">Plans renew automatically until you cancel. Cancel at any time and you keep access until the end of the period you’ve paid for. <Link href="/terms" className="underline underline-offset-4">Terms of Service</Link></p>
        </Section>
      )}
      <Section tone="mineral" compact>
        <p className="flex flex-wrap items-baseline gap-x-6 gap-y-1"><strong className="font-display text-xl font-semibold">Already a customer?</strong> <Link href={site.signInHref} className="inline-flex min-h-11 items-center font-display font-semibold underline underline-offset-4 hover:text-[var(--color-summit)]">Sign in to your workspace</Link></p>
      </Section>
      <Section tone="alpine" id="included">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Everything in CRISP Core.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Available now, with new capabilities released regularly. Optional modules will add to it later, and none is included in the price above.</p>
        </div>
        <CorePlatform />
        <p className="mt-6 max-w-[80ch] text-[var(--color-muted)]"><strong className="text-[var(--color-mineral)]">Not in CRISP Core today:</strong> {later.map(({ name, status }) => `${name} (${status.toLowerCase()})`).join(", ")}. <Link href="/roadmap" className="underline underline-offset-4">See the roadmap</Link></p>
      </Section>
      {!catalogue && (
        <Section tone="snow" id="plans" className="scroll-mt-16">
          <OlderAnchors ids={["compare-plans"]} />
          <div className="crisp-split-head">
            <h2 className="crisp-h2">What we put in writing.</h2>
            <p className="crisp-body text-[var(--color-muted)]">You’ll have these answers before you commit.</p>
          </div>
          <PhoneFold label="See what we confirm" className="mt-6"><dl className="crisp-facts crisp-facts-light mt-8">{covers.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl></PhoneFold>
        </Section>
      )}
      <Section tone={catalogue ? "snow" : "alpine"} id="ai-costs">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Who pays for the AI.</h2>
          <p className="crisp-body text-[var(--color-muted)]">There are different arrangements, and one never pays for another.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">{funding.map(({ q, a }, index) => <div key={q}><dt>{q}</dt><dd>{a} {index === 1 ? copy.managedAi : index === 2 ? (stage("byok") === "Available" ? "Choose a plan that lists it." : `It’s ${stage("byok").toLowerCase()} and isn’t offered yet.`) : ""}</dd></div>)}</dl>
      </Section>
      {catalogue ? <>{how}{startingPoints}</> : <>{startingPoints}{how}</>}
      <Section tone={catalogue ? "alpine" : "snow"}><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">Before you ask.</h2><FaqAccordion items={faq} /></div></Section>
    </>
  );
}
