import Link from "next/link";
import type { LandingPageContent, LandingSection } from "@/content/landing-page";
import { site, cta } from "@/config/site";
import { PageHero } from "@/components/crisp/PageHero";
import { Section, SectionHeader } from "@/components/crisp/Section";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { PlatformText } from "./PlatformText";

function RenderSection({
  section,
  index,
}: {
  section: LandingSection;
  index: number;
}) {
  const tone = index % 2 === 0 ? "snow" : "alpine";

  if (section.type === "cards") {
    return (
      <Section tone={tone} borderTop>
        <SectionHeader heading={section.heading} body={section.body} />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {section.cards.map((card) => (
            <article
              key={card.title}
              className="border-t border-[var(--color-stone)] py-5"
            >
              <h3 className="font-display text-lg font-semibold text-[#172522]">
                <PlatformText>{card.title}</PlatformText>
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-[#52655C]">
                <PlatformText>{card.body}</PlatformText>
              </p>
            </article>
          ))}
        </div>
      </Section>
    );
  }

  if (section.type === "table") {
    return (
      <Section tone={tone} borderTop>
        <SectionHeader heading={section.heading} body={section.body} />
        <div role="region" aria-label={`${section.heading} table`} tabIndex={0} className="mt-8 overflow-x-auto border border-[#D9DED5]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#D9DED5] bg-[#172522] text-[#F5F4ED]">
                {section.table.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.08em]"
                  >
                    <PlatformText>{header}</PlatformText>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9DED5] bg-[#FFFFFF]">
              {section.table.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={
                        cellIdx === 0
                          ? "px-4 py-3.5 align-top font-display font-semibold text-[#172522]"
                          : "px-4 py-3.5 align-top text-[#52655C]"
                      }
                    >
                      <PlatformText>{cell}</PlatformText>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    );
  }

  if (section.type === "steps") {
    return (
      <Section tone={tone} borderTop>
        <SectionHeader heading={section.heading} body={section.body} />
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {section.steps.map((step, i) => (
            <li
              key={step.title}
              className="border-t border-[var(--color-stone)] py-5"
            >
              <span className="font-display text-xs font-bold tabular-nums text-[#52655C]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#172522]">
                <PlatformText>{step.title}</PlatformText>
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#52655C]">
                <PlatformText>{step.body}</PlatformText>
              </p>
            </li>
          ))}
        </ol>
      </Section>
    );
  }

  if (section.type === "ideaOutputs") {
    return (
      <Section tone={tone} borderTop>
        <SectionHeader heading={section.heading} body={section.body} />
        <div className="mt-8 rounded-[2px] border border-[#172522] bg-[#FFFFFF] p-6">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.1em] text-[#52655C]">
            Core topic
          </p>
          <p className="mt-1 font-display text-lg font-semibold text-[#172522]">
            <PlatformText>{section.module.core}</PlatformText>
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {section.module.outputs.map((out) => (
              <div
                key={`${out.channel}-${out.format}`}
                className="border border-[#D9DED5] bg-[#F5F4ED] p-4"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#172522]">
                  <PlatformText>{out.channel}</PlatformText>
                </p>
                <p className="mt-1 text-sm text-[#52655C]">
                  <PlatformText>{out.format}</PlatformText>
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    );
  }

  return null;
}

export function MarketingLandingLayout({ page }: { page: LandingPageContent }) {
  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        status="Pilot"
        statusLabel="CRISP Pilot"
        heading={page.headline}
        body={page.heroCopy}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: page.eyebrow },
        ]}
        primaryCta={{
          label: cta.primary,
          href: site.requestAccessHref,
          event: page.primaryCtaEvent,
        }}
        secondaryCta={{ label: "See side-by-side proof", href: "/#proof" }}
      />

      <div className="border-b border-[#D9DED5] bg-[#FFFFFF] py-3">
        <div className="crisp-container flex flex-wrap items-center justify-between gap-2 text-xs text-[#52655C]">
          <span>
            CRISP offers pilot access. See current destination availability on{" "}
            <Link
              href="/integrations"
              className="font-bold text-[#172522] underline underline-offset-2"
            >
              Integrations
            </Link>
            .
          </span>
        </div>
      </div>

      {page.sections.map((section, idx) => (
        <RenderSection key={`${section.heading}-${idx}`} section={section} index={idx} />
      ))}

      {page.faq && page.faq.length > 0 ? (
        <Section tone="alpine" borderTop>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader
                eyebrow="FAQ"
                heading="Frequently asked questions."
              />
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={page.faq} />
            </div>
          </div>
        </Section>
      ) : null}

      {page.relatedLinks && page.relatedLinks.length > 0 ? (
        <Section tone="snow" borderTop compact>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#52655C]">
            Related pages
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {page.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-10 items-center rounded-[4px] border border-[#D9DED5] bg-[#F5F4ED] px-4 py-2 font-display text-sm font-semibold text-[#172522] transition-colors hover:border-[#172522]"
              >
                {link.label} &rarr;
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <FinalCtaBand
        heading={page.finalCtaHeading}
        body={page.finalCtaCopy}
      />
    </>
  );
}
