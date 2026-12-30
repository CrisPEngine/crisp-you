# Commercial launch: the website and the application

What the website does before and after CRISP goes on sale, and what the application needs to provide. The application owns plans, prices, checkout, subscriptions and entitlements. The website shows them and passes on a choice.

**Status:** the website side is built and tested against made-up plans. The two application addresses below are proposals and don't exist yet.

## Two states, one switch

| | `enquiry` (default) | `selling` |
| --- | --- | --- |
| Set by | `WEBSITE_COMMERCIAL_LAUNCH` absent, or anything but `true` | `WEBSITE_COMMERCIAL_LAUNCH=true`, then redeploy |
| Main button | Talk to us, to the enquiry form | Get started, to the plans |
| Second button | See CRISP in action | See CRISP in action |
| Menu and `/pricing` | "Plans": what's in CRISP Core, what we put in writing, how it starts | "Pricing": plans from the catalogue, "Choose your plan" |
| Contact | Talk to us | Talk to us |
| Sign in | Unchanged | Unchanged |
| Prices in structured data | None | From the approved catalogue, while checkout is open |
| Campaign details | Not stored | Stored for 90 days, only after consent |

The state is fixed when the site is built, so a page, its metadata and the browser code can't disagree. `/commercial-preview` shows the selling page with made-up plans on a protected preview. It returns 404 in Production.

## 1. Plan catalogue

`GET https://app.crispdigital.io/api/public/catalogue/v1`

Public, read-only JSON with no cookies, redirects or personal data. At most 64 KB, answered within six seconds. The website asks from its server, at most every five minutes.

```json
{
  "schemaVersion": 1,
  "status": "approved",
  "version": "catalogue-name",
  "checkout": "open",
  "terms": { "renews": "automatically", "cancel": "end_of_period", "termsVersion": "terms-name" },
  "plans": [
    {
      "id": "plan-name",
      "version": 1,
      "name": "Shown to customers",
      "summary": "One line, up to 160 characters",
      "recommended": false,
      "workspaces": 0,
      "people": 0,
      "allowances": [{ "name": "Articles", "included": 0, "per": "month", "atLimit": "stops" }],
      "funding": ["external-assistant", "crisp-managed"],
      "offers": [
        {
          "offerId": "offer-name", "interval": "month", "currency": "ISO code", "amountMinor": 0, "tax": "added",
          "special": { "name": "Founding price", "endsAt": "ISO time in UTC, or null", "priceHeld": true }
        }
      ]
    }
  ]
}
```

Zeros and names above are placeholders. The website refuses the whole catalogue unless:

- `status` is `approved`. Drafts and proposals are never shown.
- Every amount is a whole number above zero, in the currency's smallest unit, and every offer uses one currency.
- Each plan has at most one current offer for each interval, and at least one allowance with a number. There's no "unlimited".
- `plan` and `offer` names are lower-case public names, 3 to 64 characters. A payment provider's price or product ID is refused.
- `funding` includes `own-key` only when the capability registry says it's available.
- `atLimit` is `stops` or `asks`. If work can cost extra, it must ask first.

An offer past `endsAt` disappears. The application must refuse it too. A customer who already has a founding or older price isn't in this catalogue: that belongs to their subscription, and new plans don't change it. An optional module isn't in it either. Adding modules needs `schemaVersion` 2.

If the application can't answer, a build stops. A running site keeps its last good page and tries again. `checkout: "closed"` turns every plan button into "Talk to us".

## 2. Choosing a plan

`GET https://app.crispdigital.io/start?offer=<offerId>&catalogue=<version>`

With consent, it may also carry `utm_source`, `utm_medium`, `utm_campaign`, `ref` and `visit`, a random ID. The website never sends a price, a payment provider ID, a return address, an email address or a name.

The application should:

1. Look up the offer in its own catalogue. If it's unknown, expired or from an older version, show the current plans and say that the choice changed.
2. Keep the choice through registration, email confirmation and sign-in. A signed-in customer goes to the same choice for the workspace they pick, and someone who already pays goes to billing.
3. Show the plan, price, tax, renewal and terms again. Record which version of the terms was accepted.
4. Create the checkout on the server from the stored offer. Take no price, plan or return address from the browser.
5. Give access only after the payment provider's signed notice, once, to one workspace. Returning from checkout proves nothing: show "Confirming your payment" until the notice arrives.
6. Treat campaign values as untrusted text. They never set a price, discount, reward or marketing permission.

## 3. Who records what

| Event | Recorded by | Means |
| --- | --- | --- |
| `pricing_view`, `pricing_intent` | Website, after consent | Someone looked at plans |
| `plan_selected` | Website, after consent | Someone chose a plan and left for the application |
| `access_request_accepted` | Website, after consent | The enquiry service accepted a message |
| Registration, confirmed email | Application server | An account exists, and its email address is real |
| Checkout started | Application server | The payment page was created |
| Subscription active | Application server, from the signed payment notice | **The only event that means someone paid** |
| Workspace active | Application server | The first useful piece of work was finished |
| Renewal, cancellation, refund, failed payment | Application server | From the payment provider |

Join them with `visit`, when it's present. Don't send it to Google Analytics as a user ID, and never put an email address, account ID or payment ID in website analytics. Names for the application's events are the application's to choose.

The website removes every other address parameter before any analytics tool loads. Declining analytics, or changing your mind, deletes the stored campaign details and never blocks a purchase.

## 4. Before the switch

See [Commercial launch: start selling](../LAUNCH_CHECKLIST.md#commercial-launch-start-selling). To rehearse on one computer, serve a test catalogue from `http://127.0.0.1` and build with both variables:

```sh
WEBSITE_COMMERCIAL_LAUNCH=true WEBSITE_PLAN_CATALOGUE_REHEARSAL=http://127.0.0.1:4000/catalogue.json npm run build
```
