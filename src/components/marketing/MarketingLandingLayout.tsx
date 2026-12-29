import Link from "next/link";
import type { LandingPageContent, LandingSection } from "@/content/landing-page";
import type { ShotId } from "@/content/northline";
import { site, cta } from "@/config/site";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FaqAccordion } from "@/components/crisp/FaqAccordion";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { ProductShot } from "@/components/crisp/product/ProductShot";

/** The product view that makes each page's own point. */
const pageShots: Record<string, ShotId> = {
  "/use-cases/founders": "signals",
  "/use-cases/lean-teams": "inbox",
  "/use-cases/consultants": "review",
  "/use-cases/agencies": "brand",
  "/features/linkedin-content-system": "article",
};

function RenderSection({ section, index }: { section: LandingSection; index: number }) {
  const tone = index % 2 === 0 ? "snow" : "alpine";
  const intro = (
    <>
      <h2 className="crisp-h2 max-w-[18ch]">{section.heading}</h2>
      {section.body ? <p className="crisp-body mt-4 max-w-[52ch] text-[var(--color-muted)]">{section.body}</p> : null}
    </>
  );

  if (section.type === "cards") {
    return (
      <Section tone={tone}>
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <div>{intro}</div>
          <dl className="crisp-editorial-list">
            {section.cards.map((card) => (
              <div key={card.title} className="border-t border-[var(--color-line)] py-5">
                <dt className="crisp-h3">{card.title}</dt>
                <dd className="mt-2 max-w-[60ch] text-[var(--color-muted)]">{card.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    );
  }

  if (section.type === "example") {
    return (
      <Section tone={tone}>
        {intro}
        <div className="crisp-example mt-8">
          <div>
            <h3>{section.business}</h3>
            <p className="idea mt-3">{section.idea}</p>
          </div>
          <div>
            <h3>Why CRISP would suggest it</h3>
            <ul>{section.because.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>What it would prepare</h3>
            <ul>{section.prepares.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="decide"><strong>Your decision</strong><span>{section.decision}</span></div>
        </div>
        <p className="mt-3 text-sm text-[var(--color-muted)]">Illustrative example. The business is fictional.</p>
      </Section>
    );
  }

  if (section.type === "steps") {
    return (
      <Section tone={tone}>
        {intro}
        <ol className="crisp-sequence mt-8">
          {section.steps.map((step) => (
            <li key={step.title}>
              <h3 className="crisp-h3">{step.title}</h3>
              <p className="mt-2 max-w-[46ch] text-[var(--color-muted)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
    );
  }

  const { headers, rows } = section.table;
  return (
    <Section tone={tone}>
      {intro}
      <div className="crisp-versus mt-8" role="table" aria-label={section.heading} data-columns={headers.length}>
        <div role="row">{headers.map((header, i) => <span role="columnheader" key={i}>{header || <span className="sr-only">Topic</span>}</span>)}</div>
        {rows.map((row) => (
          <div role="row" key={row[0]}>
            {row.map((cell, i) => <span role={i === 0 ? "rowheader" : "cell"} key={i}>{i > 0 && headers.length > 2 ? <b aria-hidden="true">{headers[i]}</b> : null}{cell}</span>)}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function MarketingLandingLayout({ page }: { page: LandingPageContent }) {
  const shot = pageShots[page.path];
  return (
    <>
      <PageHero
        aside={shot ? <ProductShot id={shot} eager /> : undefined}
        heading={page.headline}
        body={page.heroCopy}
        breadcrumbs={[{ label: "Home", href: "/" }, page.parent, { label: page.crumb }]}
        primaryCta={{ label: cta.primary, href: site.requestAccessHref, event: "hero_cta_click" }}
        secondaryCta={{ label: "See CRISP in action", href: "/demo" }}
      />

      {page.sections.map((section, index) => <RenderSection key={section.heading} section={section} index={index} />)}

      {page.faq?.length ? (
        <Section tone={page.sections.length % 2 === 0 ? "snow" : "alpine"}>
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
            <h2 className="crisp-h2 max-w-[12ch]">Before you ask.</h2>
            <FaqAccordion items={page.faq} />
          </div>
        </Section>
      ) : null}

      <Section tone={page.sections.length % 2 === 0 ? "alpine" : "snow"} compact>
        <nav aria-label="Related pages" className="flex flex-wrap gap-x-10 gap-y-1">
          {page.relatedLinks.map((link) => <Link key={link.href} href={link.href} className="crisp-arrow-link">{link.label}</Link>)}
        </nav>
      </Section>

      <FinalCtaBand heading={page.finalCtaHeading} body={page.finalCtaCopy} />
    </>
  );
}
