import { createMetadata } from "@/lib/metadata";
import { cookiesPolicyPage } from "@/content/legal-pages";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { CookiePreferencesTrigger } from "@/components/crisp/ConsentProvider";
import { LegalPageRenderer } from "@/components/marketing/LegalPageRenderer";

export const metadata = createMetadata({
  title: "Cookies Policy | CRISP",
  description: cookiesPolicyPage.description,
  path: cookiesPolicyPage.path,
});

export default function CookiesPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cookies Policy", path: "/cookies" },
        ])}
      />
      <PageHero
        heading={cookiesPolicyPage.title}
        body={`Optional analytics on crisp.you stay off until you agree to them. ${cookiesPolicyPage.updated}.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Cookies Policy" },
        ]}
      />
      <Section tone="snow" compact>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 bg-[var(--color-alpine)] p-6">
          <p className="max-w-[48ch]"><strong className="block font-display text-lg">Change your choice</strong>You can turn optional analytics on or off at any time.</p>
          <CookiePreferencesTrigger label="Open cookie preferences" className="crisp-button inline-flex min-h-11 cursor-pointer items-center rounded-[4px] bg-[var(--color-summit)] px-5 font-display font-semibold" />
        </div>
        <LegalPageRenderer page={cookiesPolicyPage} />
      </Section>
    </>
  );
}
