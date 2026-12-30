import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { OfferLine } from "@/components/crisp/LaunchOffer";
import { RequestAccessForm } from "@/components/crisp/RequestAccessForm";
import { site } from "@/config/site";
import { isHostedPreview } from "@/config/deployment";
import { accessDeliveryEnabled } from "@/lib/access-request";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({ title: "Get Launch Access or Ask a Question | CRISP", description: "Ask for launch access to CRISP Core, or send us a question. We reply by email to confirm fit, price, usage and terms before you choose.", path: "/contact" });

const next = [
  ["We read it", "Your message goes to the CRISP team. It doesn’t add you to a mailing list."],
  ["We confirm the details", "By email: whether CRISP fits, whether a founding place is open, the price, how much use is included and the terms. If it isn’t right for you, we’ll say so."],
  ["You choose", "A request isn’t a purchase, and it doesn’t hold a place. Nothing is charged until you’ve agreed in writing."],
] as const;

export default function ContactPage() {
  const delivery = accessDeliveryEnabled();
  return (
    <>
      <PageHero breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} heading="Get launch access." body="Leave an email address and a line about your business. You can use the same form for any other question." />
      <Section tone="alpine" compact>
        <div className="grid gap-10 md:grid-cols-[1.25fr_.75fr] md:gap-16">
          <RequestAccessForm serverDelivery={delivery} preview={isHostedPreview() || process.env.VERCEL_ENV !== "production"} />
          <div>
            <OfferLine className="mb-6 border-l-4 border-[var(--color-summit)] pl-4" />
            <h2 className="crisp-h3">What happens next</h2>
            <ol className="mt-4">
              {next.map(([title, detail]) => <li key={title} className="border-t border-[var(--color-line)] py-3"><strong className="font-display text-lg font-semibold">{title}</strong><p className="mt-1 text-[var(--color-muted)]">{detail}</p></li>)}
            </ol>
            <h2 className="crisp-h3 mt-8">Already using CRISP?</h2>
            <p className="mt-2 text-[var(--color-muted)]">Go straight to your workspace.</p>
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
