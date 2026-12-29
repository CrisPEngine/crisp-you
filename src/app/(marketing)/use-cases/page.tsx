import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { ProductShot } from "@/components/crisp/product/ProductShot";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site, cta } from "@/config/site";

export const metadata = createMetadata({
  title: "Solutions & Use Cases | CRISP",
  description:
    "How established small businesses, lean marketing teams, consultants and agencies use CRISP to choose the next marketing move and get it done.",
  path: "/use-cases",
});

const situations = [
  { says: "We’re good at what we do. Our marketing doesn’t show it.", who: "Established small businesses", text: "CRISP looks at your services and your site, and recommends the next useful thing to publish or fix. You approve it between everything else you do.", href: "/use-cases/founders", link: "For founders and owners" },
  { says: "There are two of us and forty requests.", who: "Lean marketing teams", text: "Priorities come with their reasons, so it’s easier to say no. Research and first drafts are ready when you sit down to work.", href: "/use-cases/lean-teams", link: "For lean marketing teams" },
  { says: "One careless claim could cost us a client.", who: "Consultants and advisers", text: "Your rules apply to every draft, sources stay attached, and nothing goes out until the right person approves it.", href: "/use-cases/consultants", link: "For consultants" },
  { says: "Every client sounds different, and should.", who: "Agencies", text: "Start with one client’s voice, facts and approval process, and see how well they carry through.", href: "/use-cases/agencies", link: "For agencies" },
] as const;

export default function UseCasesPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Use cases", path: "/use-cases" },
        ])}
      />

      <PageHero
        heading="Marketing direction for businesses without a marketing department."
        body="You know your customers and you do good work. CRISP helps you choose the next marketing move, prepares it and leaves the decision with you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        primaryCta={{ label: cta.primary, href: site.requestAccessHref, event: "hero_cta_click" }}
        secondaryCta={{ label: "See CRISP in action", href: "/demo" }}
        photo={{ src: "/brand/imagery/ascent/sequence/approach-wide.webp", position: "78% 40%" }}
      />

      <Section tone="snow">
        <h2 className="crisp-h2">Which one sounds like you?</h2>
        <ul className="mt-8">
          {situations.map((item) => (
            <li key={item.href} className="grid gap-x-16 gap-y-4 border-t border-[var(--color-mineral)] py-8 md:grid-cols-[1.1fr_.9fr] md:py-10">
              <p className="max-w-[20ch] font-display text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-[1.08] tracking-[-.03em]">“{item.says}”</p>
              <div>
                <h3 className="font-display text-xl font-semibold">{item.who}</h3>
                <p className="mt-2 max-w-[50ch] text-[var(--color-muted)]">{item.text}</p>
                <Link href={item.href} className="crisp-arrow-link mt-1">{item.link}</Link>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="alpine">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="crisp-h2">What a good next move looks like.</h2>
            <p className="crisp-body mt-4 max-w-[46ch]">Take a renovation business that wants more kitchen enquiries. Its customers need help with budgets, and its website doesn’t offer any. That’s a useful guide to write, linked to a service it sells.</p>
            <p className="mt-4 max-w-[46ch] text-[var(--color-muted)]">Loft conversions might be a popular topic too. The business doesn’t do them, so CRISP sets the idea aside.</p>
            <Link href="/demo" className="crisp-arrow-link mt-2">Follow the whole example</Link>
          </div>
          <ProductShot id="opportunity" />
        </div>
      </Section>

      <JourneyLinks page="/use-cases" routes={["demo", "product", "pricing"]} />
      <FinalCtaBand />
    </>
  );
}
