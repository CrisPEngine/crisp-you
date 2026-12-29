import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { faqPageSchema, organizationSchema, softwareApplicationSchema, websiteSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { AscentEditorial, CommercialHero, ProductShowcase } from "@/components/crisp/CommercialHomepage";
import { BrandProofComparison } from "@/components/crisp/BrandProofComparison";
import { ControlledHandoff } from "@/components/crisp/ControlledHandoff";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion, type FaqItem } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";

export const metadata = createMetadata({
  title: "CRISP | Intelligence. Orchestrated.",
  description: "Put your brand’s intelligence to work. Explore the CRISP pilot for brand-led research, editorial review and controlled CMS draft handoff.",
  path: "/",
});

const audiences = [
  ["Founders and SMEs", "Give every draft a consistent starting point, even when marketing is one of many jobs.", "/use-cases/founders"],
  ["Marketing teams", "Give writers and reviewers one workflow from brief through sign-off.", "/use-cases/lean-teams"],
  ["Agencies and consultants", "Carry the client’s voice, audience and approved facts into the brief and review.", "/use-cases/agencies"],
  ["Larger organisations", "Evaluate how editorial approval and draft delivery fit your existing controls.", "/trust"],
] as const;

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
      <BrandProofComparison />
      <ProductShowcase />
      <AscentEditorial />
      <ControlledHandoff />
      <Section tone="alpine">
        <div className="grid gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="crisp-h2 max-w-[15ch]">Good work starts with what your business knows.</h2>
            <p className="crisp-body mt-5 max-w-[40ch] text-[var(--color-muted)]">Editorial work is the first CRISP workflow. Our broader direction is to connect the knowledge teams rely on with the work they do and the tools they already use.</p>
          </div>
          <ul className="crisp-editorial-list">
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
      <Section tone="snow" borderTop compact>
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="crisp-h2">Pilot access and pricing.</h2>
            <p className="crisp-body mt-4 max-w-[34ch] text-[var(--color-muted)]">Tell us about your editorial workflow and destination. The CRISP team can discuss pilot fit, availability and terms.</p>
            <Link href="/pricing" className="crisp-arrow-link mt-5">View pilot access details <span aria-hidden="true">↗</span></Link>
          </div>
          <FaqAccordion items={faq} />
        </div>
      </Section>
      <FinalCtaBand heading="Bring your own brief." body="Tell us what your team needs to produce, who reviews it and where it goes. We’ll discuss where the CRISP pilot fits." secondaryLabel="Explore the product" />
    </>
  );
}
