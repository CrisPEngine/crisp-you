import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section, SectionHeader } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Brand Context & Brand Profile | CRISP",
  description:
    "Store voice, audience definitions, product facts and exclusion rules once in CRISP so every AI draft begins from accurate brand context in the pilot.",
  path: "/features/brand-profile",
});

const PROFILE_ELEMENTS = [
  {
    title: "Voice & tone constraints",
    body: "Specify how your organisation writes, whether plainspoken, technical, editorial or advisory, and which clichés or hype phrases must never appear.",
  },
  {
    title: "Audience & buyer context",
    body: "Capture who you are writing for, what decisions they face and the level of technical depth they expect.",
  },
  {
    title: "Services, offers & facts",
    body: "Anchor drafts to accurate descriptions of what you actually sell so AI does not invent features, warranties or outcomes.",
  },
  {
    title: "Explicit exclusion rules",
    body: "Define legal, commercial or brand boundaries (for example, no financial advice or unverified ROI claims) that apply across every brief.",
  },
] as const;

export default function BrandProfilePage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
          { name: "Brand profile", path: "/features/brand-profile" },
        ])}
      />

      <PageHero
        status="Pilot"
        aside={<ProductShot id="brand" eager />}
        heading="Teach CRISP your business once."
        body="Brand Brain holds what you sell, who you serve, how you sound and what you’ll never say. Recommendations and drafts both start from it."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Product", href: "/product" },
          { label: "Brand profile" },
        ]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: "cce_feature_cta_click",
        }}
        secondaryCta={{ label: "Compare two drafts", href: "/#proof" }}
      />

      <Section tone="snow">
        <SectionHeader
          heading="What Brand Brain holds."
        />

        <div className="mt-8 grid gap-x-16 md:grid-cols-2">
          {PROFILE_ELEMENTS.map((item) => (
            <article
              key={item.title}
              className="border-t border-[var(--color-mineral)] py-6"
            >
              <h3 className="crisp-h3 text-[#172522]">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#52655C]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-6 border-t border-[#D9DED5] pt-8 text-sm">
          <Link
            href="/features/content-queue"
            className="font-display font-semibold text-[#172522] underline underline-offset-4"
          >
            Next: Editorial review
          </Link>
          <Link
            href="/compare/chatgpt-vs-crisp-content-engine"
            className="font-display font-semibold text-[#52655C] underline underline-offset-4 hover:text-[#172522]"
          >
            Compare ChatGPT vs CRISP
          </Link>
        </div>
      </Section>

      <FinalCtaBand />
    </>
  );
}
