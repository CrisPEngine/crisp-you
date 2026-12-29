import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { RequestAccessForm } from "@/components/crisp/RequestAccessForm";
import { isHostedPreview } from "@/config/deployment";
import { accessDeliveryEnabled } from "@/lib/access-request";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({ title: "Request access | CRISP", description: "Request CRISP pilot access, ask whether it fits your business or get help with an existing account.", path: "/contact" });

const next = [
  ["We read it", "Your request goes to the CRISP team, not a mailing list."],
  ["We reply by email", "We’ll ask a few questions, or tell you honestly if the pilot isn’t right for you yet."],
  ["You decide", "Scope and terms come before any commitment."],
] as const;

export default function ContactPage() {
  const delivery = accessDeliveryEnabled();
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request access" }]} heading="Find your next marketing opportunity." body="Tell us what your business sells and what you want more of. We’ll reply about whether the CRISP pilot fits." />
      <Section tone="alpine" compact>
        <div className="grid gap-10 md:grid-cols-[1.25fr_.75fr] md:gap-16">
          <RequestAccessForm serverDelivery={delivery} preview={isHostedPreview() || process.env.VERCEL_ENV !== "production"} />
          <div>
            <h2 className="crisp-h3">What happens next</h2>
            <ol className="mt-4">
              {next.map(([title, detail]) => <li key={title} className="border-t border-[var(--color-line)] py-3"><strong className="font-display text-lg font-semibold">{title}</strong><p className="mt-1 text-[var(--color-muted)]">{detail}</p></li>)}
            </ol>
            <h2 className="crisp-h3 mt-8">Already using CRISP?</h2>
            <p className="mt-2 text-[var(--color-muted)]">You don’t need to request access again.</p>
            <Link href="/login" className="crisp-arrow-link">Sign in</Link>
            <h2 className="crisp-h3 mt-6">Privacy and legal</h2>
            <a className="crisp-arrow-link break-all" href="mailto:privacy@abl.international">privacy@abl.international</a><br /><a className="crisp-arrow-link break-all" href="mailto:legal@abl.international">legal@abl.international</a>
          </div>
        </div>
      </Section>
      <JourneyLinks page="/contact" routes={["demo", "pricing"]} />
    </>
  );
}
