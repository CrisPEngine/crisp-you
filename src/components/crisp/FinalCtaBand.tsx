import { cta } from "@/config/site";
import { sales, selling, talkHref, talkLabel } from "@/config/commercial";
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
  heading,
  body,
  primaryLabel = cta.primary,
  primaryHref = cta.href,
  secondaryLabel = "See CRISP in action",
  secondaryHref = "/demo",
}: FinalCtaBandProps) {
  // The words written for each page invite an enquiry. Once people can buy, one invitation fits every page.
  const words = selling ? { heading: sales.bandHeading, body: sales.bandBody } : { heading: heading ?? sales.bandHeading, body: body ?? sales.bandBody };
  return (
    <section
      data-crisp-theme="mineral"
      className="relative overflow-hidden border-t border-[var(--color-dark-line)] bg-[var(--color-mineral)] py-[var(--section-space)] text-[var(--color-alpine)]"
    >
      {/* Oversized low-contrast architectural C2 monogram crop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-1/2 hidden w-[clamp(8rem,14vw,13rem)] -translate-y-1/2 opacity-[0.16] lg:block"
      >
        <BrandMark variant="monogram" tone="alpine" decorative className="w-full" />
      </div>

      {/* Restrained Summit Lime vertical architectural bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-[var(--color-summit)]"
      />

      <div className="crisp-container relative z-10">
        <div className="max-w-3xl">
          <h2 className="crisp-h2">{words.heading}</h2>
          <p className="crisp-body mt-4 max-w-[60ch] text-[#A8B9C4]">{words.body}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <CrispButton
              href={primaryHref}
              variant="primary"
              size="lg"
              event="hero_cta_click"
              eventProps={{ location: "final_cta" }}
            >
              {primaryLabel}
            </CrispButton>
            <CrispButton href={secondaryHref} variant="dark-ghost" size="lg">
              {secondaryLabel}
            </CrispButton>
            {selling && <CrispButton href={talkHref} variant="dark-ghost" size="lg">{talkLabel}</CrispButton>}
          </div>
        </div>
      </div>
    </section>
  );
}
