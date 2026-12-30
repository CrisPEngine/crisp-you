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
import { FolianProof } from "@/components/crisp/FolianProof";
import { cta } from "@/config/site";

export const metadata = createMetadata({
  title: "See CRISP in Action: A Worked Example | CRISP",
  description: "Follow one marketing opportunity through CRISP, from what a business knows to a researched, reviewed article and a clear record of where it went. Real product screens with demo data.",
  path: "/demo",
});

const setup = [
  ["The business", "A home renovation company of about 25 people in the United States. Good work, good reviews and a website that shows finished kitchens."],
  ["What it uses", "A website and an AI assistant the owner likes. Both stay."],
  ["What it wants", "More enquiries from homeowners who are ready to plan, and fewer from people comparing prices."],
] as const;

export default function DemoPage() {
  return (
    <>
      <PageViewTracker event="demo_view" props={{ page: "/demo" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Demo" }]}
        heading="One opportunity, start to finish."
        body="Follow a renovation company from “what should we do next?” to a finished guide, screen by screen. No form to fill in."
        primaryCta={{ label: "Start the example", href: "#understand" }}
        secondaryCta={{ label: cta.primary, href: cta.href }} />
      <Section tone="mineral" compact>
        <h2 className="sr-only">The business in this example</h2>
        <dl className="crisp-facts">{setup.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        <p className="mt-6 max-w-[70ch] text-[var(--color-glacier)]"><strong className="text-[var(--color-alpine)]">Real screens, demo data.</strong> These are CRISP’s own screens. Northline Interiors is made up, so nothing here was sent or published. Sending drafts to a website system (CMS) is <Link href="/roadmap#in-development" className="underline underline-offset-4">{state("payload")}</Link>.</p>
      </Section>
      <ProductMedia slot="walkthrough" />
      <JourneyRecord />
      <FolianProof />
      <Section tone="snow" borderTop id="others">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">Not in home renovation?</h2>
          <p className="crisp-body text-[var(--color-muted)]">What CRISP is told, what it would suggest and what you’d get to review.</p>
        </div>
        <PhoneFold label="See the other examples" className="mt-6"><Sectors page="/demo" /></PhoneFold>
      </Section>
      <Section tone="alpine" id="checked">
        <div className="crisp-split-head">
          <h2 className="crisp-h2">What’s been checked, and what this example can’t show you.</h2>
          <p className="crisp-body text-[var(--color-muted)]">Northline is made up, so nothing above is evidence of a result. This is where the real product stood on {roadmapReviewed}.</p>
        </div>
        <dl className="crisp-facts crisp-facts-light mt-8">
          <div><dt>Working in the live product</dt><dd>{core.map(({ name }) => name).join(", ")}.</dd></div>
          <div><dt>Not to rely on yet</dt><dd>{building.map(({ name, status }) => `${name} (${status.toLowerCase()})`).join(", ")}.</dd></div>
          <div><dt>No public results yet</dt><dd>We haven’t published a customer’s results, traffic or rankings. When a customer agrees to share theirs, it will be shown separately from this demo.</dd></div>
        </dl>
        <Link href="/roadmap" className="crisp-arrow-link mt-4">Read the full status</Link>
      </Section>
      <JourneyLinks page="/demo" routes={["product", "integrations", "pricing"]} />
      <FinalCtaBand heading="What would CRISP find for you?" body="Tell us what your business sells and what you want more of. We’ll reply about where CRISP could start." secondaryLabel="Compare two drafts" secondaryHref="/features/brand-profile#proof" />
    </>
  );
}
