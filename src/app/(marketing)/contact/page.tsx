import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { RequestAccessForm } from "@/components/crisp/RequestAccessForm";
import { accessDeliveryEnabled } from "@/lib/access-request";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({ title: "Contact | CRISP", description: "Contact CRISP about the editorial pilot, your publishing workflow or an existing account.", path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} heading="Let’s talk about your workflow." body="Tell us what your team makes and where the work gets stuck. We’ll discuss whether the CRISP pilot fits." />
      <Section tone="alpine" compact>
        <div className="grid gap-10 md:grid-cols-[1.25fr_.75fr] md:gap-16">
          <RequestAccessForm serverDelivery={accessDeliveryEnabled()} />
          <div className="space-y-7">
            <div><h2 className="crisp-h3">Already using CRISP?</h2><Link href="/login" className="crisp-arrow-link">Go to sign in ↗</Link></div>
            <div><h2 className="crisp-h3">Privacy and legal</h2><a className="crisp-arrow-link break-all" href="mailto:privacy@abl.international">privacy@abl.international</a><br /><a className="crisp-arrow-link break-all" href="mailto:legal@abl.international">legal@abl.international</a></div>
          </div>
        </div>
      </Section>
      <JourneyLinks page="/contact" routes={["demo", "pricing"]} />
    </>
  );
}
