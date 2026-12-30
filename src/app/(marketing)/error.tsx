"use client";

import { Section } from "@/components/crisp/Section";
import { CrispButton } from "@/components/crisp/Button";

export default function MarketingError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Section tone="alpine">
      <h1 className="crisp-h1 max-w-[9.4em]">This page didn’t load.</h1>
      <p className="crisp-body mt-5 max-w-[46ch] text-[var(--color-muted)]">Something went wrong on our side. Try again. If it keeps happening, email enquiries@crispdigital.io and tell us which page you were on.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <CrispButton onClick={reset}>Try again</CrispButton>
        <CrispButton href="/" variant="secondary">Go to the homepage</CrispButton>
      </div>
    </Section>
  );
}
