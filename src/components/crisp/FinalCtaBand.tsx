import { site, cta } from "@/config/site";
import { CrispButton } from "./Button";
import { BrandMark } from "./BrandMark";

type FinalCtaBandProps = {
  heading?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function FinalCtaBand({
  heading = "Move from scattered prompts to reviewable, brand-led content.",
  body = "Request access to evaluate the CRISP pilot workflow with your team — brand context, researched drafts, human approval and controlled CMS handoff.",
  primaryLabel = cta.primary,
  primaryHref = site.requestAccessHref,
  secondaryLabel = "Explore product overview",
  secondaryHref = "/product",
}: FinalCtaBandProps) {
  return (
    <section
      data-crisp-theme="mineral"
      className="relative overflow-hidden border-t border-[#35483F] bg-[#172522] py-16 text-[#F5F4ED] md:py-24"
    >
      {/* Oversized low-contrast architectural C2 monogram crop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[9%] top-1/2 hidden w-[clamp(9rem,18vw,17rem)] -translate-y-1/2 opacity-[0.20] lg:block"
      >
        <BrandMark variant="vertical" tone="alpine" decorative className="w-full" />
      </div>

      {/* Restrained Summit Lime vertical architectural bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#D4F53C]"
      />

      <div className="crisp-container relative z-10">
        <div className="max-w-3xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#D4F53C]">
            {site.tagline}
          </p>
          <h2 className="crisp-h2 mt-3 text-[#F5F4ED]">{heading}</h2>
          <p className="crisp-body mt-4 max-w-[60ch] text-[#A8B9C4]">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CrispButton
              href={primaryHref}
              variant="primary"
              size="lg"
              event="hero_cta_click"
              eventProps={{ location: "final_cta" }}
            >
              {primaryLabel}
            </CrispButton>
            <CrispButton href={secondaryHref} variant="dark-secondary" size="lg">
              {secondaryLabel}
            </CrispButton>
          </div>
        </div>
      </div>
    </section>
  );
}
