"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, cta } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import { BrandMark } from "./BrandMark";
import type { EditorialLink } from "@/cms/public-content";
import { cn } from "@/lib/utils";
import { isCreativeV2Direction } from "./creative-v2/directions";
import creativeStyles from "./creative-v2/CreativeHeader.module.css";

const PRIMARY_NAV = [
  { label: "Product", href: "/product" },
  { label: "Demo", href: "/demo" },
  { label: "Integrations", href: "/integrations" },
  { label: "Solutions", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Insights", href: "/blog" },
  { label: "Trust", href: "/trust" },
] as const;

export function Header({ editorialLinks }: { editorialLinks?: EditorialLink[] }) {
  const navigation = PRIMARY_NAV.map((item) => editorialLinks?.find((link) => link.href === item.href) ?? item);
  const pathname = usePathname();
  const lightReview = pathname === "/creative-review/immersive-ascent" || (pathname.startsWith("/creative-review/") && isCreativeV2Direction(pathname.slice("/creative-review/".length)));
  const showMobileAccess = pathname !== "/" && !pathname.startsWith("/creative-review/");
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    firstLinkRef.current?.focus();
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      data-crisp-theme={lightReview ? undefined : "mineral"}
      className={cn("sticky top-0 z-40 border-b border-[#35483F] bg-[#172522] text-[#F5F4ED]", lightReview && creativeStyles.light)}
    >
      <a href="#main-content" className="crisp-skip-link">
        Skip to main content
      </a>

      <div className="crisp-container flex h-[72px] items-center justify-between gap-4">
        {/* C2 Integrated Flow horizontal lockup — 0.25H clear space built into SVG */}
        <Link
          href="/"
          aria-label="CRISP home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-h-11 items-center rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
        >
          <BrandMark
            variant="horizontal"
            tone={lightReview ? "obsidian" : "alpine"}
            className="w-[126px] sm:w-[136px]"
          />
        </Link>

        {/* Desktop navigation — shallow, clear, no mega-menu */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-[4px] px-3 py-2 font-display text-[14px] font-semibold tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]",
                  active
                    ? "text-[#D4F53C]"
                    : "text-[#F5F4ED]/90 hover:text-[#F5F4ED]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            data-review-signin=""
            href={site.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("signin_click", { location: "header" })
            }
            className="inline-flex min-h-10 items-center px-3 py-2 font-display text-[14px] font-semibold text-[#A8B9C4] transition-colors hover:text-[#F5F4ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
          >
            {cta.signIn}
          </a>
          <Link
            data-review-access=""
            href={site.requestAccessHref}
            onClick={() =>
              trackEvent("hero_cta_click", { location: "header" })
            }
            className="inline-flex min-h-10 items-center justify-center rounded-[4px] bg-[#D4F53C] px-4 py-2 font-display text-[14px] font-semibold text-[#172522] transition-colors hover:bg-[#c5e62f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
          >
            {cta.primary}
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          {showMobileAccess && (
          <Link
            href={site.requestAccessHref}
            onClick={() => {
              setMenuOpen(false);
              trackEvent("hero_cta_click", { location: "mobile_header" });
            }}
            className="inline-flex min-h-10 items-center justify-center rounded-[4px] bg-[#D4F53C] px-3.5 max-[360px]:hidden py-2 font-display text-[13px] font-semibold text-[#172522]"
          >
            {cta.primary}
          </Link>
          )}
          <button
            data-review-toggle=""
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] border border-[#35483F] px-3 font-display text-[14px] font-semibold text-[#F5F4ED] hover:border-[#A8B9C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4F53C]"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen ? (
        <div
          id="mobile-primary-menu"
          className="border-t border-[#35483F] bg-[#101412] lg:hidden"
        >
          <nav
            aria-label="Mobile primary"
            className="crisp-container flex flex-col py-4"
          >
            {navigation.map((item, idx) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center justify-between focus-visible:outline-2 border-b border-[#35483F]/60 font-display text-[16px] font-semibold transition-colors",
                    active ? "text-[#D4F53C]" : "text-[#F5F4ED]",
                  )}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[#A8B9C4]">
                    &rarr;
                  </span>
                </Link>
              );
            })}
            <div className="mt-4 flex flex-col gap-3 pt-2">
              <a
                href={site.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setMenuOpen(false);
                  trackEvent("signin_click", { location: "mobile_menu" });
                }}
                className="flex min-h-11 items-center justify-center rounded-[4px] border border-[#A8B9C4]/50 px-4 font-display text-[15px] font-semibold text-[#F5F4ED]"
              >
                {cta.signIn} to app.crispdigital.io
              </a>
              <Link
                href={site.requestAccessHref}
                onClick={() => {
                  setMenuOpen(false);
                  trackEvent("hero_cta_click", { location: "mobile_menu" });
                }}
                className="flex min-h-11 items-center justify-center rounded-[4px] bg-[#D4F53C] px-4 font-display text-[15px] font-semibold text-[#172522]"
              >
                {cta.primary}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
