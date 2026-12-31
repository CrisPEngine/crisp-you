import { brand, parentProfiles, site } from "@/config/site";
import { minorToDecimal, type Catalogue } from "@/lib/catalogue";
import { articleCard, type BlogPost } from "@/content/blog";
import { core } from "@/content/roadmap";
import { selling } from "@/config/commercial";
import { launchOffer, offerWords } from "@/config/offer";

const id = (name: string) => `${site.url}/#${name}`;
const ref = (name: string) => ({ "@id": id(name) });

/** CRISP is the product. ABL International (FZE) is the legal operator; CrisP Digital is the creator. */
const company = {
  "@type": "Organization",
  "@id": `${site.creatorUrl}/#organization`,
  name: site.creator,
  legalName: site.legalName,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Block B – B19-005, SRTIP",
    addressLocality: "Sharjah",
    addressCountry: "AE",
  },
  url: site.creatorUrl,
  // The profiles belong to the company, so they’re listed here and never as CRISP’s own.
  sameAs: parentProfiles.map(({ href }) => href),
};

const organization = {
  "@type": "Organization",
  "@id": id("organization"),
  name: site.name,
  alternateName: site.legacyName,
  url: site.url,
  logo: { "@type": "ImageObject", url: `${site.url}${brand.icon512}`, width: 512, height: 512 },
  email: site.contactEmail,
  slogan: site.tagline,
  description: "AI marketing software for businesses that want to grow, for customers worldwide, made by a company founded in Dubai. Not related to the Crisp customer messaging service.",
  disambiguatingDescription: "AI marketing software at crisp.you",
  parentOrganization: company,
};

export const organizationSchema = () => ({ "@context": "https://schema.org", ...organization });

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": id("website"),
  name: site.name,
  url: site.url,
  inLanguage: "en-GB",
  description: "CRISP finds marketing opportunities for a business, researches them and prepares website content and social posts for its approval. It works with the tools and AI assistants the business already uses.",
  publisher: ref("organization"),
});

/** The public founding offer, with its conditions in words. Nothing is published once the application’s catalogue takes over. */
function launchOfferSchema() {
  const { state, sentence, keep } = offerWords();
  if (selling || state === "unavailable") return {};
  const price = minorToDecimal(state === "ended" ? launchOffer.standardMinor : launchOffer.launchMinor, launchOffer.currency);
  return {
    offers: {
      "@type": "Offer", name: `${launchOffer.product}, monthly`, url: `${site.url}/pricing`, price, priceCurrency: launchOffer.currency,
      availability: `https://schema.org/${state === "ended" ? "InStock" : "LimitedAvailability"}`,
      description: `${sentence} ${state === "ended" ? "" : `${keep} `}New customers ask for access. Online checkout isn’t open yet.`,
      ...(launchOffer.window && state === "available" ? { priceValidUntil: launchOffer.window.endsAt.slice(0, 10) } : {}),
      priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: launchOffer.currency, referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } },
    },
  };
}

/** No rating or review: none exists to publish. Prices come from the founding offer, or from an approved catalogue when one is passed in. */
export const softwareApplicationSchema = (catalogue?: Catalogue) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": id("software"),
  name: site.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${site.url}/product`,
  description: "AI marketing software for businesses that want to grow. CRISP finds marketing opportunities for a business, researches them and prepares website content and social posts for its approval. It works with the tools and AI assistants the business already uses.",
  featureList: core.map(({ name }) => name),
  provider: ref("organization"),
  ...(catalogue?.status === "approved" && catalogue.checkout === "open" ? {
    offers: catalogue.plans.flatMap(({ name, offers }) => offers.map(({ amountMinor, currency, interval, tax, special }) => ({
      "@type": "Offer", name: `${name}, ${interval === "month" ? "monthly" : "yearly"}`, url: `${site.url}/pricing`, availability: "https://schema.org/InStock",
      ...(special?.endsAt ? { priceValidUntil: special.endsAt.slice(0, 10) } : {}),
      priceSpecification: {
        "@type": "UnitPriceSpecification", price: minorToDecimal(amountMinor, currency), priceCurrency: currency, valueAddedTaxIncluded: tax === "included",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: interval === "month" ? "MON" : "ANN" },
      },
    }))),
  } : catalogue ? {} : launchOfferSchema()),
});

export function faqPageSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
}

type ArticleFacts = { slug: string; title: string; description?: string; publishedAt?: string; updatedAt?: string; image: string; section?: string; sources?: readonly { title: string; url: string }[] };

/** Static and CMS articles use the same shape, so moving one into the CMS doesn’t change its markup. */
export function articleSchema({ slug, title, description, publishedAt, updatedAt, image, section, sources }: ArticleFacts) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${site.url}/blog/${slug}#article`,
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: updatedAt ?? publishedAt,
    inLanguage: "en-GB",
    articleSection: section,
    image: { "@type": "ImageObject", url: `${site.url}${image}`, width: 1200, height: 630 },
    author: { "@type": "Organization", name: "The CRISP team", url: `${site.url}/about#insights` },
    publisher: organization,
    mainEntityOfPage: `${site.url}/blog/${slug}`,
    isPartOf: { "@id": `${site.url}/blog#blog` },
    ...(sources?.length ? { citation: sources.map(({ title: name, url }) => ({ "@type": "CreativeWork", name, url })) } : {}),
  };
}

export const postSchema = (post: BlogPost) => articleSchema({ ...post, image: articleCard(post.slug), section: post.category });

/** The last item is the page itself, so it may leave out its path. */
export function breadcrumbSchema(items: readonly { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({ "@type": "ListItem", position: index + 1, name, ...(path ? { item: `${site.url}${path}` } : {}) })),
  };
}

export const blogSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${site.url}/blog#blog`,
  name: "CRISP Insights",
  url: `${site.url}/blog`,
  inLanguage: "en-GB",
  publisher: organization,
});
