import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { JourneyRecord } from "@/components/crisp/evidence/JourneyRecord";
import { FirstPartyRecord } from "@/components/crisp/evidence/FirstPartyRecord";
import { ProductMedia } from "@/components/crisp/ProductMedia";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { site } from "@/config/site";

export const metadata = createMetadata({
  title: "See CRISP in action | CRISP",
  description: "Follow one marketing opportunity through CRISP, from what a business knows to a researched, approved draft and a delivery its team can check.",
  path: "/demo",
});

const setup = [
  ["The business", "A renovation firm of about 25 people. Good work, good reviews and a website that shows finished kitchens."],
  ["What it wants", "More enquiries from homeowners who are ready to plan, and fewer from people comparing prices."],
  ["Who does the marketing", "The owner decides. One person edits and looks after the site, alongside another job."],
] as const;

const after = [
  ["The kitchen page", "The Idea Engine had already found that it never explains what happens after an enquiry. That’s next in line."],
  ["Brand Brain", "The team decided timescales can’t be stated without a source. As a rule, it applies to everything that follows."],
  ["The Inbox", "Anyone can ask what happened to the guide, and get the same answer the record gives."],
] as const;

export default function DemoPage() {
  return (
    <>
      <PageViewTracker event="demo_view" props={{ page: "/demo" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Demo" }]}
        heading="One opportunity, start to finish."
        body="Follow a renovation business as CRISP helps it find an idea worth pursuing, prepare the work and confirm what happened. You can open every part. There’s no form to fill in."
        primaryCta={{ label: "Start the example", href: "#understand" }}
        secondaryCta={{ label: "Request access", href: site.requestAccessHref }} />
      <Section tone="mineral" compact>
        <h2 className="sr-only">The business in this example</h2>
        <dl className="crisp-facts">{setup.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        <p className="mt-6 max-w-[70ch] text-[var(--color-glacier)]">Northline Interiors is fictional, and these views are illustrations of the pilot workflow. For real records, see <a href="#first-party" className="underline underline-offset-4">what we’ve recorded in our own workspace</a>.</p>
      </Section>
      <ProductMedia slot="walkthrough" />
      <JourneyRecord />
      <Section tone="snow" borderTop>
        <div className="crisp-split-head">
          <h2 className="crisp-h2">The next piece starts further on.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Finishing one piece leaves Northline with more than a published guide. What it learned stays in the workspace.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">{after.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </Section>
      <FirstPartyRecord />
      <JourneyLinks page="/demo" routes={["product", "trust", "pricing"]} />
      <FinalCtaBand heading="What would CRISP find for you?" body="Tell us what your business sells and what you want more of. We’ll reply about where CRISP could start." secondaryLabel="Compare two drafts" secondaryHref="/#proof" />
    </>
  );
}
