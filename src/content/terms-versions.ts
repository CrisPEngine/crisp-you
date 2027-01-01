import type { LegalPageContent } from "./legal-pages";
import termsV1 from "./legal-terms/2026-12-31-v1.json";
import termsV2 from "./legal-terms/2026-12-31-v2.json";

/** An archive entry is append-only. A changed legal text gets a new version and URL, never a rewrite. */
export const TERMS_VERSIONS = {
  "2026-12-31-v1": {
    id: "crisp-terms-2026-12-31-v1",
    sha256: "aff75f0d2cd48200a5fa1af76d30939d20b49681eec88b4ff1c6b7907904b91b",
    page: termsV1,
  },
  "2026-12-31-v2": {
    id: "crisp-terms-2026-12-31-v2",
    sha256: "00fa37ba78d23cd74450bfe98d8e358a91c765aea1f456b3f4c92bb92e088ba3",
    page: termsV2,
  },
} as const satisfies Record<string, { id: string; sha256: string; page: LegalPageContent }>;

export type TermsVersion = keyof typeof TERMS_VERSIONS;
export const CURRENT_TERMS_VERSION: TermsVersion = "2026-12-31-v2";
export const currentTerms = TERMS_VERSIONS[CURRENT_TERMS_VERSION];
export const currentTermsPath = `/terms/${CURRENT_TERMS_VERSION}`;
export function findTermsVersion(version: string) {
  if (!Object.prototype.hasOwnProperty.call(TERMS_VERSIONS, version)) return null;
  return TERMS_VERSIONS[version as TermsVersion];
}
