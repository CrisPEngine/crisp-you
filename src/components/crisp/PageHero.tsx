import Link from "next/link";
import { CrispButton } from "./Button";
import { StatusTag, type ClaimStatus } from "./StatusTag";
import type { AnalyticsEvent } from "@/lib/analytics";
import { StructuredData } from "@/components/marketing/StructuredData";
import { breadcrumbSchema } from "@/lib/schema";

type PageHeroProps = {
  status?: ClaimStatus;
  statusLabel?: string;
  heading: string;
  body: string;
  /** Shown above the heading, and published as breadcrumb markup from the same list. */
  breadcrumbs?: readonly { label: string; href?: string }[];
  primaryCta?: { label: string; href: string; event?: AnalyticsEvent };
  secondaryCta?: { label: string; href: string };
  tone?: "alpine" | "mineral";
  /** A photograph from the CRISP library, cut on the brand diagonal. Decorative. */
  photo?: { src: string; position?: string };
  /** Product view beside the heading. */
  aside?: React.ReactNode;
};

export function PageHero({
  status,
  statusLabel,
  heading,
  body,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  tone = "alpine",
  photo,
  aside,
}: PageHeroProps) {
  const isDark = tone === "mineral";

  return (
    <section
      data-crisp-theme={isDark ? "mineral" : undefined}
      data-hero={photo ? "photo" : aside ? "aside" : undefined}
      className={
        isDark
          ? "crisp-page-hero border-b border-[#35483F] bg-[#172522] py-[var(--section-compact)] text-[#F5F4ED]"
          : "crisp-page-hero border-b border-[#D9DED5] bg-[#F5F4ED] py-[var(--section-compact)] text-[#172522]"
      }
    >
      {breadcrumbs?.length ? <StructuredData data={breadcrumbSchema(breadcrumbs.map(({ label, href }) => ({ name: label, path: href })))} /> : null}
      {photo && (
        <div aria-hidden="true" className="crisp-hero-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt="" width="1536" height="1024" decoding="async" fetchPriority="high" style={{ objectPosition: photo.position }} />
        </div>
      )}
      <div className="crisp-container relative">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-4">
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

        <div className={aside ? "crisp-hero-split" : undefined}>
        <div className="crisp-hero-copy max-w-4xl">
          {status ? <div className="mb-4"><StatusTag status={status} label={statusLabel} surface={isDark ? "dark" : "light"} /></div> : null}

          <h1
            className={
              isDark
                ? "crisp-h1 max-w-[15.4em] text-balance text-[#F5F4ED]"
                : "crisp-h1 max-w-[15.4em] text-balance text-[#172522]"
            }
          >
            {heading}
          </h1>

          <p
            className={
              isDark
                ? "crisp-body mt-4 max-w-[60ch] text-[#A8B9C4]"
                : "crisp-body mt-4 max-w-[60ch] text-[#52655C]"
            }
          >
            {body}
          </p>

          {primaryCta || secondaryCta ? (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {primaryCta ? (
                <CrispButton
                  href={primaryCta.href}
                  variant="primary"
                  size="md"
                  event={primaryCta.event}
                >
                  {primaryCta.label}
                </CrispButton>
              ) : null}
              {secondaryCta ? (
                <CrispButton
                  href={secondaryCta.href}
                  variant={isDark ? "dark-secondary" : "secondary"}
                  size="md"
                >
                  {secondaryCta.label}
                </CrispButton>
              ) : null}
            </div>
          ) : null}
        </div>
        {aside}
        </div>
      </div>
    </section>
  );
}
