import { readPublishedGlobals } from "@/cms/public-content";
import type { Metadata } from "next";
import { brand, site } from "@/config/site";
import { ConsentNotice, ConsentProvider } from "@/components/crisp/ConsentProvider";
import { consentScript } from "@/lib/consent-script";
import "../globals.css";
import { Header } from "@/components/crisp/Header";
import { Footer } from "@/components/crisp/Footer";
import { Toaster } from "@/components/crisp/Toaster";
import { PageTransition } from "@/components/crisp/PageTransition";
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
    "AI marketing software for businesses that want to grow. CRISP finds marketing opportunities, researches them and prepares website content and social posts for your approval.",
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
        alt: `${site.name}. ${site.tagline}`,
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
    <html lang="en" suppressHydrationWarning className="h-full" data-scroll-behavior="smooth" data-hosted-preview={preview ? "true" : undefined}>
      <head>
        <link rel="preload" href="/fonts/instrument-sans-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: consentScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-[#F5F4ED] text-[#172522] antialiased">
        <ConsentProvider gaMeasurementId={gaMeasurementId} analyticsEnabled={!preview}>
          <Header editorialLinks={globals?.navigation} />
          <ConsentNotice />
          <main tabIndex={-1} id="main-content" className="flex-1"><PageTransition>{children}</PageTransition></main>
          <Footer editorialLinks={globals?.footer} />
          <Toaster />
        </ConsentProvider>
      </body>
    </html>
  );
}
