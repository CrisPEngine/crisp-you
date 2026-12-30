import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { OlderAnchors } from "@/components/crisp/OlderAnchors";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { Tabs } from "@/components/crisp/Tabs";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { available, capability, type CapabilityId } from "@/content/roadmap";
import { site } from "@/config/site";

export const metadata = createMetadata({ title: "Access & Plans | CRISP", description: "How to get access to CRISP, what’s included today, how plans are being designed and where existing customers sign in.", path: "/pricing" });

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

const notYet: readonly CapabilityId[] = ["linkedin", "payload", "cms-publish", "checkout", "wordpress", "reviews", "growth", "byok"];

const plans = [
  { name: "Connect", line: "For teams who want their own AI assistant to know the business.", detail: "Brand Brain, opportunities and approvals, used through an assistant you already pay for." },
  { name: "AI", line: "For teams who want CRISP to do the preparation.", detail: "Everything in Connect, with the AI work inside CRISP included up to an agreed allowance." },
  { name: "Agency", line: "For agencies looking after several clients.", detail: "Separate brands, approvers and connections, managed from one place." },
] as const;

const steps = [
  ["Request access", "Leave an email address and a line about what you want more of."],
  ["Talk it through", "We reply by email about fit, timing and the tools you use. If CRISP isn’t right for you, we’ll say so."],
  ["Agree what’s included", "You see the scope, the cost and the terms before you commit."],
  ["Start with one goal", "We set up Brand Brain and your connections with you, then take the first opportunity through."],
] as const;

const faq: readonly FaqItem[] = [
  { question: "What does it cost?", answer: "We agree the cost with you directly before you commit to anything. We’ll publish plans and prices once they’re settled." },
  { question: "How will plans work?", answer: "We’re designing base plans, with optional modules such as CRISP Reviews and CRISP Growth, and an allowance for the AI work CRISP runs itself. The three plans on this page show the direction. They aren’t on sale." },
  { question: "Do we need our own AI subscription?", answer: "Only if you want to use your own assistant with CRISP. That conversation runs on your plan with the assistant’s provider. The work CRISP runs inside your workspace is separate, and we agree what’s included for it with your access." },
  { question: "Which tools do we need?", answer: "None in particular. CRISP works alongside the website and marketing tools you have. Tell us what you use and we’ll say what connects today." },
  { question: "How much time will we need to give it?", answer: "Most at the start, when you confirm what’s true about the business. After that it’s mainly decisions: which opportunity to pursue, what to correct and whether the work is ready." },
  { question: "I’m already a customer. Does this change anything?", answer: "No. Sign in as usual. If you have a question about your account, email us and we’ll answer it there." },
];

export default function PricingPage() {
  return (
    <>
      <PageViewTracker event="pricing_view" props={{ page: "/pricing" }} />
      <StructuredData data={faqPageSchema(faq)} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Access & plans" }]} heading="Start with one marketing goal." body="Access to the new commercial plans is by request. Existing customers can sign in; new plan checkout is not open yet. Tell us what you want more of, and we’ll reply about where CRISP would start." primaryCta={{ label: "Request access", href: site.requestAccessHref, event: "pricing_intent" }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} />
      <Section tone="mineral" compact>
        <p className="flex flex-wrap items-baseline gap-x-6 gap-y-1"><strong className="font-display text-xl font-semibold">Already a customer?</strong> <Link href={site.signInHref} className="inline-flex min-h-11 items-center font-display font-semibold underline underline-offset-4 hover:text-[var(--color-summit)]">Sign in to your workspace</Link></p>
      </Section>
      <Section tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Three good places to begin.</h2>
          <p className="crisp-body text-[var(--color-muted)]">CRISP is easier to judge when it has a real job to do. Yours might be different, and that’s fine.</p>
        </div>
        <Tabs id="start" label="Starting points" className="mt-7" items={starts.map((start) => ({
          id: start.id, label: start.label, content: (
            <div className="crisp-start">
              <div><h3>What you’d bring</h3><p>{start.bring}</p></div>
              <div><h3>What we’d do together</h3><ol>{start.does.map((item) => <li key={item}>{item}</li>)}</ol></div>
              <div><h3>What you’d find out</h3><p>{start.learn}</p></div>
            </div>
          ),
        }))} />
      </Section>
      <Section tone="alpine" id="included">
        <h2 className="crisp-h2">What you can use today.</h2>
        <div className="mt-8 grid md:grid-cols-[1.45fr_.85fr]">
          <div className="bg-[var(--color-mineral)] p-6 text-[var(--color-alpine)] sm:p-9">
            <h3 className="crisp-h3">Available</h3>
            <ul className="mt-4 grid gap-x-10 lg:grid-cols-2">{available.map(({ id, name, outcome }) => <li key={id} className="border-t border-[var(--color-dark-line)] py-3"><strong className="font-display font-semibold">{name}</strong><span className="mt-1 block text-[.95rem] text-[var(--color-glacier)]">{outcome}</span></li>)}</ul>
          </div>
          <div className="bg-[var(--color-snow)] p-6 sm:p-9">
            <h3 className="crisp-h3">Not available yet</h3>
            <ul className="mt-4">{notYet.map(capability).map(({ id, name, status }) => <li key={id} className="border-t border-[var(--color-line)] py-3"><strong className="font-display font-semibold">{name}</strong><span className="mt-1 block text-[.95rem] text-[var(--color-muted)]">{status}</span></li>)}</ul>
            <Link href="/roadmap" className="crisp-arrow-link mt-3">See the roadmap</Link>
          </div>
        </div>
      </Section>
      <Section tone="snow">
        <h2 className="crisp-h2">How access works.</h2>
        <ol className="crisp-sequence mt-8">{steps.map(([title, detail]) => <li key={title}><h3 className="crisp-h3">{title}</h3><p className="mt-2 max-w-[40ch] text-[var(--color-muted)]">{detail}</p></li>)}</ol>
        <div className="mt-10 grid gap-8 border-t border-[var(--color-line)] pt-8 md:grid-cols-2 md:gap-16">
          <div><h3 className="crisp-h3">A good fit</h3><p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">Established businesses and lean marketing teams, with real services to sell, tools they want to keep and someone who can approve the work.</p></div>
          <div><h3 className="crisp-h3">Not the right fit today</h3><p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">Teams that need a WordPress connection now, publishing with nobody checking it, or a security certification for procurement.</p></div>
        </div>
      </Section>
      <OlderAnchors ids={["compare-plans"]} />
      <Section tone="alpine" id="plans">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Plans we’re designing.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Forthcoming, and not on sale. They may change before launch. Optional modules and usage allowances will sit alongside them.</p>
        </div>
        <dl className="crisp-plans mt-8">
          {plans.map(({ name, line, detail }) => <div key={name}><dt>{name}<span>Forthcoming</span></dt><dd><strong>{line}</strong>{detail}</dd></div>)}
        </dl>
      </Section>
      <Section tone="snow"><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">Before you ask.</h2><FaqAccordion items={faq} /></div></Section>
      <JourneyLinks page="/pricing" routes={["demo", "roadmap", "integrations", "trust"]} />
      <FinalCtaBand heading="Tell us what you want more of." body="Two or three sentences about your business is plenty. We’ll reply about fit and what to do first." />
    </>
  );
}
