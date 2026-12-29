import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Trust | CRISP", description: "Read about editorial review, draft delivery, analytics choices and CRISP’s published policies.", path: "/trust" });

export async function generateMetadata() {
  const document = await getPublishedPage("/trust");
  return document ? managedMetadata(document, "/trust") : staticMetadata;
}

export default async function TrustPage() {
  const document = await getPublishedPage("/trust");
  if (document) return <ManagedPage document={document} label="Trust" />;
  return (
    <>
      <PageHero tone="mineral" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trust" }]} heading="Keep editorial decisions with your team." body="The CRISP pilot separates preparing an article, approving a revision and publishing it. Each step has a clear owner." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "Read the Privacy Policy", href: "/privacy" }} />
      <Section tone="snow">
        <div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-16">
          <h2 className="crisp-h2">How the pilot handles approval.</h2>
          <ol className="crisp-editorial-list">
            {[
              ["Review the revision", "Human sign-off applies to a particular version. Changes after review require fresh approval before handoff."],
              ["Deliver a draft", "The Payload pilot scopes the destination to draft delivery. Publication is a separate decision in the CMS."],
              ["Control optional analytics", "Website analytics are optional. Open Cookie preferences from any page to change your choice."],
            ].map(([title, detail]) => <li key={title} className="py-5"><h3 className="crisp-h3">{title}</h3><p className="mt-2 text-[var(--color-muted)]">{detail}</p></li>)}
          </ol>
        </div>
      </Section>
      <Section tone="alpine" borderTop compact>
        <div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-16">
          <div><h2 className="crisp-h2">Policies and contacts.</h2><p className="mt-4">CRISP is made by {site.creator}, trading as {site.legalName}.</p></div>
          <ul className="crisp-editorial-list">
            {[["Privacy Policy", "How we handle personal data", "/privacy"], ["Cookies Policy", "Website storage and analytics choices", "/cookies"], ["Terms of Service", "Terms for using CRISP", "/terms"], ["Contact", "Send a privacy, legal or access enquiry", "/contact"]].map(([label, text, href]) => <li key={href}><Link href={href} className="crisp-editorial-link"><span><strong>{label}</strong><span>{text}</span></span><span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </div>
      </Section>
      <JourneyLinks page="/trust" routes={["demo", "pricing"]} />
      <FinalCtaBand heading="Talk to us about your editorial requirements." secondaryHref="/integrations" secondaryLabel="Explore integrations" />
    </>
  );
}
