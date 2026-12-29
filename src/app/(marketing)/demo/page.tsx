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
  description: "Follow one marketing opportunity through CRISP: what the business knows, what to do next and why, the finished draft, a person’s approval and the result.",
  path: "/demo",
});

const questions = [
  ["“What’s waiting for me?”", "The decisions only a person can make, with the piece of work each one belongs to."],
  ["“Why is this one held up?”", "The reason recorded in your workspace, such as a correction an editor asked for."],
  ["“What happened to it?”", "Whether it was approved, sent to the CMS or is still a draft."],
] as const;

export default function DemoPage() {
  return (
    <>
      <PageViewTracker event="demo_view" props={{ page: "/demo" }} />
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Demo" }]}
        heading="See CRISP in action."
        body="Northline Interiors renovates homes and wants more kitchen enquiries. Follow how CRISP would find an opportunity, prepare the work and leave the decisions to Northline’s team."
        primaryCta={{ label: "Request access", href: site.requestAccessHref, event: "hero_cta_click" }}
        secondaryCta={{ label: "Start with the opportunity", href: "#find" }} />
      <ProductMedia slot="walkthrough" />
      <JourneyRecord />
      <Section id="inbox" tone="alpine">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="crisp-h2 max-w-[14ch]">Ask what’s going on.</h2>
            <p className="crisp-body mt-4 max-w-[44ch]">The Inbox answers questions about work in progress from your workspace’s own records, and you can follow up without starting again.</p>
            <p className="mt-4 max-w-[44ch] text-[var(--color-muted)]">It’s read-only. It can’t write content, approve a revision or publish. It’s part of the pilot.</p>
          </div>
          <dl className="crisp-editorial-list">
            {questions.map(([question, answer]) => <div key={question} className="border-t border-[var(--color-line)] py-5"><dt className="crisp-h3">{question}</dt><dd className="mt-2 max-w-[54ch] text-[var(--color-muted)]">{answer}</dd></div>)}
          </dl>
        </div>
      </Section>
      <FirstPartyRecord />
      <JourneyLinks page="/demo" routes={["product", "trust", "pricing"]} />
      <FinalCtaBand body="Tell us what your business sells and what you want more of. We’ll reply about where CRISP could start." secondaryLabel="Compare two drafts" secondaryHref="/#proof" />
    </>
  );
}
