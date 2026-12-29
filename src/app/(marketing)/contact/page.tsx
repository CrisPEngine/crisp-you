import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { RequestAccessForm } from "@/components/crisp/RequestAccessForm";
import { site } from "@/config/site";
import { isHostedPreview } from "@/config/deployment";
import { accessDeliveryEnabled } from "@/lib/access-request";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({ title: "Request access | CRISP", description: "Request access to CRISP, ask whether it fits your business and the tools you use, or sign in to an existing account.", path: "/contact" });

const next = [
  ["We read it", "Your request goes to the CRISP team. It doesn’t add you to a mailing list."],
  ["We reply by email", "We’ll ask about your services, the tools and AI assistants you use, and who approves your marketing. If CRISP isn’t right for you yet, we’ll tell you."],
  ["You decide", "You’ll see what’s included and the terms before you commit to anything."],
] as const;

export default function ContactPage() {
  const delivery = accessDeliveryEnabled();
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request access" }]} heading="Tell us what you want more of." body="An email address and a sentence about your business is enough. We’ll reply about whether CRISP fits and where it could start." />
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
            <Link href={site.signInHref} className="crisp-arrow-link">Sign in</Link>
            <h2 className="crisp-h3 mt-6">Privacy and legal</h2>
            <a className="crisp-arrow-link break-all" href="mailto:privacy@abl.international">privacy@abl.international</a><br /><a className="crisp-arrow-link break-all" href="mailto:legal@abl.international">legal@abl.international</a>
          </div>
        </div>
      </Section>
      <JourneyLinks page="/contact" routes={["demo", "pricing"]} />
    </>
  );
}
