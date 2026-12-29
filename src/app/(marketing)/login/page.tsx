import { createMetadata } from "@/lib/metadata";
import { site, cta } from "@/config/site";
import { Section } from "@/components/crisp/Section";
import { CrispButton } from "@/components/crisp/Button";
import { BrandMark } from "@/components/crisp/BrandMark";

export const metadata = createMetadata({
  title: "Sign in | CRISP",
  description:
    "Sign in to your CRISP workspace at app.crispdigital.io or request pilot access for your team.",
  path: "/login",
});

export default function LoginPage() {
  return (
    <Section tone="alpine" className="py-20 md:py-28">
      <div className="mx-auto max-w-md rounded-[2px] border border-[#172522] bg-[#FFFFFF] p-8">
        <BrandMark variant="horizontal" tone="mineral" className="w-[124px]" />
        <h1 className="crisp-h2 mt-6 text-[#172522]">Sign in to CRISP</h1>
        <p className="mt-3 text-sm leading-6 text-[#52655C]">
          Existing workspace members sign in directly through the CRISP
          application at <strong className="text-[#172522]">app.crispdigital.io</strong>.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <CrispButton
            href={site.loginUrl}
            variant="primary"
            size="lg"
            className="w-full"
            event="signin_click"
            eventProps={{ location: "login_page" }}
          >
            Continue to app.crispdigital.io &rarr;
          </CrispButton>
          <CrispButton
            href={site.requestAccessHref}
            variant="secondary"
            size="lg"
            className="w-full"
            event="hero_cta_click"
            eventProps={{ location: "login_page_request_access" }}
          >
            Need access? {cta.primary}
          </CrispButton>
        </div>
      </div>
    </Section>
  );
}
