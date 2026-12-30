import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveSalesState, sales, salesCopyFor, salesState } from "../src/config/commercial";
import { cta } from "../src/config/site";
import { exampleCatalogue } from "../src/content/example-catalogue";
import { core, modules, planned, building } from "../src/content/roadmap";
import { campaignFields, publicAddress, startAddress } from "../src/lib/attribution";
import { isCurrent, isFresh, parseCatalogue, price } from "../src/lib/catalogue";
import { capacityView, foundingTerms, launchOffer, offerState, offerWords, type LaunchOffer } from "../src/config/offer";
import { softwareApplicationSchema } from "../src/lib/schema";

/** The example plans with real-looking fields, to test the rules for an approved catalogue. No price here is proposed. */
type Json = Record<string, unknown>;
type Draft = Json & { plans: (Json & { offers: Json[] })[] };
const approved = (change: (draft: Draft) => void = () => {}) => {
  const draft = structuredClone(exampleCatalogue) as unknown as Draft;
  draft.status = "approved";
  for (const { offers } of draft.plans) for (const offer of offers) offer.currency = "EUR";
  change(draft);
  return draft;
};

test("the site sells only when the switch is exactly true", () => {
  for (const value of [undefined, "", "false", "TRUE", "1", "yes", " true"]) assert.equal(resolveSalesState(value), "enquiry");
  assert.equal(resolveSalesState("true"), "selling");
  assert.equal(cta.primary, sales.primary);
  assert.equal(cta.href, salesState === "selling" ? "/pricing#plans" : "/contact#request-access");
  assert.equal(salesCopyFor("enquiry").primary, "Get launch access");
  assert.deepEqual([salesCopyFor("selling").primary, salesCopyFor("selling").pricingLink], ["Get started", "Choose your plan"]);
});

test("buying online is available only in the selling state", () => {
  assert.equal(building.some(({ id }) => id === "checkout"), salesState === "enquiry");
  assert.equal(core.some(({ id }) => id === "checkout"), false);
  for (const { status } of modules) assert.equal(status, "Planned");
  assert.ok(planned.some(({ id }) => id === "byok"));
});

test("an approved catalogue is read as it is", () => {
  const catalogue = parseCatalogue(approved());
  assert.equal(catalogue.plans.length, 3);
  assert.equal(price(catalogue.plans[0].offers[0]), "€111");
  assert.equal(price({ amountMinor: 1250, currency: "EUR" }), "€12.50");
  assert.equal(price({ amountMinor: 1250, currency: "JPY" }), "JP¥1,250");
});

test("a catalogue that isn’t right is refused whole", () => {
  const refused: [string, (draft: Draft) => void][] = [
    ["not approved", (d) => { d.status = "draft"; }],
    ["example plans", (d) => { d.status = "example"; }],
    ["another version", (d) => { d.schemaVersion = 2; }],
    ["test currency", (d) => { d.plans[0].offers[0].currency = "XTS"; }],
    ["two currencies", (d) => { d.plans[0].offers[0].currency = "USD"; }],
    ["no price", (d) => { d.plans[0].offers[0].amountMinor = 0; }],
    ["price as text", (d) => { d.plans[0].offers[0].amountMinor = "111.00"; }],
    ["part of a penny", (d) => { d.plans[0].offers[0].amountMinor = 11.5; }],
    ["Stripe price ID", (d) => { d.plans[0].offers[0].offerId = "price_1AbCdEfGhIjKlMnOp"; }],
    ["private ID in an unused field", (d) => { d.plans[0].note = "prod_AbCdEfGh1234"; }],
    ["key in an unused field", (d) => { d.debug = { key: "sk_live_AbCdEfGh1234" }; }],
    ["repeated offer", (d) => { d.plans[1].offers[0].offerId = d.plans[0].offers[0].offerId; }],
    ["two monthly offers", (d) => { d.plans[0].offers[1].interval = "month"; }],
    ["markup", (d) => { d.plans[0].name = "<b>One</b>"; }],
    ["own-key funding before it’s available", (d) => { d.plans[0].funding = ["own-key"]; }],
    ["no allowances", (d) => { d.plans[0].allowances = []; }],
    ["unlimited work", (d) => { d.plans[0].allowances = [{ name: "Articles", included: null, per: "month", atLimit: "stops" }]; }],
    ["no terms", (d) => { delete d.terms; }],
    ["no plans", (d) => { d.plans = []; }],
  ];
  for (const [name, change] of refused) assert.throws(() => parseCatalogue(approved(change)), /Plan catalogue refused/, name);
});

test("an offer disappears when it ends", () => {
  const ends = "2027-03-01T00:00:00Z";
  const input = approved((d) => { d.plans[1].offers = [{ ...d.plans[1].offers[0], special: { name: "Founding", endsAt: ends, priceHeld: true } }]; });
  assert.equal(parseCatalogue(input, Date.parse(ends) - 1).plans.length, 3);
  assert.equal(parseCatalogue(input, Date.parse(ends)).plans.length, 2);
});

test("an old price or an ended offer can’t be chosen", () => {
  const at = Date.parse("2027-01-01T12:00:00Z");
  assert.deepEqual([0, 14, 16, -16].map((minutes) => isFresh(at, at + minutes * 60_000)), [true, true, false, false]);
  assert.equal(isFresh(Number.NaN, at), false);
  const offer = { offerId: "one", interval: "month", currency: "EUR", amountMinor: 1, tax: "added", special: { name: "Founding", endsAt: "2027-01-01T12:05:00Z", priceHeld: true } } as const;
  assert.deepEqual([isCurrent(offer, at), isCurrent(offer, at + 300_000)], [true, false]);
});

