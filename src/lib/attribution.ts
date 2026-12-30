import { selling } from "../config/commercial";
import { site } from "../config/site";

/**
 * Which campaign brought someone here. Kept only after a visitor accepts optional storage,
 * and only once the site is selling. It never holds a name, an email address, a page address or
 * anything typed into a form. It grants no discount, reward or marketing permission.
 */
const KEY = "crisp_attribution_v1";
const KEEP_FOR = 90 * 86_400_000;
/**
 * The only address parameters the website, its analytics and the application are allowed to see.
 * Referral codes are left out on purpose, so none reaches analytics or a log.
 */
const allowed = ["utm_source", "utm_medium", "utm_campaign"] as const;
type Field = (typeof allowed)[number];
export type Attribution = Partial<Record<Field, string>> & { id: string; at: number };

/** Short codes only. An email address, a web address, a sentence or a long number doesn’t match. */
const safe = (value: string | null) => {
  const code = value?.trim().toLowerCase();
  return code && /^[a-z][a-z0-9_-]{0,39}$/.test(code) && !/\d{7,}/.test(code) ? code : undefined;
};

export function campaignFields(search: string): Partial<Record<Field, string>> {
  const params = new URLSearchParams(search);
  return Object.fromEntries(allowed.flatMap((field) => { const value = safe(params.get(field)); return value ? [[field, value]] : []; }));
}

/** The same address with every other parameter removed, so analytics can’t collect one. */
export function publicAddress(href: string) {
  const url = new URL(href);
  url.search = new URLSearchParams(campaignFields(url.search) as Record<string, string>).toString();
  return url.href;
}

let arrived: Partial<Record<Field, string>> | undefined;
/** Remembers the arrival in this tab only, in case the visitor accepts later. Nothing is stored. */
export function noteArrival() { arrived ??= campaignFields(window.location.search); }

function read(): Attribution | undefined {
  try {
    const stored = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Attribution | null;
    if (stored && typeof stored.id === "string" && /^[\da-f-]{36}$/.test(stored.id) && Date.now() - stored.at < KEEP_FOR) return stored;
    window.localStorage.removeItem(KEY);
  } catch { /* Storage unavailable */ }
}

/** The most recent campaign wins. Arriving without one keeps what was there. */
export function keepAttribution() {
  if (!selling || !arrived) return;
  const stored = read();
  if (stored && !Object.keys(arrived).length) return;
  try { window.localStorage.setItem(KEY, JSON.stringify({ ...arrived, id: stored?.id ?? crypto.randomUUID(), at: Date.now() })); } catch { /* Storage unavailable */ }
}

export function forgetAttribution() {
  try { window.localStorage.removeItem(KEY); } catch { /* Storage unavailable */ }
}

/**
 * Where a chosen plan continues. The application looks the offer up again and decides the price.
 * Nothing here is proof of a price, a customer or a payment.
 */
export function startAddress(offerId: string, catalogueVersion: string, attribution?: Attribution) {
  const url = new URL("/start", site.appUrl);
  url.searchParams.set("offer", offerId);
  url.searchParams.set("catalogue", catalogueVersion);
  if (attribution) {
    for (const field of allowed) { const value = safe(attribution[field] ?? null); if (value) url.searchParams.set(field, value); }
    url.searchParams.set("visit", attribution.id);
  }
  return url.href;
}

export const currentAttribution = () => selling ? read() : undefined;
