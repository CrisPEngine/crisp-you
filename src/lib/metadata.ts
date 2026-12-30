import type { Metadata } from "next";
import { brand, site } from "@/config/site";
import { isHostedPreview } from "@/config/deployment";

type PageMeta = {
  title: string;
  description: string;
  path?: string;
  /** A 1200×630 image, and what it shows. */
  image?: { src: string; alt: string };
  /** Present on articles only. */
  article?: { publishedAt?: string; updatedAt?: string; section?: string };
  noIndex?: boolean;
};

export function createMetadata({ title, description, path = "", image, article, noIndex = false }: PageMeta): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const card = { url: `${site.url}${image?.src ?? brand.ogImage}`, width: 1200, height: 630, alt: image?.alt ?? `${site.name}. ${site.tagline}` };
  const shared = { title, description, url, siteName: site.name, locale: "en_GB", images: [card] };

  return {
    title,
    description,
    openGraph: article
      ? { ...shared, type: "article", publishedTime: article.publishedAt, modifiedTime: article.updatedAt ?? article.publishedAt, section: article.section, authors: [`${site.url}/about`] }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [{ url: card.url, alt: card.alt }] },
    alternates: { canonical: url },
    robots: noIndex || isHostedPreview() ? { index: false, follow: false } : { index: true, follow: true },
  };
}
