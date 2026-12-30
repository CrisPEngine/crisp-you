/**
 * The one public offer. Every price on the site, in its structured data and in the llms files comes from here.
 *
 * This is what we tell people before they buy. It isn’t a subscription system: the application owns plans,
 * payments and entitlements. Once WEBSITE_COMMERCIAL_LAUNCH is on, the site shows the application’s approved
 * catalogue (src/lib/catalogue.ts) and stops using this file, so the two can never disagree.
 *
 * Only public prices belong here. A price agreed privately with a customer never goes in this repository.
 */
export type OfferState =
  /** New customers can ask for the launch price. */
  | "available"
  /** The launch price has closed. New customers pay the standard price. */
  | "ended"
  /** No price is shown. People talk to us. */
  | "unavailable";

/**
 * Places in the launch offer. Reserved means set aside for businesses we’ve invited. Allocated means confirmed
 * for customers who came through the public offer. Update the counts from the approved record, never by guesswork.
 */
export type OfferCapacity = { total: number; reserved: number; allocated: number; countedOn: string; approvedBy: string };
export type OfferWindow = { startsAt: string; endsAt: string; approvedBy: string };
export type LaunchOffer = {
  /** Change this whenever a price or a condition changes. */
  version: string;
  product: string; currency: "USD"; interval: "month";
  launchMinor: number; standardMinor: number;
  state: OfferState;
  /** Public paid-customer cohort; verified reservations and allocations remain separate. */
  firstPayingCustomers: number;
  capacity: OfferCapacity | null;
  window: OfferWindow | null;
};

export const launchOffer: LaunchOffer = {
  version: "core-launch-2",
  product: "CRISP Core", currency: "USD", interval: "month",
  launchMinor: 2900, standardMinor: 4900,
  state: "available",
  // Founder confirmed the first 50 paying customers, with no date deadline.
  firstPayingCustomers: 50,
  // Do not display a remaining count or fill the bar until real paid reservations/allocations are reconciled.
  capacity: null,
  window: null,
};

const whole = (value: number) => Number.isInteger(value) && value >= 0;

/** The capacity bar’s numbers, or null if they’re missing or don’t add up. A wrong count shows nothing. */
export function capacityView({ capacity, firstPayingCustomers }: LaunchOffer) {
  if (!capacity) return null;
  const { total, reserved, allocated, countedOn, approvedBy } = capacity;
  if (![total, reserved, allocated].every(whole) || total < 1 || total !== firstPayingCustomers || reserved + allocated > total || !approvedBy || Number.isNaN(Date.parse(countedOn))) return null;
  const part = (value: number) => value / total * 100;
  return { total, reserved, allocated, left: total - reserved - allocated, reservedPart: part(reserved), allocatedPart: part(allocated), countedOn };
}

/** What the offer is right now. An end date or a full cohort closes it without anyone editing the site. */
export function offerState(offer: LaunchOffer, now = Date.now()): OfferState {
  if (offer.state !== "available") return offer.state;
  if (!whole(offer.firstPayingCustomers) || offer.firstPayingCustomers < 1) return "unavailable";
  if (offer.window) {
    const from = Date.parse(offer.window.startsAt), to = Date.parse(offer.window.endsAt);
    if (!offer.window.approvedBy || Number.isNaN(from) || Number.isNaN(to) || from >= to) return "unavailable";
    if (now < from) return "unavailable";
    if (now >= to) return "ended";
  }
  if (offer.capacity) {
    const view = capacityView(offer);
    if (!view) return "unavailable";
    if (view.left === 0) return "ended";
  }
  return "available";
}

/** “US$29”. */
export const money = (minor: number) => `US$${minor % 100 ? (minor / 100).toFixed(2) : minor / 100}`;

/** The offer in words, for pages, FAQs, metadata and the llms files. */
export function offerWords(offer: LaunchOffer = launchOffer, now = Date.now()) {
  const state = offerState(offer, now);
  const launch = money(offer.launchMinor), standard = money(offer.standardMinor);
  const saving = money(offer.standardMinor - offer.launchMinor);
  const percent = Math.round((1 - offer.launchMinor / offer.standardMinor) * 100);
  const requests = "Asking for access isn’t a purchase, and it doesn’t hold a place.";
  if (state === "unavailable") return { state, launch, standard, saving, percent, price: null, short: "Ask us for the current price", sentence: "We’ll confirm the current price with you in writing before you commit.", limit: "", requests } as const;
  if (state === "ended") return { state, launch, standard, saving, percent, price: standard, short: `${standard} a month`, sentence: `${offer.product} is ${standard} a month. The launch offer has closed.`, limit: "The launch offer has closed.", requests } as const;
  return {
    state, launch, standard, saving, percent, price: launch,
    short: `${launch} a month at launch. Standard price ${standard}`,
    sentence: `${offer.product} is ${launch} a month in our launch offer. The standard price will be ${standard} a month once the offer closes.`,
    limit: `For the first ${offer.firstPayingCustomers} paying customers.`,
    requests,
  } as const;
}
