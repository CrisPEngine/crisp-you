import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { CommercialHero } from "@/components/crisp/CommercialHomepage";
import { AscentJourney } from "@/components/crisp/immersive-ascent/AscentJourney";
import { CrispButton } from "@/components/crisp/Button";
import { BrandProofComparison } from "@/components/crisp/BrandProofComparison";
import { ControlledHandoff } from "@/components/crisp/ControlledHandoff";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { ProductMedia } from "@/components/crisp/ProductMedia";
import { WorkflowWalkthrough } from "@/components/crisp/WorkflowWalkthrough";
import { getBlogPost } from "@/content/blog";

export const metadata = createMetadata({
  title: "CRISP | Intelligence. Orchestrated.",
  description: "The intelligence layer for modern marketing. Explore the CRISP editorial pilot for brand-led drafting, human review and controlled CMS handoff.",
  path: "/",
});

const audiences = [
  ["Founders and SMEs", "Give every draft a consistent starting point, even when marketing is one of many jobs.", "/use-cases/founders"],
  ["Marketing teams", "Give writers and reviewers one workflow from brief through sign-off.", "/use-cases/lean-teams"],
  ["Agencies and consultants", "Carry the client’s voice, audience and approved facts into the brief and review.", "/use-cases/agencies"],
  ["Larger organisations", "Evaluate how editorial approval and draft delivery fit your existing controls.", "/trust"],
] as const;

const featuredInsights = [
  "ai-content-with-brand-voice",
  "content-workflow-for-consultants",
  "how-to-stay-consistent-on-linkedin",
].flatMap((slug) => {
  const post = getBlogPost(slug);
  return post ? [post] : [];
});

const faq: readonly FaqItem[] = [
  { question: "How is CRISP different from a general-purpose AI tool?", answer: "A chat tool responds to a prompt. CRISP’s editorial pilot brings the brand brief, research and human review into the same workflow, with a separate step for sending a reviewed draft to a supported destination." },
  { question: "Which CMS can I use?", answer: "Payload CMS draft handoff is a pilot capability. Webflow and WordPress connectors are planned. You can evaluate brand context, drafting and review with the team before discussing a destination." },
  { question: "Who publishes the work?", answer: "Your team decides when a draft is ready. Publishing is a separate action handled in your CMS by an authorised editor." },
  { question: "How do I get access?", answer: "Use Request access to email the CRISP team about your workflow and discuss pilot fit, availability and terms." },
];

export default function HomePage() {
  return (
    <>
      <PageViewTracker event="landing_view" props={{ page: "/" }} />
      <StructuredData data={[organizationSchema(), websiteSchema(), softwareApplicationSchema(), faqPageSchema(faq)]} />
      <CommercialHero />
      <ProductMedia slot="intro" />
      <WorkflowWalkthrough page="/" />
      <BrandProofComparison />
      <AscentJourney />
      <ControlledHandoff />
      <Section id="solutions" tone="alpine" borderTop>
        <div className="grid gap-6">
          <div>
            <h2 className="crisp-h2">Where CRISP fits.</h2>
          </div>
          <ul className="crisp-editorial-list md:grid md:grid-cols-2 md:gap-x-12">
            {audiences.map(([who, detail, href]) => (
              <li key={href}>
                <Link href={href} className="crisp-editorial-link">
                  <span><strong>{who}</strong><span>{detail}</span></span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="governance" tone="snow" borderTop compact>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="crisp-h2">Your team decides what goes live.</h2>
            <p className="crisp-body mt-3 max-w-[54ch] text-[var(--color-muted)]">An editor approves the revision. Payload receives it as a draft in the pilot, and an authorised editor decides when to publish.</p>
          </div>
          <Link href="/trust" className="crisp-arrow-link">Explore controls and governance <span aria-hidden="true">↗</span></Link>
        </div>
      </Section>
      <Section id="featured-insights" tone="alpine" borderTop compact>
        <div className="grid gap-5 md:grid-cols-[.7fr_1.3fr] md:gap-12">
          <div>
            <h2 className="crisp-h2">Insights.</h2>
            <Link href="/blog" className="crisp-arrow-link mt-4">Browse all insights <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="crisp-editorial-list">
            {featuredInsights.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="crisp-editorial-link">
                  <span><strong>{post.title}</strong></span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section id="pilot-access" tone="snow" borderTop compact className="scroll-mt-20">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="crisp-h2">Pilot access and pricing.</h2>
            <p className="crisp-body mt-4 max-w-[34ch] text-[var(--color-muted)]">Tell us about your editorial workflow and destination. The CRISP team can discuss pilot fit, availability and terms.</p>
            <CrispButton href="/pricing" variant="secondary" className="mt-5" event="pricing_intent" eventProps={{ location: "home_pilot_access" }}>View pilot access details <span aria-hidden="true">↗</span></CrispButton>
          </div>
          <FaqAccordion items={faq} />
        </div>
      </Section>
      <FinalCtaBand heading="Bring your own brief." body="Tell us what your team needs to produce, who reviews it and where it goes. We’ll discuss where the CRISP pilot fits." secondaryLabel="Revisit the demo" secondaryHref="/demo" />
    </>
  );
}
