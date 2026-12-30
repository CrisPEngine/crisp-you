/**
 * Made-up plans for testing the plan selector and for the protected launch preview. They aren’t proposals.
 * The prices use XTS, the currency code reserved for testing, so they can’t be mistaken for real ones.
 */
const allowance = (name: string, included: number, atLimit = "stops") => ({ name, included, per: "month", atLimit });
const offers = (id: string, month: number, year: number) => [
  { offerId: `${id}-monthly-v1`, interval: "month", currency: "XTS", amountMinor: month, tax: "added" },
  { offerId: `${id}-yearly-v1`, interval: "year", currency: "XTS", amountMinor: year, tax: "added" },
];

export const exampleCatalogue = {
  schemaVersion: 1, status: "example", version: "example-1", checkout: "open",
  terms: { renews: "automatically", cancel: "end_of_period", termsVersion: "example-terms-1" },
  plans: [
    {
      id: "example-one", version: 1, name: "Example one", summary: "For a business that uses its own AI assistant.", recommended: false, workspaces: 1, people: 2,
      allowances: [allowance("Articles", 11), allowance("Research runs", 22), allowance("Agent tasks", 33)], funding: ["external-assistant"], offers: offers("example-one", 11100, 111100),
    },
    {
      id: "example-two", version: 1, name: "Example two", summary: "For a team that wants CRISP to do the preparation.", recommended: true, workspaces: 2, people: 5,
      allowances: [allowance("Articles", 44), allowance("Research runs", 55), allowance("Agent tasks", 66), allowance("CRISP-managed AI credits", 777, "asks")], funding: ["external-assistant", "crisp-managed"],
      offers: offers("example-two", 22200, 222200).map((offer) => ({ ...offer, special: { name: "Example founding price", endsAt: "2099-01-31T00:00:00Z", priceHeld: true } })),
    },
    {
      id: "example-three", version: 1, name: "Example three", summary: "For several brands managed from one place.", recommended: false, workspaces: 8, people: 12,
      allowances: [allowance("Articles", 88), allowance("Research runs", 99), allowance("Agent tasks", 111), allowance("CRISP-managed AI credits", 2222, "asks")], funding: ["external-assistant", "crisp-managed"], offers: offers("example-three", 33300, 333300),
    },
  ],
};
