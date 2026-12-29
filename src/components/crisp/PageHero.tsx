import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { CrispButton } from "./Button";
import { StatusTag, type ClaimStatus } from "./StatusTag";
import type { AnalyticsEvent } from "@/lib/analytics";

type PageHeroProps = {
  eyebrow?: string;
  status?: ClaimStatus;
  statusLabel?: string;
  heading: string;
  body: string;
  breadcrumbs?: readonly { label: string; href?: string }[];
  primaryCta?: { label: string; href: string; event?: AnalyticsEvent };
  secondaryCta?: { label: string; href: string };
  tone?: "alpine" | "mineral";
};

export function PageHero({
  eyebrow,
  status,
  statusLabel,
  heading,
  body,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  tone = "alpine",
}: PageHeroProps) {
  const isDark = tone === "mineral";

  return (
    <section
      data-crisp-theme={isDark ? "mineral" : undefined}
      className={
        isDark
          ? "crisp-page-hero border-b border-[#35483F] bg-[#172522] py-14 text-[#F5F4ED] md:py-20"
          : "crisp-page-hero border-b border-[#D9DED5] bg-[#F5F4ED] py-14 text-[#172522] md:py-20"
      }
    >
      <BrandMark variant="monogram" tone={isDark ? "alpine" : "mineral"} decorative className="crisp-page-mark" />
      <div className="crisp-container relative">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className={isDark ? "text-[#A8B9C4]/60" : "text-[#52655C]/60"}
                    >
                      /
                    </span>
                  ) : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className={
                        isDark
                          ? "text-[#A8B9C4] hover:text-[#F5F4ED]"
                          : "text-[#52655C] hover:text-[#172522]"
                      }
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isDark ? "text-[#F5F4ED]" : "text-[#172522]"}>
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-4xl">
          {(eyebrow && !breadcrumbs) || status ? (
            <div className="mb-4 flex flex-wrap items-center gap-3">
              {eyebrow && !breadcrumbs ? (
                <p
                  className={
                    isDark
                      ? "font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#D4F53C]"
                      : "font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#52655C]"
                  }
                >
                  {eyebrow}
                </p>
              ) : null}
              {status ? (
                <StatusTag
                  status={status}
                  label={statusLabel}
                  surface={isDark ? "dark" : "light"}
                />
              ) : null}
            </div>
          ) : null}

          <h1
            className={
              isDark
                ? "crisp-h1 text-[#F5F4ED]"
                : "crisp-h1 text-[#172522]"
            }
          >
            {heading}
          </h1>

          <p
            className={
              isDark
                ? "crisp-body mt-5 max-w-[64ch] text-[#A8B9C4]"
                : "crisp-body mt-5 max-w-[64ch] text-[#52655C]"
            }
          >
            {body}
          </p>

          {primaryCta || secondaryCta ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {primaryCta ? (
                <CrispButton
                  href={primaryCta.href}
                  variant="primary"
                  size="lg"
                  event={primaryCta.event}
                >
                  {primaryCta.label}
                </CrispButton>
              ) : null}
              {secondaryCta ? (
                <CrispButton
                  href={secondaryCta.href}
                  variant={isDark ? "dark-secondary" : "secondary"}
                  size="lg"
                >
                  {secondaryCta.label}
                </CrispButton>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
