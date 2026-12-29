import { site, brand, socialLinks } from "@/config/site";
import type { BlogPost } from "@/content/blog";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}${brand.icon512}`,
    email: site.contactEmail,
    slogan: site.tagline,
    parentOrganization: {
      "@type": "Organization",
      name: site.creator,
    },
    sameAs: socialLinks.map((link) => link.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description:
      "Your technology. Your AI. One intelligence layer. CRISP connects the tools and AI assistants a business already uses to what the business knows, then coordinates its marketing from opportunity to verified result.",
    publisher: {
      "@type": "Organization",
      name: site.creator,
    },
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: site.url,
    description:
      "The intelligence layer between a business’s existing technology, its AI assistants and its marketing. Holds business knowledge, finds opportunities, plans campaigns, coordinates research and editorial work, and records approvals and delivery.",
  };
}

export function faqPageSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: {
      "@type": "Organization",
      name: site.name,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}${brand.icon512}`,
      },
    },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    image: `${site.url}${brand.ogImage}`,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function blogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "CRISP Insights",
    url: `${site.url}/blog`,
    publisher: {
      "@type": "Organization",
      name: site.name,
    },
  };
}
