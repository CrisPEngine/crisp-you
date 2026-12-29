import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section, SectionHeader } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Solutions & Use Cases | CRISP",
  description:
    "How founders, consultants, lean marketing teams and agencies use CRISP to move from ad-hoc AI prompting to brand-led, reviewable content workflows.",
  path: "/use-cases",
});

const USE_CASES = [
  {
    title: "Founders & SMEs",
    href: "/use-cases/founders",
    summary:
      "Turn founder expertise and company positioning into repeatable, brand-aligned drafts without spending hours re-prompting generic tools.",
    focus: "Consistent brand voice, practical editorial cadence, human signoff.",
  },
  {
    title: "Consultants & Advisors",
    href: "/use-cases/consultants",
    summary:
      "Maintain careful, accurate, domain-specific tone where exaggerated AI claims or off-brand phrasing would damage client trust.",
    focus: "Strict exclusion rules, factual restraint, review-first drafting.",
  },
  {
    title: "Lean Marketing Teams",
    href: "/use-cases/lean-teams",
    summary:
      "Replace scattered chat threads and manual CMS copy-paste with a single shared queue connecting brand context, review and draft handoff.",
    focus: "Shared brand context, exact-revision approval, draft-only CMS transfer.",
  },
  {
    title: "Agencies",
    href: "/use-cases/agencies",
    summary:
      "Evaluate structured client context and explicit human approval gates before drafts ever reach a client's publishing environment.",
    focus: "Brand discipline, clear approval boundaries, scoped evaluation.",
  },
] as const;

export default function UseCasesPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Use cases", path: "/use-cases" },
        ])}
      />

      <PageHero
        eyebrow="Solutions"
        heading="Brand-led work for the team you have."
        body="From solo founders to lean marketing teams and agencies, CRISP brings brand context, human review and controlled CMS handoff into one practical workflow."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: "hero_cta_click",
        }}
        secondaryCta={{ label: "See the proof", href: "/#proof" }}
      />

      <Section tone="snow">
        <SectionHeader
          eyebrow="By team profile"
          heading="Find your workflow"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {USE_CASES.map((item) => (
            <article
              key={item.href}
              className="flex flex-col justify-between border-t border-[#929C91] p-6"
            >
              <div>
                <h3 className="crisp-h3 text-[#172522]">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#52655C]">
                  {item.summary}
                </p>
                <p className="mt-4 border-t border-[#D9DED5] pt-4 text-xs leading-5 text-[#172522]">
                  <strong className="font-bold">Primary focus:</strong>{" "}
                  {item.focus}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={item.href}
                  className="font-display text-sm font-semibold text-[#172522] underline underline-offset-4 hover:text-[#52655C]"
                >
                  Read {item.title.toLowerCase()} guide &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <JourneyLinks page="/use-cases" routes={["demo", "product", "pricing"]} />
      <FinalCtaBand
        secondaryLabel="View integrations"
        secondaryHref="/integrations"
      />
    </>
  );
}
