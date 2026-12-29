import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { PageViewTracker } from "@/components/crisp/PageViewTracker";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Integrations | CRISP", description: "See CRISP’s pilot Payload draft handoff and planned Webflow and WordPress connectors.", path: "/integrations" });

export async function generateMetadata() {
  const document = await getPublishedPage("/integrations");
  return document ? managedMetadata(document, "/integrations") : staticMetadata;
}

export default async function IntegrationsPage() {
  const document = await getPublishedPage("/integrations");
  if (document) return <ManagedPage document={document} label="Integrations" />;
  return (
    <>
      <PageViewTracker event="integration_detail_view" props={{ page: "/integrations" }} />
      <PageHero tone="mineral" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Integrations" }]} heading="A draft in the right place." body="Connect editorial preparation to the systems your team already uses. The Payload pilot is designed to send a human-reviewed revision into your CMS as a draft." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See the handoff", href: "/#workflow" }} />
      <Section tone="snow">
        <div className="grid gap-8 md:grid-cols-[.85fr_1.15fr] md:gap-16">
          <h2 className="crisp-h2">Destinations and availability</h2>
          <ul className="crisp-editorial-list">
            {[
              ["Payload CMS", "Pilot", "Evaluate draft delivery with an approved revision and a scoped destination connection."],
              ["Webflow", "Planned", "Connector availability depends on independent draft delivery verification."],
              ["WordPress", "Planned", "Connector availability depends on independent draft delivery verification."],
            ].map(([name, status, detail]) => <li key={name} className="py-5"><div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="crisp-h3">{name}</h3><p className="text-sm font-bold">{status}</p></div><p className="mt-2 text-[var(--color-muted)]">{detail}</p></li>)}
          </ul>
        </div>
      </Section>
      <Section tone="alpine" borderTop compact>
        <h2 className="crisp-h2">Your CMS controls publication.</h2>
        <p className="crisp-body mt-4 max-w-[56ch]">The pilot separates review, draft delivery and publication. Your editor approves the revision, the destination receives a draft, and an authorised publisher decides when it goes live.</p>
        <Link href="/trust" className="crisp-arrow-link mt-3">See editorial controls ↗</Link>
      </Section>
      <JourneyLinks page="/integrations" routes={["demo", "trust", "pricing"]} />
      <FinalCtaBand heading="Tell us which CMS your team uses." body="We’ll discuss the destination, the workflow and the scope of the pilot." />
    </>
  );
}
