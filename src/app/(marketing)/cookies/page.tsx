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
        eyebrow="Legal & Privacy"
        heading={cookiesPolicyPage.title}
        body={`${cookiesPolicyPage.updated}. Non-essential analytics on crisp.you remain disabled until you grant consent.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Cookies Policy" },
        ]}
      />
      <Section tone="alpine" compact>
        <div className="mb-10 max-w-3xl rounded-[2px] border border-[#172522] bg-[#FFFFFF] p-6">
          <h2 className="font-display text-lg font-semibold text-[#172522]">
            Manage your cookie preferences
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#52655C]">
            You can update or withdraw your consent for optional analytics on
            crisp.you at any time.
          </p>
          <CookiePreferencesTrigger
            label="Open cookie preferences"
            className="mt-4 inline-flex min-h-11 cursor-pointer items-center rounded-[4px] bg-[#D4F53C] px-5 py-2.5 font-display text-sm font-semibold text-[#172522] hover:bg-[#c5e62f]"
          />
        </div>
        <LegalPageRenderer page={cookiesPolicyPage} />
      </Section>
    </>
  );
}
