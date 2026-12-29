import { createMetadata } from "@/lib/metadata";
import { privacyPolicyPage } from "@/content/legal-pages";
import { breadcrumbSchema } from "@/lib/schema";
import { StructuredData } from "@/components/marketing/StructuredData";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { LegalPageRenderer } from "@/components/marketing/LegalPageRenderer";

export const metadata = createMetadata({
  title: "Privacy Policy | CRISP",
  description: privacyPolicyPage.description,
  path: privacyPolicyPage.path,
});

export default function PrivacyPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <PageHero
        eyebrow="Legal & Privacy"
        heading={privacyPolicyPage.title}
        body={`${privacyPolicyPage.updated}. Preserved factual privacy commitments for crisp.you and app.crispdigital.io.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Trust", href: "/trust" },
          { label: "Privacy Policy" },
        ]}
      />
      <Section tone="alpine" compact>
        <LegalPageRenderer page={privacyPolicyPage} />
      </Section>
    </>
  );
}
