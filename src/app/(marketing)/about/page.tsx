import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

const staticMetadata = createMetadata({
  title: "About CRISP | Intelligence. Orchestrated.",
  description:
    "CRISP is a marketing intelligence and orchestration platform created by CrisP Digital (ABL International FZE) for businesses that want direction, not just more content.",
  path: "/about",
});

const PRINCIPLES = [
  { title: "Know the business first", body: "Good marketing starts with what a business sells, who it serves and what it won’t say. CRISP asks for that before it recommends anything." },
  { title: "Show the reasoning", body: "A recommendation should explain itself. If demand is inferred rather than measured, we say so." },
  { title: "Leave decisions with people", body: "AI is good at preparation. Approval belongs to someone with a name, and it applies to the exact version they read." },
  { title: "Say what isn’t ready", body: "We mark what’s in pilot and what’s planned. We don’t publish customer results we don’t have." },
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
        heading="Clarity at every altitude."
        body="CRISP began as the CRISP Content Engine and is evolving into a broader marketing intelligence and orchestration platform. It’s for businesses that want to know what to do next, and stay in charge of doing it."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: "hero_cta_click",
        }}
        secondaryCta={{ label: "Explore the product", href: "/product" }}
        photo={{ src: "/brand/imagery/ascent/sequence/summit-wide.webp", position: "40% 50%" }}
      />

      <Section tone="snow">
        <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className="crisp-h2 max-w-[12ch]">What we believe.</h2>
            <p className="crisp-body mt-5 max-w-[40ch] text-[var(--color-muted)]">{`CRISP is created and developed by ${site.creator}, trading as ${site.legalName}, registered in Dubai, United Arab Emirates.`}</p>
          </div>
          <dl className="crisp-editorial-list">
            {PRINCIPLES.map((item) => <div key={item.title} className="border-t border-[var(--color-line)] py-6"><dt className="crisp-h3">{item.title}</dt><dd className="mt-2 max-w-[56ch] text-[var(--color-muted)]">{item.body}</dd></div>)}
          </dl>
        </div>
      </Section>

      <JourneyLinks page="/about" routes={["demo", "product"]} />
      <FinalCtaBand />
    </>
  );
}
