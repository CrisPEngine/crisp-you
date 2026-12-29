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

export const metadata = createMetadata({ title: "Pricing & Pilot Access | CRISP", description: "Discuss CRISP pilot access, availability and terms for your team’s editorial workflow.", path: "/pricing" });

const faq: readonly FaqItem[] = [
  { question: "How is the pilot priced?", answer: "We discuss the scope and terms directly. Use Request access to tell us about your workflow and the people or systems involved." },
  { question: "Can we evaluate it with our CMS?", answer: "Payload draft delivery is in pilot. Tell us which CMS you use and what you want to hand off so we can discuss fit." },
  { question: "Can I see how it works before requesting access?", answer: "Yes. The demo includes an ungated brand-context comparison and an illustrated walkthrough of the editorial workflow." },
];

export default function PricingPage() {
  return (
    <>
      <PageViewTracker event="pricing_view" props={{ page: "/pricing" }} />
      <StructuredData data={faqPageSchema(faq)} />
      <PageHero tone="mineral" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]} heading="Start with one workflow." body="CRISP is currently offered through pilot access. Tell us what you want to evaluate and we’ll discuss scope, availability and pricing before you commit." primaryCta={{ label: "Request access", href: site.requestAccessHref, event: "pricing_intent" }} secondaryCta={{ label: "See CRISP in action", href: "/demo" }} />
      <Section tone="snow">
        <div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-16">
          <div><h2 className="crisp-h2">Choose work you already do.</h2><p className="crisp-body mt-4 max-w-[38ch]">A pilot can start with one recurring article, one client brief or one handoff your team handles by hand.</p></div>
          <dl className="crisp-editorial-list">
            {[["Editorial workflow", "Bring your brand brief, a research question and a person who reviews the work."], ["CMS handoff", "Bring your destination, approval process and a draft your team would normally transfer manually."], ["Agency evaluation", "Bring one client workflow and the access or approval requirements that matter to you."]].map(([title, detail]) => <div key={title} className="border-t border-[var(--color-line)] py-5"><dt className="crisp-h3">{title}</dt><dd className="mt-2 text-[var(--color-muted)]">{detail}</dd></div>)}
          </dl>
        </div>
      </Section>
      <Section tone="alpine" borderTop compact><div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-16"><h2 className="crisp-h2">Access and terms.</h2><FaqAccordion items={faq} /></div></Section>
      <JourneyLinks page="/pricing" routes={["demo", "trust"]} />
      <FinalCtaBand heading="Tell us where your workflow gets stuck." body="Send the CRISP team a short note to discuss pilot fit and scope." />
    </>
  );
}
