import type { LegalPageKey } from "./legal-pages";

/** Reader-facing context for the policy version published on 31 December 2026. */
export const legalContext: Record<LegalPageKey, string> = {
  privacy: "This notice covers both the marketing website and the CRISP application. The controls and processing can differ between them. Contact privacy@abl.international with questions or to exercise your rights.",
  cookies: "The website and the application are separate domains. The Cookie Preferences button on this page changes the website’s choice, not the application’s.",
  terms: "These updated terms apply to new agreements when accepted. They do not retroactively replace existing agreed terms or prices. The Pricing page shows the current offer; new subscriptions are agreed before payment.",
};
