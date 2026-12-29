import { JourneyLinks } from "@/components/crisp/JourneyLinks";
import { getPublishedPage } from "@/cms/public-content";
import { ManagedPage, managedMetadata } from "@/cms/ManagedPage";
import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/crisp/PageHero";
import { Section } from "@/components/crisp/Section";
import { FinalCtaBand } from "@/components/crisp/FinalCtaBand";
import { site } from "@/config/site";

const staticMetadata = createMetadata({ title: "Product | CRISP", description: "Explore the CRISP editorial pilot, from shared brand knowledge and research through review and CMS draft handoff.", path: "/product" });

const workflow = [
  ["Give the work a brief", "Bring the audience, voice, offers and approved facts into a shared brand context.", "Explore the brand profile", "/features/brand-profile"],
  ["Make a draft someone can review", "Use the brief and research to shape the work. Keep the specific version under review visible to the team.", "Explore the editorial queue", "/features/content-queue"],
  ["Send reviewed work to its destination", "The supported Payload pilot carries the approved content into a CMS draft. The publisher takes it from there.", "Explore integrations", "/integrations"],
] as const;

export async function generateMetadata() {
  const document = await getPublishedPage("/product");
  return document ? managedMetadata(document, "/product") : staticMetadata;
}

export default async function ProductPage() {
  const document = await getPublishedPage("/product");
  if (document) return <ManagedPage document={document} label="Product" />;
  return (
    <>
      <PageHero tone="mineral" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Product" }]} heading="From what your brand knows to what your team makes." body="The CRISP editorial pilot combines brand context, research and human review in one workflow, with controlled draft delivery to a supported CMS." primaryCta={{ label: "Request access", href: site.requestAccessHref }} secondaryCta={{ label: "See the proof", href: "/#proof" }} />
      <Section tone="snow">
        <div className="grid gap-9 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <h2 className="crisp-h2">Three jobs the pilot brings together.</h2>
          <ol className="crisp-editorial-list">
            {workflow.map(([heading, text, label, href]) => <li key={href} className="py-5"><h3 className="crisp-h3">{heading}</h3><p className="mt-2 max-w-[52ch]">{text}</p><Link href={href} className="crisp-arrow-link">{label} <span aria-hidden="true">↗</span></Link></li>)}
          </ol>
        </div>
      </Section>
      <Section tone="alpine" borderTop compact>
        <h2 className="crisp-h2">Where CRISP is going</h2>
        <p className="crisp-body mt-4 max-w-[60ch]">Editorial work is our starting point. The platform direction connects business knowledge and human decisions to a broader set of marketing workflows and destinations.</p>
      </Section>
      <JourneyLinks page="/product" routes={["demo", "integrations", "pricing"]} />
      <FinalCtaBand heading="Evaluate CRISP with a real editorial brief." secondaryLabel="Walk through the workflow" secondaryHref="/how-it-works" />
    </>
  );
}
