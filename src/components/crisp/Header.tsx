"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, cta } from "@/config/site";
import { sales } from "@/config/commercial";
import { trackEvent } from "@/lib/analytics";
import { BrandMark } from "./BrandMark";
import { CrispButton } from "./Button";
import type { EditorialLink } from "@/cms/public-content";
import { cn } from "@/lib/utils";
import { isCreativeV2Direction } from "./creative-v2/directions";
import creativeStyles from "./creative-v2/CreativeHeader.module.css";
import styles from "./Header.module.css";

const PRIMARY_NAV = [
  { label: "Product", href: "/product" },
  { label: "Demo", href: "/demo" },
  { label: "Integrations", href: "/integrations" },
  { label: "Solutions", href: "/use-cases" },
  { label: "Roadmap", href: "/roadmap" },
  { label: sales.pricingLabel, href: "/pricing" },
  { label: "Trust", href: "/trust" },
  { label: "Insights", href: "/blog" },
] as const;

export function Header({ editorialLinks }: { editorialLinks?: EditorialLink[] }) {
  const navigation = PRIMARY_NAV.map((item) => editorialLinks?.find((link) => link.href === item.href) ?? item);
  const pathname = usePathname();
  const review = pathname === "/creative-review/immersive-ascent"
    || (pathname.startsWith("/creative-review/") && isCreativeV2Direction(pathname.slice("/creative-review/".length)));
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const openedOn = useRef(pathname);

  // Back, Forward and any other route change close the menu and hand focus to the new page.
  useEffect(() => {
    if (openedOn.current === pathname) return;
    openedOn.current = pathname;
    if (document.activeElement === document.body || document.activeElement?.closest("#mobile-primary-menu")) {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }
     
    setMenuOpen(false);
  }, [pathname]);

  // While the menu is open everything behind it is inert, including the cookie notice.
  useEffect(() => {
    if (!menuOpen) return;
    const behind = [...document.querySelectorAll<HTMLElement>("#main-content, body > footer, [data-consent]")];
    const wide = window.matchMedia("(min-width: 1100px)");
    const close = () => setMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };
    behind.forEach((element) => { element.inert = true; });
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", close);
    firstLinkRef.current?.focus();
    return () => {
      behind.forEach((element) => { element.inert = false; });
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header data-menu-open={menuOpen || undefined} className={cn(styles.header, review && styles.review, review && creativeStyles.light)}>
      <a href="#main-content" className="crisp-skip-link">Skip to main content</a>
      <div className={`crisp-container ${styles.bar}`}>
        <Link href="/" aria-label="CRISP home" onClick={() => setMenuOpen(false)} className={styles.logo}>
          <BrandMark variant="horizontal" tone="obsidian" className="w-[124px] sm:w-[134px]" />
        </Link>

        <nav aria-label="Primary" className={styles.nav}>
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link data-review-signin="" href={site.signInHref}
            onClick={() => trackEvent("signin_click", { location: "header" })}>{cta.signIn}</Link>
          <Link data-review-access="" href={cta.href}
            onClick={() => trackEvent("hero_cta_click", { location: "header" })}>{cta.primary}</Link>
        </div>

        <div className={styles.compactActions}>
          {pathname !== "/" && !review && <Link href={cta.href} className={styles.shortAccess}
            onClick={() => {
              setMenuOpen(false);
              trackEvent("hero_cta_click", { location: "mobile_header" });
            }}>{cta.primary}</Link>}
          <button data-review-toggle="" ref={toggleRef} type="button" className={styles.toggle}
            aria-expanded={menuOpen} aria-controls="mobile-primary-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div id="mobile-primary-menu" className={styles.menu} hidden={!menuOpen}>
        <nav aria-label="Mobile primary" className={`crisp-container ${styles.menuNav}`}>
          {navigation.map((item, index) => (
            <Link key={item.href} ref={index === 0 ? firstLinkRef : undefined} href={item.href}
              style={{ "--i": index } as React.CSSProperties}
              onClick={() => setMenuOpen(false)} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <div className={styles.menuActions} style={{ "--i": navigation.length } as React.CSSProperties}>
            <CrispButton href={cta.href} event="hero_cta_click" eventProps={{ location: "mobile_menu" }}
              onClick={() => setMenuOpen(false)}>{cta.primary}</CrispButton>
            <CrispButton href={site.signInHref} external={false} variant="ghost" event="signin_click" eventProps={{ location: "mobile_menu" }}
              onClick={() => setMenuOpen(false)}>{cta.signIn}</CrispButton>
          </div>
        </nav>
      </div>
    </header>
  );
}
