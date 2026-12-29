import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { createMetadata } from "@/lib/metadata";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { StackArchitecture } from "@/components/crisp/StackArchitecture";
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
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Integrations" }]} heading="No new website. No new CMS." body="Keep your website, your CMS and your way of approving work. CRISP adds the part in between: what to do next, why, and the preparation to get it done." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See a CMS draft arrive", href: "/demo#deliver" }} />
      <StackArchitecture page="/integrations" heading="Where CRISP sits in your stack." />
      <Section tone="alpine">
        <div className="grid gap-8 md:grid-cols-[.7fr_1.3fr] md:gap-16">
          <h2 className="crisp-h2">What each status means.</h2>
          <dl className="crisp-editorial-list">
            <div className="border-t border-[var(--color-line)] py-5"><dt className="crisp-h3">Payload CMS, in pilot</dt><dd className="mt-2 max-w-[60ch] text-[var(--color-muted)]">Pilot teams can send an approved revision to Payload as a draft, using a connection scoped to that destination. CRISP records that it was sent. An editor publishes it from Payload.</dd></div>
            <div className="border-t border-[var(--color-line)] py-5"><dt className="crisp-h3">WordPress and Webflow, planned</dt><dd className="mt-2 max-w-[60ch] text-[var(--color-muted)]">Neither connector is available. Each will be tested on its own before we call it a pilot, and we won’t give a date until then.</dd></div>
            <div className="border-t border-[var(--color-line)] py-5"><dt className="crisp-h3">MCP connection, in pilot</dt><dd className="mt-2 max-w-[60ch] text-[var(--color-muted)]">Lets an approved assistant work with your CRISP workspace inside the permissions you agree. We confirm the current scope with each pilot team.</dd></div>
            <div className="border-y border-[var(--color-line)] py-5"><dt className="crisp-h3">Something else</dt><dd className="mt-2 max-w-[60ch] text-[var(--color-muted)]">You can evaluate everything up to approval without a connector. Tell us what you use when you request access.</dd></div>
          </dl>
        </div>
      </Section>
      <JourneyLinks page="/integrations" routes={["demo", "trust", "pricing"]} />
      <FinalCtaBand heading="Tell us what you already use." body="We’ll say what connects today, what doesn’t yet, and whether the pilot is still worth your time." />
    </>
  );
}
