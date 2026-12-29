import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

export const metadata = createMetadata({ title: "Pilot Access | CRISP", description: "What CRISP pilot access includes, who it suits, what it doesn’t cover yet and how to request a place.", path: "/pricing" });

const included = [
  "Brand Brain set up with your services, customers, voice and rules",
  "Opportunities that show their evidence and confidence",
  "Research your team approves before it’s used",
  "Articles, search details and social drafts, approved by your team",
  "Inbox answers about what’s waiting and what happened",
  "Draft delivery to Payload CMS, if that’s what you use",
] as const;

const excluded = [
  "Automatic publishing. Your editor always makes that decision",
  "WordPress and Webflow connectors, which are planned",
  "Self-serve signup, free trials or published prices",
  "Guaranteed rankings, traffic or results",
] as const;

const steps = [
  ["Request access", "Leave your email address and a line about what you want more of."],
  ["Talk it through", "The CRISP team replies by email to check fit, timing and which systems are involved."],
  ["Agree the scope", "You see the scope and terms before you commit to anything."],
] as const;

const faq: readonly FaqItem[] = [
  { question: "What does it cost?", answer: "We agree scope and terms with each pilot team directly, before you commit. We don’t publish prices yet." },
  { question: "Which CMS do I need?", answer: "Payload is the only destination in the pilot. You can still evaluate brand knowledge, research, drafting and approval if you use something else." },
  { question: "Can I look around first?", answer: "Yes. The demo and the draft comparison are open, with no form to fill in." },
];

export default function PricingPage() {
  return (
    <>
      <PageViewTracker event="pricing_view" props={{ page: "/pricing" }} />
      <StructuredData data={faqPageSchema(faq)} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pilot access" }]} heading="Start with one marketing goal." body="Pilot access is for established small businesses and lean marketing teams. Tell us what you want more of, and we’ll scope the first piece of work with you." primaryCta={{ label: "Request access", href: site.requestAccessHref, event: "pricing_intent" }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} />
      <Section tone="snow">
        <h2 className="crisp-h2">What the pilot covers.</h2>
        <div className="mt-8 grid md:grid-cols-[1.2fr_.8fr]">
          <div className="bg-[var(--color-mineral)] p-6 text-[var(--color-alpine)] sm:p-9">
            <h3 className="crisp-h3">Included</h3>
            <ul className="mt-4">{included.map((item) => <li key={item} className="border-t border-[var(--color-dark-line)] py-3">{item}</li>)}</ul>
          </div>
          <div className="bg-[var(--color-alpine)] p-6 sm:p-9">
            <h3 className="crisp-h3">Not included</h3>
            <ul className="mt-4">{excluded.map((item) => <li key={item} className="border-t border-[var(--color-line)] py-3">{item}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="crisp-h2">A good fit, or not yet.</h2>
            <p className="crisp-body mt-5 max-w-[48ch]"><strong>It suits</strong> businesses of roughly 10 to 50 people with real services to sell, a website to improve and someone who can review the work. Agencies can start with one client.</p>
            <p className="crisp-body mt-4 max-w-[48ch] text-[var(--color-muted)]"><strong className="text-[var(--color-mineral)]">It’s too early</strong> if you need automatic publishing, a WordPress or Webflow connector today, or procurement-grade certification.</p>
          </div>
          <div>
            <h2 className="crisp-h2">How access works.</h2>
            <ol className="mt-5">
              {steps.map(([title, detail], index) => (
                <li key={title} className="grid grid-cols-[2rem_1fr] border-t border-[var(--color-line)] py-4">
                  <span aria-hidden="true" className="font-display text-xl font-semibold">{index + 1}</span>
                  <div><h3 className="font-display text-xl font-semibold">{title}</h3><p className="mt-1 text-[var(--color-muted)]">{detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>
      <Section tone="snow" compact><div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16"><h2 className="crisp-h2">Before you ask.</h2><FaqAccordion items={faq} /></div></Section>
      <JourneyLinks page="/pricing" routes={["integrations", "trust"]} />
      <FinalCtaBand body="Two or three sentences about your business is plenty. We’ll reply about fit and scope." secondaryLabel="See CRISP in action" secondaryHref="/demo" />
    </>
  );
}
