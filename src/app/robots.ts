import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { isHostedPreview } from "@/config/deployment";

export default function robots(): MetadataRoute.Robots {
  if (isHostedPreview()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/editorial-preview", "/api/cms", "/api/content", "/creative-review"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
