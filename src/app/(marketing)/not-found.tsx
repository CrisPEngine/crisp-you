import Link from "next/link";
import { CrispButton } from "@/components/crisp/Button";
import { Section } from "@/components/crisp/Section";

const places = [
  ["/product", "Product", "What each part of CRISP does"],
  ["/demo", "Demo", "One opportunity, from start to finish"],
  ["/use-cases", "Solutions", "Start from the problem you recognise"],
  ["/blog", "Insights", "Practical guides you can use this week"],
] as const;

export default function NotFound() {
  return (
    <Section tone="alpine">
      <h1 className="crisp-h1 max-w-[8.7em]">There’s no page at this address.</h1>
      <p className="crisp-body mt-5 max-w-[46ch] text-[var(--color-muted)]">It may have moved, or the link may have a typo in it. One of these might be what you were after.</p>
      <ul className="crisp-editorial-list mt-8 max-w-3xl">
        {places.map(([href, title, body]) => <li key={href}><Link href={href} className="crisp-editorial-link"><span><strong>{title}</strong><span className="block text-[var(--color-muted)]">{body}</span></span><span aria-hidden="true">↗</span></Link></li>)}
      </ul>
      <CrispButton href="/" variant="secondary" className="mt-8">Go to the homepage</CrispButton>
    </Section>
  );
}
