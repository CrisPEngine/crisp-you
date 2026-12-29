import type { EditorialLink } from "@/cms/public-content";
import Link from "next/link";
import { site, socialLinks } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { CookiePreferencesTrigger } from "./ConsentProvider";

const FOOTER_COLUMNS = [
  {
    title: "Platform",
    links: [
      { label: "Product overview", href: "/product" },
      { label: "See CRISP in action", href: "/demo" },
      { label: "How CRISP works", href: "/how-it-works" },
      { label: "Integrations", href: "/integrations" },
      { label: "Pricing & pilot access", href: "/pricing" },
      { label: "Trust & governance", href: "/trust" },
      { label: "Brand context", href: "/features/brand-profile" },
      { label: "Editorial queue", href: "/features/content-queue" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All use cases", href: "/use-cases" },
      { label: "Founders & SMEs", href: "/use-cases/founders" },
      { label: "Lean marketing teams", href: "/use-cases/lean-teams" },
      { label: "Consultants", href: "/use-cases/consultants" },
      { label: "Agencies", href: "/use-cases/agencies" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/blog" },
      { label: "ChatGPT vs CRISP", href: "/compare/chatgpt-vs-crisp-content-engine" },
      { label: "Calendar vs CRISP", href: "/compare/content-calendar-vs-content-engine" },
      { label: "Editorial planning guide", href: "/free-ai-content-planner" },
      { label: "LinkedIn workflows", href: "/features/linkedin-content-system" },
      { label: "Visual direction briefs", href: "/features/ai-image-prompts" },
    ],
  },
  {
    title: "Company & Legal",
    links: [
      { label: "About CRISP", href: "/about" },
      { label: "Request access", href: "/contact" },
      { label: "Sign in", href: "/login" },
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
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="CRISP home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
            >
              <BrandMark variant="horizontal" tone="alpine" className="w-[144px]" />
            </Link>
            <p className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-[#F5F4ED]">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-[36ch] text-sm leading-6 text-[#A8B9C4]">
              Marketing intelligence and editorial orchestration for teams moving
              from disconnected AI drafts to brand-contextual, human-reviewed
              workflows.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#A8B9C4] transition-colors hover:text-[#D4F53C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-7 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#D4F53C]">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#F5F4ED]/85 transition-colors hover:text-[#F5F4ED] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
                      >
                        {editorialLinks?.find((item) => item.href === link.href)?.label ?? link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#35483F] pt-8 text-xs text-[#A8B9C4] md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.name} &middot; Created by{" "}
            {site.creator} trading as {site.legalName}.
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
            <CookiePreferencesTrigger className="cursor-pointer text-left text-xs text-[#D4F53C] underline underline-offset-2 hover:text-[#F5F4ED]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
