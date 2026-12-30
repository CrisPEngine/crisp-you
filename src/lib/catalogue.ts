import { site } from "../config/site";
import { stage } from "../content/roadmap";

/**
 * The approved plan catalogue. CRISP’s billing system owns it; the website only displays it.
 * The agreed format is described in docs/COMMERCIAL-LAUNCH.md. Anything that doesn’t match is refused
 * whole, because a half-understood price is worse than no price.
 */
export type Interval = "month" | "year";
export type Funding = "external-assistant" | "crisp-managed" | "own-key";
export type Offer = {
  offerId: string; interval: Interval; currency: string; amountMinor: number; tax: "added" | "included";
  /** A founding or other limited offer. */
  special?: { name: string; endsAt?: string; priceHeld: boolean };
};
export type Allowance = { name: string; included: number; per: Interval; atLimit: "stops" | "asks" };
export type Plan = {
  id: string; version: number; name: string; summary: string; recommended: boolean;
  workspaces: number; people: number; allowances: Allowance[]; funding: Funding[]; offers: Offer[];
};
export type Catalogue = {
  schemaVersion: 1; status: "approved" | "example"; version: string; checkout: "open" | "closed";
  terms: { renews: "automatically"; cancel: "end_of_period"; termsVersion: string };
  plans: Plan[];
};
/** A catalogue, and when the application sent it. */
export type Reading = { catalogue: Catalogue; readAt: number };

/** How old a price may be and still lead to a checkout. */
export const FRESH_FOR = 15 * 60_000;
/** Checked in the visitor’s browser, at the moment it matters. A wrong clock on either side counts as stale. */
export const isFresh = (readAt: number, now: number) => Math.abs(now - readAt) <= FRESH_FOR;
export const isCurrent = (offer: Offer, now: number) => !offer.special?.endsAt || Date.parse(offer.special.endsAt) > now;

class Refused extends Error {}
function need(ok: unknown, what: string): asserts ok { if (!ok) throw new Refused(`Plan catalogue refused: ${what}`); }
type Raw = Record<string, unknown>;
const object = (value: unknown, what: string): Raw => { need(value && typeof value === "object" && !Array.isArray(value), what); return value as Raw; };
const text = (value: unknown, max: number, what: string) => { need(typeof value === "string" && value.trim() === value && value.length > 0 && value.length <= max && !/[<>\u0000-\u001f]/.test(value), what); return value as string; };
const count = (value: unknown, what: string) => { need(Number.isSafeInteger(value) && (value as number) >= 0, what); return value as number; };
const list = (value: unknown, max: number, what: string) => { need(Array.isArray(value) && value.length > 0 && value.length <= max, what); return value as unknown[]; };
const one = <T extends string>(value: unknown, options: readonly T[], what: string) => { need(options.includes(value as T), what); return value as T; };
const distinct = (values: readonly string[], what: string) => need(new Set(values).size === values.length, what);

/** Public names for an offer or plan. A Stripe price or product ID must never reach the website. */
const publicId = (value: unknown, what: string) => { need(typeof value === "string" && /^[a-z0-9][a-z0-9-]{2,63}$/.test(value) && !/^(price|prod|plan|sub|cus)[-_]?[0-9a-z]{14,}$/i.test(value), what); return value as string; };

