import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section, SectionHeader } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

const staticMetadata = createMetadata({
  title: "About CRISP | Intelligence. Orchestrated.",
  description:
    "CRISP is a marketing intelligence and editorial orchestration platform created by CrisP Digital (ABL International FZE) to help teams produce brand-led, human-reviewed content.",
  path: "/about",
});

const PRINCIPLES = [
  {
    title: "Brand context before generation",
    body: "Generic prompts produce interchangeable copy. CRISP begins with structured brand knowledge — voice, audience, offers and explicit exclusions — so drafts reflect the organisation behind them.",
  },
  {
    title: "Human judgement stays in charge",
    body: "AI assists preparation; editors own approval. Exact-revision signoff and draft-only CMS handoff keep accountability with your team.",
  },
  {
    title: "Compatible with your existing stack",
    body: "SMEs and marketing teams should not have to replatform their website to orchestrate AI workflows. CRISP is built to fit alongside the CMS and channels you already run.",
  },
  {
    title: "Evidence before hype",
    body: "We label Pilot and Planned capabilities openly and avoid fabricated customer outcomes, premature integration promises or opaque automation.",
  },
] as const;

export async function generateMetadata() {
  const document = await getPublishedPage("/about");
  return document ? managedMetadata(document, "/about") : staticMetadata;
}

export default async function AboutPage() {
  const document = await getPublishedPage("/about");
  if (document) return <ManagedPage document={document} label="About" />;
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <PageHero
        eyebrow="About CRISP"
        heading="Clarity at every altitude."
        body="CRISP began as the CRISP Content Engine and is evolving into a broader marketing intelligence and orchestration platform — built for teams that want brand fidelity and human control without enterprise replatforming."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: "hero_cta_click",
        }}
        secondaryCta={{ label: "Explore the product", href: "/product" }}
      />

      <Section tone="snow">
        <SectionHeader
          eyebrow="Operating philosophy"
          heading="Intelligence. Orchestrated."
          body={`CRISP is created and developed by ${site.creator} trading as ${site.legalName}, registered in Dubai, United Arab Emirates.`}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PRINCIPLES.map((item) => (
            <article
              key={item.title}
              className="rounded-[2px] border border-[#D9DED5] bg-[#F5F4ED] p-6"
            >
              <h3 className="crisp-h3 text-[#172522]">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#52655C]">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <JourneyLinks page="/about" routes={["demo", "product"]} />
      <FinalCtaBand
        secondaryLabel="Read trust & governance"
        secondaryHref="/trust"
      />
    </>
  );
}
