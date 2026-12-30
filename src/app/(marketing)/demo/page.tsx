import Link from "next/link";
import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { JourneyRecord } from "@/components/crisp/evidence/JourneyRecord";
import { ProductMedia } from "@/components/crisp/ProductMedia";
import { PhoneFold } from "@/components/crisp/PhoneFold";
import { Section } from "@/components/crisp/Section";
import { Sectors } from "@/components/crisp/Sectors";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { building, core, roadmapReviewed, state } from "@/content/roadmap";
import { cta } from "@/config/site";

export const metadata = createMetadata({
  title: "See CRISP in Action: A Worked Example | CRISP",
  description: "Follow one marketing opportunity through CRISP, from what a business knows to a decision, a coordinated plan and a result its team can check.",
  path: "/demo",
});

const setup = [
  ["The business", "A renovation firm of about 25 people. Good work, good reviews and a website that shows finished kitchens."],
  ["What it uses", "A website that runs on Payload, a Facebook Page and an AI assistant the owner likes. All of them stay."],
  ["What it wants", "More enquiries from homeowners who are ready to plan, and fewer from people comparing prices."],
] as const;

const after = [
  ["The kitchen page", "The Idea Engine had already found that it never explains what happens after an enquiry. That’s next in line."],
  ["Brand Brain", "The team decided timescales can’t be stated without a source. As a rule, it’s there for the next draft and the next reviewer."],
  ["The team’s AI", "The owner can ask their connected assistant what happened, and get the answer the record gives."],
] as const;

export default function DemoPage() {
  return (
    <>
      <PageViewTracker event="demo_view" props={{ page: "/demo" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Demo" }]}
        heading="One opportunity, start to finish."
        body="The homepage shows the outline. This is the detail: what a renovation firm told CRISP, what it recommended and why, and every piece it prepared for approval. No form to fill in."
        primaryCta={{ label: "Start the example", href: "#understand" }}
        secondaryCta={{ label: cta.primary, href: cta.href }} />
      <Section tone="mineral" compact>
        <h2 className="sr-only">The business in this example</h2>
        <dl className="crisp-facts">{setup.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        <p className="mt-6 max-w-[70ch] text-[var(--color-glacier)]"><strong className="text-[var(--color-alpine)]">An illustrative example.</strong> Northline Interiors is a fictional business and these views are drawings, not a recording. Delivering drafts to a website system (CMS) is <Link href="/roadmap#in-development" className="underline underline-offset-4">{state("payload")}</Link>.</p>
      </Section>
      <ProductMedia slot="walkthrough" />
      <JourneyRecord />
      <Section tone="snow" borderTop id="others">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Not a renovation firm?</h2>
          <p className="crisp-body text-[var(--color-muted)]">The same steps, for six other kinds of business: what CRISP is told, what it would suggest and what you’d get.</p>
        </div>
        <PhoneFold label="See the other examples" className="mt-6"><Sectors page="/demo" /></PhoneFold>
      </Section>
      <Section tone="alpine">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">The next piece starts further on.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Following one opportunity leaves Northline with more than a guide. What it learned stays in the workspace.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">{after.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </Section>
      <Section tone="snow" id="checked">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What’s been checked, and what this example can’t show you.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Northline is made up, so nothing above is evidence of a result. This is where the real product stood on {roadmapReviewed}.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">
          <div><dt>Working in the live product</dt><dd>{core.map(({ name }) => name).join(", ")}.</dd></div>
          <div><dt>Not to rely on yet</dt><dd>{building.map(({ name, status }) => `${name} (${status.toLowerCase()})`).join(", ")}.</dd></div>
          <div><dt>No public results yet</dt><dd>We haven’t published a customer’s results, traffic or rankings. When we have a real example, approved by the business it belongs to, it will be shown separately from this one.</dd></div>
        </dl>
        <Link href="/roadmap" className="crisp-arrow-link mt-4">Read the full status</Link>
      </Section>
      <JourneyLinks page="/demo" routes={["product", "integrations", "pricing"]} />
      <FinalCtaBand heading="What would CRISP find for you?" body="Tell us what your business sells and what you want more of. We’ll reply about where CRISP could start." secondaryLabel="Compare two drafts" secondaryHref="/features/brand-profile#proof" />
    </>
  );
}