export function parseCatalogue(input: unknown, now = Date.now(), allowExample = false): Catalogue {
  const raw = object(input, "not an object");
  // The website never needs these. If one arrives, the application has published something by mistake.
  need(!/["\s](price|prod|cus|sub|si|pi|cs|in|acct|sk|rk|pk|whsec)_[A-Za-z0-9_]{8,}/.test(JSON.stringify(raw)), "a private identifier");
  need(raw.schemaVersion === 1, "unknown schemaVersion");
  const status = one(raw.status, allowExample ? ["approved", "example"] : ["approved"], "not approved");
  const terms = object(raw.terms, "terms");
  const plans = list(raw.plans, 6, "plans").map((entry): Plan => {
    const plan = object(entry, "plan");
    const id = publicId(plan.id, "plan id");
    const offers = list(plan.offers, 6, `${id} offers`).flatMap((item): Offer[] => {
      const offer = object(item, `${id} offer`);
      const currency = text(offer.currency, 3, `${id} currency`);
      // XTS is the ISO code reserved for testing. Example prices must use it, and real ones can’t.
      need(/^[A-Z]{3}$/.test(currency) && (currency === "XTS") === (status === "example"), `${id} currency`);
      const amountMinor = count(offer.amountMinor, `${id} amount`);
      need(amountMinor > 0, `${id} amount`);
      const special = offer.special === undefined || offer.special === null ? undefined : object(offer.special, `${id} special offer`);
      const endsAt = special?.endsAt === undefined || special.endsAt === null ? undefined : text(special.endsAt, 30, `${id} offer end`);
      if (endsAt) {
        const end = Date.parse(endsAt);
        need(/^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(endsAt) && Number.isFinite(end), `${id} offer end`);
        if (end <= now) return [];
      }
      if (special) need(typeof special.priceHeld === "boolean", `${id} price held`);
      return [{
        offerId: publicId(offer.offerId, `${id} offer id`), interval: one(offer.interval, ["month", "year"], `${id} interval`), currency, amountMinor,
        tax: one(offer.tax, ["added", "included"], `${id} tax`),
        ...(special ? { special: { name: text(special.name, 40, `${id} offer name`), endsAt, priceHeld: special.priceHeld as boolean } } : {}),
      }];
    });
    distinct(offers.map(({ interval }) => interval), `${id} has two current offers for one interval`);
    const funding = list(plan.funding, 3, `${id} funding`).map((item) => one<Funding>(item, ["external-assistant", "crisp-managed", "own-key"], `${id} funding`));
    distinct(funding, `${id} funding`);
    // A plan can’t sell something the capability registry says isn’t available.
    need(!funding.includes("own-key") || stage("byok") === "Available", `${id} includes own-key funding, which isn’t available`);
    return {
      id, version: count(plan.version, `${id} version`), name: text(plan.name, 40, `${id} name`), summary: text(plan.summary, 160, `${id} summary`),
      recommended: plan.recommended === true, workspaces: count(plan.workspaces, `${id} workspaces`), people: count(plan.people, `${id} people`),
      allowances: list(plan.allowances, 8, `${id} allowances`).map((item) => {
        const allowance = object(item, `${id} allowance`);
        return { name: text(allowance.name, 60, `${id} allowance name`), included: count(allowance.included, `${id} allowance`), per: one(allowance.per, ["month", "year"], `${id} allowance period`), atLimit: one(allowance.atLimit, ["stops", "asks"], `${id} allowance limit`) };
      }),
      funding, offers,
    };
  }).filter(({ offers }) => offers.length);
  need(plans.length, "no current offers");
  distinct(plans.map(({ id }) => id), "a plan is listed twice");
  distinct(plans.flatMap(({ offers }) => offers.map(({ offerId }) => offerId)), "an offer is listed twice");
  need(plans.filter(({ recommended }) => recommended).length <= 1, "two recommended plans");
  need(new Set(plans.flatMap(({ offers }) => offers.map(({ currency }) => currency))).size === 1, "more than one currency");
  return {
    schemaVersion: 1, status, version: publicId(raw.version, "version"), checkout: one(raw.checkout, ["open", "closed"], "checkout"),
    terms: { renews: one(terms.renews, ["automatically"], "renewal"), cancel: one(terms.cancel, ["end_of_period"], "cancellation"), termsVersion: publicId(terms.termsVersion, "terms version") },
    plans,
  };
}

const live = `${site.appUrl}/api/public/catalogue/v1`;

/** A rehearsal may read a catalogue from this computer. A hosted site only ever reads the application’s. */
function source() {
  const local = process.env.WEBSITE_PLAN_CATALOGUE_REHEARSAL;
  if (!local || process.env.VERCEL) return { url: live, rehearsal: false };
  const url = new URL(local);
  need(url.protocol === "http:" && ["127.0.0.1", "localhost"].includes(url.hostname), "a rehearsal catalogue must be on this computer");
  return { url: url.href, rehearsal: true };
}

/** Throws if there’s no valid, current catalogue. */
async function read(): Promise<Reading> {
  const { url, rehearsal } = source();
  const response = await fetch(url, { headers: { accept: "application/json" }, redirect: "error", credentials: "omit", signal: AbortSignal.timeout(6000), next: { revalidate: 300 } });
  need(response.ok, `HTTP ${response.status}`);
  const body = await response.text();
  need(body.length <= 64_000, "too large");
  let json: unknown;
  try { json = JSON.parse(body); } catch { need(false, "not JSON"); }
  // The application’s own time, so a copy kept by a cache in between counts from when it was sent.
  const readAt = Date.parse(response.headers.get("date") ?? "");
  need(isFresh(readAt, Date.now()), "out of date");
  return { catalogue: parseCatalogue(json, Date.now(), rehearsal), readAt };
}

/**
 * A selling build with no catalogue stops, so the site that’s already live stays live. A running site
 * gets nothing back, and shows no plans: an old price must never lead to a payment.
 */
export async function readCatalogue(): Promise<Reading | undefined> {
  try {
    return await read();
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") throw error;
    console.error(error instanceof Refused ? error.message : "Plan catalogue refused: no answer");
  }
}

const digits = (currency: string) => new Intl.NumberFormat("en-GB", { style: "currency", currency }).resolvedOptions().maximumFractionDigits ?? 2;
export const minorToDecimal = (amountMinor: number, currency: string) => (amountMinor / 10 ** digits(currency)).toFixed(digits(currency));
export function price({ amountMinor, currency }: Pick<Offer, "amountMinor" | "currency">) {
  const amount = amountMinor / 10 ** digits(currency);
  return new Intl.NumberFormat("en-GB", { style: "currency", currency, minimumFractionDigits: Number.isInteger(amount) ? 0 : digits(currency) }).format(amount);
}
