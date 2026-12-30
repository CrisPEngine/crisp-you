import { createMetadata } from "@/lib/metadata";
import { site, cta } from "@/config/site";
import { Section } from "@/components/crisp/Section";
import { CrispButton } from "@/components/crisp/Button";

export const metadata = createMetadata({
  title: "Sign in | CRISP",
  description:
    "Sign in to your CRISP workspace at app.crispdigital.io or request access for your team.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <Section tone="alpine">
      <div className="grid gap-10 md:grid-cols-2 md:gap-0">
        <div className="md:pr-14">
          <h1 className="crisp-h1">Sign in to CRISP</h1>
          <p className="crisp-body mt-4 max-w-[42ch] text-[var(--color-muted)]">You’ll continue to your workspace at <strong className="text-[var(--color-mineral)]">app.crispdigital.io</strong>.</p>
          <CrispButton href={site.signInHref} external={false} size="lg" className="mt-7" event="signin_click" eventProps={{ location: "login_page" }}>Continue to sign in</CrispButton>
        </div>
        <div className="border-t border-[var(--color-mineral)] pt-8 md:border-l md:border-t-0 md:pl-14 md:pt-0">
          <h2 className="crisp-h3">New to CRISP?</h2>
          <p className="mt-3 max-w-[42ch] text-[var(--color-muted)]">Access to the new commercial plans is by request, and checkout for them isn’t open yet. Tell us about your business and we’ll reply about fit.</p>
          <CrispButton href={site.requestAccessHref} variant="secondary" size="lg" className="mt-6" event="hero_cta_click" eventProps={{ location: "login_page_request_access" }}>{cta.primary}</CrispButton>
        </div>
      </div>
    </Section>
  );
}