test("prices reach search engines only from an approved catalogue that’s open", () => {
  const schema = (value?: Parameters<typeof softwareApplicationSchema>[0]) => JSON.stringify(softwareApplicationSchema(value));
  if (salesState === "selling") assert.doesNotMatch(schema(), /offers/);
  else assert.match(schema(), /"price":"29.00","priceCurrency":"USD","availability":"https:\/\/schema.org\/LimitedAvailability"/);
  assert.doesNotMatch(schema(parseCatalogue(exampleCatalogue, undefined, true)), /offers/);
  assert.doesNotMatch(schema(parseCatalogue(approved((d) => { d.checkout = "closed"; }))), /offers/);
  assert.match(schema(parseCatalogue(approved())), /"price":"111.00","priceCurrency":"EUR"/);
});

test("campaign details are short codes and nothing else", () => {
  assert.deepEqual(campaignFields("?utm_source=LinkedIn&utm_medium=social&utm_campaign=spring_launch&ref=partner-one"), { utm_source: "linkedin", utm_medium: "social", utm_campaign: "spring_launch" });
  for (const value of ["someone@example.com", "https://example.com", "a b", "07700900123", "ref-07700900123", "<script>", "x".repeat(41), "../admin"])
    assert.deepEqual(campaignFields(`?utm_source=${encodeURIComponent(value)}`), {}, value);
  assert.equal(publicAddress("https://crisp.you/pricing?email=a%40b.com&utm_source=news&token=abc#plans"), "https://crisp.you/pricing?utm_source=news#plans");
});

test("the application receives an offer name, never a price or a return address", () => {
  const id = "00000000-0000-4000-8000-000000000000";
  const url = new URL(startAddress("core-monthly-v1", "2027-01", { id, at: 0, utm_source: "news", utm_campaign: "someone@example.com" }));
  assert.equal(url.origin + url.pathname, "https://app.crispdigital.io/start");
  assert.deepEqual(Object.fromEntries(url.searchParams), { offer: "core-monthly-v1", catalogue: "2027-01", utm_source: "news", visit: id });
});

test("the launch offer states two public prices and the difference between them", () => {
  assert.deepEqual([launchOffer.launchMinor, launchOffer.standardMinor, launchOffer.currency], [2900, 4900, "USD"]);
  const words = offerWords();
  assert.deepEqual([words.launch, words.standard, words.saving, words.percent], ["US$29", "US$49", "US$20", 41]);
  assert.match(words.sentence, /standard price is/);
  assert.equal(launchOffer.firstPayingCustomers, 50);
  assert.equal(words.limit, "For our first 50 paying customers.");
  assert.equal(offerState(launchOffer, Date.parse("2028-01-01T00:00:00Z")), "available");
  assert.equal(capacityView(launchOffer), null);
  assert.match(words.requests, /isn’t a purchase/);
});

test("the capacity bar needs approved counts that add up", () => {
  assert.equal(launchOffer.capacity, null);
  assert.equal(launchOffer.window, null);
  const counted = (capacity: Partial<NonNullable<LaunchOffer["capacity"]>>): LaunchOffer => ({ ...launchOffer, firstPayingCustomers: 10, capacity: { total: 10, reserved: 5, allocated: 1, countedOn: "2027-01-05", approvedBy: "Example", ...capacity } });
  assert.deepEqual([capacityView(counted({}))?.left, capacityView(counted({}))?.reservedPart], [4, 50]);
  for (const wrong of [{ reserved: 10, allocated: 1 }, { allocated: -1 }, { total: 0, reserved: 0, allocated: 0 }, { total: 11 }, { allocated: 1.5 }, { approvedBy: "" }, { countedOn: "soon" }]) {
    assert.equal(capacityView(counted(wrong)), null, JSON.stringify(wrong));
    assert.equal(offerState(counted(wrong)), "unavailable", JSON.stringify(wrong));
  }
  assert.equal(offerState(counted({ allocated: 5 })), "ended");
});

test("the founding terms say how the rate is kept and lost", () => {
  const { sentence, limit, keep } = offerWords();
  assert.equal(`${sentence} ${keep}`, "CRISP Core is US$29/month for our first 50 paying customers. The standard price is US$49/month. Keep your founding rate while your Core subscription remains active.");
  assert.equal(limit, "For our first 50 paying customers.");
  const text = foundingTerms.map((row) => row.join(" ")).join(" ");
  for (const topic of [/cancel/i, /come back/i, /change plan/i, /add-ons/i, /isn’t lifetime access/, /doesn’t include unlimited AI/]) assert.match(text, topic);
  // An amount here would be a second source for the price.
  assert.doesNotMatch(text, /\$|\d/);
});

test("the launch price closes on its date and never stays up afterwards", () => {
  const dated: LaunchOffer = { ...launchOffer, window: { startsAt: "2027-01-01T00:00:00Z", endsAt: "2027-02-01T00:00:00Z", approvedBy: "Example" } };
  const at = (iso: string) => offerState(dated, Date.parse(iso));
  assert.deepEqual([at("2026-12-31T00:00:00Z"), at("2027-01-15T00:00:00Z"), at("2027-02-01T00:00:00Z")], ["unavailable", "available", "ended"]);
  const ended = offerWords(dated, Date.parse("2027-02-01T00:00:00Z"));
  assert.equal(ended.price, "US$49");
  assert.doesNotMatch(ended.sentence + ended.short, /29/);
  assert.equal(offerWords({ ...launchOffer, state: "unavailable" }).price, null);
});
