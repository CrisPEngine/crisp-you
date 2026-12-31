import { sales, talkHref } from "./commercial";

/**
 * CRISP canonical site configuration.
 * Canonical production domain: https://crisp.you
 * Master brand: CRISP | Tagline: Intelligence. Orchestrated.
 */
export const site = {
  name: "CRISP",
  legacyName: "CRISP Content Engine",
  tagline: "Intelligence. Orchestrated.",
  legalName: "ABL International (FZE)",
  licenceNumber: "3637",
  licensingAuthority: "Sharjah Research Technology & Innovation Park (SRTIP) Free Zone Authority",
  registeredAddress: "Block B – B19-005, SRTIP, Sharjah, United Arab Emirates",
  creator: "CrisP Digital",
  // Published on crispdigital.io/about.
  founder: "Chris Pascoe",
  creatorUrl: "https://www.crispdigital.io",
  contactEmail: "enquiries@crispdigital.io",
  privacyEmail: "privacy@abl.international",
  legalEmail: "legal@abl.international",
  url: "https://crisp.you",
  // Verified existing application URL (HTTP 200 confirmed 28 Dec 2026)
  appUrl: "https://app.crispdigital.io",
  loginUrl: "https://app.crispdigital.io/sign-in",
  // Every "Sign in" on the site opens the application itself. /login stays for old links and bookmarks.
  signInHref: "https://app.crispdigital.io/sign-in",
  /** The enquiry form. Buttons use `cta.href`, which follows the launch switch. */
  talkHref,
  contactUrl: "mailto:enquiries@crispdigital.io",
} as const;

export const brand = {
  horizontalAlpine: "/brand/logos/crisp-horizontal-alpine.svg",
  horizontalMineral: "/brand/logos/crisp-horizontal-mineral.svg",
  horizontalObsidian: "/brand/logos/crisp-horizontal-obsidian.svg",
  horizontalSummit: "/brand/logos/crisp-horizontal-summit.svg",
  verticalAlpine: "/brand/logos/crisp-vertical-alpine.svg",
  verticalMineral: "/brand/logos/crisp-vertical-mineral.svg",
  monogramAlpine: "/brand/logos/crisp-monogram-alpine.svg",
  monogramMineral: "/brand/logos/crisp-monogram-mineral.svg",
  monogramSummit: "/brand/logos/crisp-monogram-summit.svg",
  favicon: "/brand/icons/crisp-favicon.ico",
  appleIcon: "/brand/icons/crisp-180.png",
  icon192: "/brand/icons/crisp-192.png",
  icon512: "/brand/icons/crisp-512.png",
  ridgeline1536: "/brand/imagery/crisp-mineral-ridgeline-1536.webp",
  ridgeline768: "/brand/imagery/crisp-mineral-ridgeline-768.webp",
  ogImage: "/brand/crisp-social-3.jpg",
  // Legacy aliases retained for backward compatibility
  logo: "/brand/logos/crisp-horizontal-alpine.svg",
  wordmark: "/brand/logos/crisp-wordmark-alpine.svg",
} as const;

/**
 * Public profiles of the company behind CRISP. CRISP has none of its own yet.
 * Checked 30 Dec 2026. X (@crisp_digi) is a personal founder account, and Instagram (@crisp_digital)
 * hasn’t been confirmed as a company profile, so neither is listed.
 */
export const parentProfiles = [
  { label: "CrisP Digital on LinkedIn", href: "https://www.linkedin.com/company/crispdigital/" },
] as const;

export const footerLinks = [
  ...parentProfiles,
  { label: "CrisP Digital Insights", href: "https://www.crispdigital.io/insights" },
] as const;

/** The words and target of the main button follow the launch switch in commercial.ts. */
export const cta = {
  primary: sales.primary,
  href: sales.primaryHref,
  signIn: "Sign in",
} as const;
