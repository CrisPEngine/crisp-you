import { selling } from "../config/commercial";
import type { LegalPageKey } from "./legal-pages";

/**
 * Facts a reader needs beside a policy whose approved wording predates the current name and website.
 * Shown apart from the policy and not part of it. Remove each one when approved wording replaces it.
 */
const renamed = (document: string) => `CRISP is the new name for CRISP Content Engine, the name ${document} uses.`;

export const legalContext: Record<LegalPageKey, string> = {
  privacy: `${renamed("this policy")} The “access request form” it describes is now the enquiry form on the Contact page.`,
  cookies: renamed("this policy"),
  terms: renamed("these terms") + (selling ? "" : " You can’t buy a plan on this website at the moment, and it doesn’t list prices. If you already have a plan, the billing area of the app shows what it includes. If you’d like to become a customer, talk to us."),
};
