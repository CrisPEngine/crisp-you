import type { Metadata } from "next";
import { brand, site } from "@/config/site";
import { formatPlatformText } from "@/config/channels";
import { isHostedPreview } from "@/config/deployment";

type PageMeta = {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path = "",
  ogImage = brand.ogImage,
  noIndex = false,
}: PageMeta): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const url = `${site.url}${normalizedPath}`;
  const imageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${site.url}${ogImage}`;
  const formattedDescription = formatPlatformText(description);
  const formattedTitle = formatPlatformText(title);

  return {
    title: formattedTitle,
    description: formattedDescription,
    openGraph: {
      title: formattedTitle,
      description: formattedDescription,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_GB",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: formattedTitle,
      description: formattedDescription,
      images: [imageUrl],
    },
    alternates: {
      canonical: url,
    },
    robots: noIndex || isHostedPreview()
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
