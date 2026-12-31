import type { EditorialLink } from "@/cms/public-content";
import Link from "next/link";
import { sales, talkHref, talkLabel } from "@/config/commercial";
import { cta, site, footerLinks } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { CrispButton } from "./Button";
import { CookiePreferencesTrigger } from "./ConsentProvider";
import { PhoneFold } from "./PhoneFold";

const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Product overview", href: "/product" },
      { label: "Demo", href: "/demo" },
      { label: "How CRISP works", href: "/how-it-works" },
      { label: "Integrations", href: "/integrations" },
      { label: "Roadmap", href: "/roadmap" },
      { label: sales.pricingLabel, href: "/pricing" },
      { label: "Trust", href: "/trust" },
      { label: "Brand Brain", href: "/features/brand-profile" },
      { label: "Editorial review", href: "/features/content-queue" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All solutions", href: "/use-cases" },
      { label: "Small businesses", href: "/use-cases/founders" },
      { label: "Lean marketing teams", href: "/use-cases/lean-teams" },
      { label: "Consultants", href: "/use-cases/consultants" },
      { label: "Agencies", href: "/use-cases/agencies" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/blog" },
      { label: "ChatGPT and CRISP", href: "/compare/chatgpt-vs-crisp-content-engine" },
      { label: "Calendars and CRISP", href: "/compare/content-calendar-vs-content-engine" },
      { label: "Planning guide", href: "/free-ai-content-planner" },
      { label: "LinkedIn drafts", href: "/features/linkedin-content-system" },
      { label: "Visual direction", href: "/features/ai-image-prompts" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About CRISP", href: "/about" },
      { label: talkLabel, href: talkHref },
      { label: "Sign in", href: site.signInHref },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookies Policy", href: "/cookies" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
] as const;

export function Footer({ editorialLinks }: { editorialLinks?: EditorialLink[] }) {
  return (
    <footer
      data-crisp-theme="mineral"
      className="border-t border-[#35483F] bg-[#172522] text-[#F5F4ED]"
    >
      <div className="crisp-container py-[var(--section-compact)]">
        <div className="grid gap-8 md:gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="CRISP home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
            >
              <BrandMark variant="horizontal" tone="alpine" className="-ml-[8px] w-[144px]" />
            </Link>
            <p className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-[#F5F4ED]">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-[36ch] text-sm leading-6 text-[#A8B9C4]">
              AI marketing software for businesses that want to grow.
            </p>
            <CrispButton href={cta.href} className="mt-5" event="hero_cta_click" eventProps={{ location: "footer" }}>{cta.primary}</CrispButton>
            <div className="mt-4 flex flex-wrap gap-x-5">
              {footerLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-display text-sm font-semibold text-[#A8B9C4] transition-colors hover:text-[#D4F53C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid gap-x-5 md:grid-cols-2 md:gap-y-7 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-lg font-semibold text-[#F5F4ED] max-md:sr-only">
                  {col.title}
                </h2>
                <PhoneFold label={col.title} tone="dark"><ul className="mt-3 max-md:mb-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="crisp-footer-link inline-flex min-h-11 items-center md:min-h-9 text-[.95rem] text-[#A8B9C4] hover:text-[#F5F4ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
                      >
                        {editorialLinks?.find((item) => item.href === link.href)?.label ?? link.label}
                      </Link>
                    </li>
                  ))}
                </ul></PhoneFold>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 md:mt-12 border-t border-[#35483F] pt-8 text-sm text-[#A8B9C4] md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name} &middot; Created by{" "}
            {site.creator}; operated by {site.legalName} (licence {site.licenceNumber}, Sharjah, UAE).
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-[#F5F4ED]">
              Privacy
            </Link>
            <Link href="/cookies" className="hover:text-[#F5F4ED]">
              Cookies
            </Link>
            <Link href="/terms" className="hover:text-[#F5F4ED]">
              Terms
            </Link>
            <CookiePreferencesTrigger className="cursor-pointer text-left text-sm text-[#D4F53C] underline underline-offset-2 hover:text-[#F5F4ED]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
