import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { Tabs } from "@/components/crisp/Tabs";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

export const metadata = createMetadata({ title: "Pilot Access | CRISP", description: "Who CRISP pilot access is for, what you could explore first, what’s included, what isn’t and how to request a place.", path: "/pricing" });

const starts = [
  {
    id: "enquiries", label: "Better enquiries", bring: "A service you want to sell more of, and the questions good customers ask before they buy it.",
    does: ["Set up Brand Brain around that service", "Look for the gap between those questions and your site", "Take the best opportunity through to an approved draft"],
    learn: "Whether CRISP’s reasons match what you know about your customers.",
  },
  {
    id: "website", label: "A tired website", bring: "The page that no longer describes the business, and somebody who can say what’s changed.",
    does: ["Record what’s true now, including what you’ve stopped doing", "Compare it with what the page says", "Prepare an improved version for your approval"],
    learn: "How much of the updating can be prepared for you, and what still needs you.",
  },
  {
    id: "process", label: "A slow process", bring: "A recent piece that took too long, and the people who were involved.",
    does: ["Write down who decides, reviews and approves", "Run a similar piece through research, drafting and review", "Use the Inbox to follow it, in place of messages"],
    learn: "Where the time actually goes, and which steps your team is glad to hand over.",
  },
] as const;

const included = [
  "Brand Brain, set up with you",
  "Opportunities with evidence and confidence",
  "Research your team accepts before it’s used",
  "Articles, search details and social drafts",
  "Editorial checks and approval by revision",
  "Inbox answers about work in progress",
  "Draft delivery to Payload CMS, if you use it",
  "MCP connection, within agreed permissions",
] as const;

const excluded = [
  "Publishing to your live site or social accounts",
  "WordPress and Webflow connections, which are planned",
  "Published prices, free trials or self-serve signup",
  "Guaranteed rankings, traffic or results",
] as const;

const steps = [
  ["Request access", "Leave an email address and a line about what you want more of."],
  ["Talk it through", "We reply by email about fit, timing and the systems involved. If it isn’t right for you, we’ll say so."],
  ["Agree the scope", "You see what’s included, how long it runs and the terms before you commit."],
  ["Take one piece through", "From setting up Brand Brain to an approved draft. Then decide whether to continue."],
] as const;

const faq: readonly FaqItem[] = [
  { question: "What does it cost?", answer: "We agree scope and terms with each pilot team directly, before you commit to anything. We haven’t published prices, because we haven’t settled them." },
  { question: "How much time will we need to give it?", answer: "Most at the start, when you confirm what’s true about the business. After that it’s mainly decisions: which opportunity, which sources and whether a draft is ready. We’ll talk about your team’s availability before agreeing a start." },
  { question: "Which CMS do we need?", answer: "None in particular. Payload is the only connected destination in the pilot. If you use something else, you can do everything up to approval in CRISP and move the finished work across yourself." },
  { question: "Can an agency take part?", answer: "Yes, starting with one client who has agreed to it. Running several client brands isn’t a standard offer yet." },
  { question: "Can we look around first?", answer: "Yes. The demo and the draft comparison are open, with no form to fill in." },
];

export default function PricingPage() {
  return (
    <>
      <PageViewTracker event="pricing_view" props={{ page: "/pricing" }} />
      <StructuredData data={faqPageSchema(faq)} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pilot access" }]} heading="Bring one marketing goal." body="Pilot access is for established small businesses and lean marketing teams who want to see CRISP work on something real. We set it up with you and take one piece of work from idea to approved draft." primaryCta={{ label: "Request access", href: site.requestAccessHref, event: "pricing_intent" }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} />
      <Section tone="snow">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What you could explore first.</h2>
          <p className="crisp-body text-[var(--color-muted)]">A pilot is easier to judge when it has a subject. Here are three good ones. Yours might be different.</p>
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
      <Section tone="alpine">
        <h2 className="crisp-h2">What the pilot covers.</h2>
        <div className="mt-8 grid md:grid-cols-[1.45fr_.85fr]">
          <div className="bg-[var(--color-mineral)] p-6 text-[var(--color-alpine)] sm:p-9">
            <h3 className="crisp-h3">Included</h3>
            <ul className="mt-4 grid gap-x-10 lg:grid-cols-2">{included.map((item) => <li key={item} className="border-t border-[var(--color-dark-line)] py-3">{item}</li>)}</ul>
          </div>
          <div className="bg-[var(--color-snow)] p-6 sm:p-9">
            <h3 className="crisp-h3">Not included</h3>
            <ul className="mt-4">{excluded.map((item) => <li key={item} className="border-t border-[var(--color-line)] py-3">{item}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section tone="snow">
        <h2 className="crisp-h2">How access works.</h2>
        <ol className="crisp-sequence mt-8">{steps.map(([title, detail]) => <li key={title}><h3 className="crisp-h3">{title}</h3><p className="mt-2 max-w-[40ch] text-[var(--color-muted)]">{detail}</p></li>)}</ol>
        <div className="mt-10 grid gap-8 border-t border-[var(--color-line)] pt-8 md:grid-cols-2 md:gap-16">
          <div><h3 className="crisp-h3">A good fit</h3><p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">Businesses of roughly 10 to 50 people with real services to sell, a website worth improving and someone who can read and approve the work.</p></div>
          <div><h3 className="crisp-h3">Too early</h3><p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">Teams that need automatic publishing, a WordPress or Webflow connection now, or a security certification for procurement.</p></div>
        </div>
      </Section>
      <Section tone="alpine"><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">Before you ask.</h2><FaqAccordion items={faq} /></div></Section>
      <JourneyLinks page="/pricing" routes={["demo", "integrations", "trust"]} />
      <FinalCtaBand heading="Tell us what you want more of." body="Two or three sentences about your business is plenty. We’ll reply about fit and scope." />
    </>
  );
}
