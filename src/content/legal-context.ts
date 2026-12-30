import { selling } from "../config/commercial";
import type { LegalPageKey } from "./legal-pages";

/**
 * Facts a reader needs beside a policy whose approved wording predates the current name and website.
 * Shown apart from the policy and not part of it. Remove each one when approved wording replaces it.
 */
const renamed = (document: string) => `CRISP was called CRISP Content Engine until 2026. On 30 December 2026 we updated the name in ${document}. No other wording changed, so the date shown is still the date of the last full review.`;

export const legalContext: Record<LegalPageKey, string> = {
  privacy: `${renamed("this policy")} The “access request form” it describes is now the enquiry form on the Contact page.`,
  cookies: renamed("this policy"),
  terms: renamed("these terms") + (selling ? "" : " The Pricing page shows our current offer for new customers and how the founding rate works. The terms also mention a plan with no charge, which we no longer offer to new customers. You can’t buy online here yet: we confirm the price, usage, tax and terms with you in writing first. If you already have a plan, nothing here changes it, and the billing area of the app shows what it includes."),
};
