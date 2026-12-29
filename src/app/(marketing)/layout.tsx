import { readPublishedGlobals } from "@/cms/public-content";
import type { Metadata } from "next";
import { brand, site } from "@/config/site";
import { ConsentProvider } from "@/components/crisp/ConsentProvider";
import "../globals.css";
import { Header } from "@/components/crisp/Header";
import { Footer } from "@/components/crisp/Footer";
import { MarketingScrollRestore } from "@/components/marketing/MarketingScrollRestore";
import { isHostedPreview } from "@/config/deployment";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const staticMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: "%s",
  },
  description:
    "CRISP is the marketing intelligence and editorial orchestration workflow that moves teams from generic AI drafts to brand-led, human-reviewed content and controlled CMS handoff.",
  icons: {
    icon: [
      { url: brand.favicon, sizes: "any" },
      { url: brand.icon192, type: "image/png", sizes: "192x192" },
    ],
    apple: brand.appleIcon,
  },
  openGraph: {
    siteName: site.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: brand.ogImage,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

export async function generateMetadata() {
  const globals = await readPublishedGlobals();
  return { ...staticMetadata, description: globals?.description ?? staticMetadata.description };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globals = await readPublishedGlobals();
  const preview = isHostedPreview();
  return (
    <html lang="en" className="h-full" data-hosted-preview={preview ? "true" : undefined}>
      <body className="flex min-h-full flex-col bg-[#F5F4ED] text-[#172522] antialiased">
        <ConsentProvider gaMeasurementId={gaMeasurementId} analyticsEnabled={!preview}>
          <MarketingScrollRestore />
          <Header editorialLinks={globals?.navigation} />
          <main tabIndex={-1} id="main-content" className="flex-1">{children}</main>
          <Footer editorialLinks={globals?.footer} />
        </ConsentProvider>
      </body>
    </html>
  );
}
