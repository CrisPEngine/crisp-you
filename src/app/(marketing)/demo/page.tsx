import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { JourneyRecord } from "@/components/crisp/evidence/JourneyRecord";
import { ProductMedia } from "@/components/crisp/ProductMedia";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { site } from "@/config/site";

export const metadata = createMetadata({
  title: "See CRISP in action | CRISP",
  description: "Follow one marketing opportunity through CRISP, from what a business knows to a decision, a coordinated plan and a result its team can check.",
  path: "/demo",
});

const setup = [
  ["The business", "A renovation firm of about 25 people. Good work, good reviews and a website that shows finished kitchens."],
  ["What it uses", "Payload for its website, a Facebook Page, and an AI assistant the owner likes. All of them stay."],
  ["What it wants", "More enquiries from homeowners who are ready to plan, and fewer from people comparing prices."],
] as const;

const after = [
  ["The kitchen page", "The Idea Engine had already found that it never explains what happens after an enquiry. That’s next in line."],
  ["Brand Brain", "The team decided timescales can’t be stated without a source. As a rule, it applies to everything that follows."],
  ["The team’s AI", "The owner can ask their connected assistant what happened, and get the answer the record gives."],
] as const;

export default function DemoPage() {
  return (
    <>
      <PageViewTracker event="demo_view" props={{ page: "/demo" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Demo" }]}
        heading="One opportunity, start to finish."
        body="Follow a renovation business as it finds an opportunity, chooses it, acts on it across its own tools and checks what happened. You can open every part. There’s no form to fill in."
        primaryCta={{ label: "Start the example", href: "#understand" }}
        secondaryCta={{ label: "Request access", href: site.requestAccessHref }} />
      <Section tone="mineral" compact>
        <h2 className="sr-only">The business in this example</h2>
        <dl className="crisp-facts">{setup.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        <p className="mt-6 max-w-[70ch] text-[var(--color-glacier)]">Northline Interiors is a fictional business, and these views are illustrations. They show how the parts of CRISP work together. They aren’t a recording. Delivering drafts to a CMS is in <Link href="/roadmap#in-development" className="underline underline-offset-4">final checks</Link>.</p>
      </Section>
      <ProductMedia slot="walkthrough" />
      <JourneyRecord />
      <Section tone="snow" borderTop>
        <div className="crisp-split-head">
          <h2 className="crisp-h2">The next piece starts further on.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Following one opportunity leaves Northline with more than a guide. What it learned stays in the workspace.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">{after.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </Section>
      <JourneyLinks page="/demo" routes={["product", "integrations", "pricing"]} />
      <FinalCtaBand heading="What would CRISP find for you?" body="Tell us what your business sells and what you want more of. We’ll reply about where CRISP could start." secondaryLabel="Compare two drafts" secondaryHref="/features/brand-profile#proof" />
    </>
  );
}
