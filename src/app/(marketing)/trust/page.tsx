import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Trust | CRISP", description: "What CRISP can do on its own, what always needs a person, and how approval, permissions and your data are handled.", path: "/trust" });

const duties = [
  { title: "CRISP prepares", tone: "bg-[var(--color-alpine)] p-6 sm:p-8", items: ["Recommendations, with their evidence", "Research and drafts", "Checks before review", "Answers about work in progress"] },
  { title: "A person decides", tone: "bg-[var(--color-summit)] p-6 sm:p-8", items: ["Which opportunities to pursue", "Which sources to accept", "Whether an exact revision is approved", "When work is published"] },
  { title: "CRISP doesn’t", tone: "bg-[var(--color-mineral)] p-6 text-[var(--color-alpine)] sm:p-8", items: ["Publish to your live website", "Carry an approval over to edited work", "Present inferred demand as measured", "Promise rankings, traffic or revenue"] },
] as const;

const practice = [
  ["Approval belongs to one version", "A reviewer signs off a numbered revision. If anything changes afterwards, the approval no longer applies and the work needs review again."],
  ["Delivery is limited to drafts", "In the Payload pilot, the connection is scoped to one destination and creates a draft there. Publishing is a separate action in your CMS."],
  ["Connections have defined permissions", "The MCP connection is in pilot and works within the permissions you agree. Ask us for the current scope before you rely on it."],
  ["Analytics on this website are your choice", "Optional analytics stay off until you accept them. Change your mind from Cookie preferences on any page."],
] as const;

export async function generateMetadata() {
  const document = await getPublishedPage("/trust");
  return document ? managedMetadata(document, "/trust") : staticMetadata;
}

export default async function TrustPage() {
  const document = await getPublishedPage("/trust");
  if (document) return <ManagedPage document={document} label="Trust" />;
  return (
    <>
      <PageHero tone="mineral" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Trust" }]} heading="Move faster without losing control." body="CRISP does the preparation. Your team keeps the decisions, and every one of them is attached to a person and an exact version of the work." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See the review step", href: "/demo#approve" }} aside={<div className="crisp-on-dark"><ProductShot id="review" eager /></div>} />
      <Section tone="snow">
        <h2 className="crisp-h2">Who decides what.</h2>
        <div className="mt-8 grid lg:grid-cols-3">
          {duties.map(({ title, items, tone }) => (
            <div key={title} className={tone}>
              <h3 className="crisp-h3">{title}</h3>
              <ul className="mt-4">{items.map((item) => <li key={item} className="border-t border-current/25 py-3">{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="alpine">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <h2 className="crisp-h2 max-w-[14ch]">How that works in practice.</h2>
          <dl className="crisp-editorial-list">
            {practice.map(([title, detail]) => <div key={title} className="border-t border-[var(--color-line)] py-5"><dt className="crisp-h3">{title}</dt><dd className="mt-2 max-w-[60ch] text-[var(--color-muted)]">{detail}</dd></div>)}
          </dl>
        </div>
      </Section>
      <Section tone="snow" compact>
        <div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-16">
          <div><h2 className="crisp-h2">Policies and contacts.</h2><p className="mt-4">CRISP is made by {site.creator}, trading as {site.legalName}.</p></div>
          <ul className="crisp-editorial-list">
            {[["Privacy Policy", "How we handle personal data", "/privacy"], ["Cookies Policy", "Website storage and analytics choices", "/cookies"], ["Terms of Service", "Terms for using CRISP", "/terms"], ["Contact", "Send a privacy, legal or access enquiry", "/contact"]].map(([label, text, href]) => <li key={href}><Link href={href} className="crisp-editorial-link"><span><strong>{label}</strong><span>{text}</span></span><span aria-hidden="true">↗</span></Link></li>)}
          </ul>
        </div>
      </Section>
      <JourneyLinks page="/trust" routes={["demo", "pricing"]} />
      <FinalCtaBand heading="Ask us the hard questions." body="Tell us how your team approves work today and what you’d need to see. We’ll answer by email." />
    </>
  );
}
