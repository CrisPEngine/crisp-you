# Commercial launch: the website and the application

What the website does before and after CRISP goes on sale, and what the application needs to provide. The application owns plans, prices, checkout, subscriptions and entitlements. The website shows them and passes on a choice.

**Status:** the website side is built and tested against made-up plans. The two application addresses below are the agreed interface. The application doesn't serve them yet, and the website stays in the `enquiry` state until it does.

This is the only catalogue interface. The application owns the approved, versioned plans, grandfathered offers, prices, limits, workspace entitlements, terms and AI funding rules. The website keeps no copy. Until the application serves it, the website shows one launch offer from `src/config/offer.ts` (see section 5).

## Two states, one switch

| | `enquiry` (default) | `selling` |
| --- | --- | --- |
| Set by | `WEBSITE_COMMERCIAL_LAUNCH` absent, or anything but `true` | `WEBSITE_COMMERCIAL_LAUNCH=true`, then redeploy |
| Main button | Get launch access, to the enquiry form | Get started, to the plans |
| Second button | See CRISP in action | See CRISP in action |
| Menu and `/pricing` | "Pricing": the launch offer, what's in CRISP Core, how it starts | "Pricing": plans from the catalogue, "Choose your plan" |
| Contact | Talk to us | Talk to us |
| Sign in | Unchanged | Unchanged |
| Prices in structured data | The launch offer, with its conditions | From the approved catalogue, while checkout is open |
| Campaign details | Not stored | Stored for 90 days, only after consent |

The state is fixed when the site is built, so a page, its metadata and the browser code can't disagree. `/commercial-preview` shows the selling page with made-up plans on a protected preview. It returns 404 in Production.

## 1. Plan catalogue

`GET https://app.crispdigital.io/api/public/catalogue/v1`

Public, read-only JSON with no cookies, redirects or personal data. At most 64 KB, answered within six seconds. The website asks from its server, at most every five minutes, at this fixed address and without the visitor's cookies or details. Send an accurate `Date` header: the website uses it to tell how old a price is.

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
- No payment provider ID or key appears anywhere, even in a field the website doesn't use.

An offer past `endsAt` disappears. The application must refuse it too. A customer who already has a founding or older price isn't in this catalogue: that belongs to their subscription, and new plans don't change it. An optional module isn't in it either. Adding modules needs `schemaVersion` 2.

When something goes wrong, the website never shows made-up or older prices:

| What happened | What visitors see |
| --- | --- |
| No valid catalogue while building | The build stops, and the site that's already live stays live |
| No valid catalogue on a running site | No plans or prices, with "Talk to us" and "Sign in". It tries again after five minutes |
| A page whose prices are more than 15 minutes old | The page asks for newer ones. If it can't get them, the same as above |
| An offer that has ended | That offer goes. Another one isn't chosen in its place |
| `checkout: "closed"` | Plans, with "Talk to us" on every button |
| JavaScript is off | Plans, with a link to talk to us. Buttons work only after the browser has checked the price is recent |

## 2. Choosing a plan

`GET https://app.crispdigital.io/start?offer=<offerId>&catalogue=<version>`

With consent, it may also carry `utm_source`, `utm_medium`, `utm_campaign` and `visit`, a random ID. The website never sends a price, a payment provider ID, a return address, an email address or a name.

The application should:

1. Look up the offer in its own catalogue. If it's unknown, ended, changed or from an older version, ask the customer to choose again. Don't pick a replacement.
2. Keep the choice through registration, email confirmation and sign-in. A signed-in customer goes to the same choice for the workspace they pick, and someone who already pays goes to billing.
3. Show the plan, price, tax, renewal and terms again. Record which version of the terms was accepted.
4. Create the checkout on the server from the stored offer. Take no price, plan or return address from the browser.
5. Give access only after the payment provider's signed notice, once, to one workspace. Returning from checkout proves nothing: show "Confirming your payment" until the notice arrives. Handling the same notice twice must change nothing.
6. Treat the first useful piece of work as its own milestone. It isn't proof of payment, and payment isn't proof of it.
7. Treat campaign values as untrusted text. They never set a price, discount, reward or marketing permission.

## 3. Who records what

| Event | Recorded by | Means |
| --- | --- | --- |
| `pricing_view`, `pricing_intent` | Website, after consent | Someone looked at plans |
| `plan_selected` | Website, after consent | Someone chose a plan and left for the application |
| `hero_cta_click` | Website, after consent | Someone pressed the main button |
| `demo_engagement`, `sign_in_click` | Website, after consent | Someone opened the demo, or left to sign in |
| `access_request_submit` | Website, after consent | Someone sent the form. It may still fail |
| `access_request_accepted` | Website, after consent | The enquiry service accepted a message |
| Registration, confirmed email | Application server | An account exists, and its email address is real |
| Checkout started | Application server | The payment page was created |
| Subscription active | Application server, from the signed payment notice | **The only event that means someone paid** |
| Workspace active | Application server | The first useful piece of work was finished |
| Renewal, cancellation, refund, failed payment | Application server | From the payment provider |

Join them with `visit`, when it's present. Don't send it to Google Analytics as a user ID, and never put an email address, account ID or payment ID in website analytics. Names for the application's events are the application's to choose.

The website removes every other address parameter before any analytics tool loads. That includes referral codes: it doesn't read, store or pass them on. If the application supports referrals, it should give each one its own link and keep the code out of logs. Declining analytics, or changing your mind, deletes the stored campaign details and never blocks a purchase.

## 4. Before the switch

See [Commercial launch: start selling](../LAUNCH_CHECKLIST.md#commercial-launch-start-selling). To rehearse on one computer, serve a test catalogue from `http://127.0.0.1` and build with both variables:

```sh
WEBSITE_COMMERCIAL_LAUNCH=true WEBSITE_PLAN_CATALOGUE_REHEARSAL=http://127.0.0.1:4000/catalogue.json npm run build
```

## 5. The launch offer, until checkout opens

`src/config/offer.ts` is the only place a price is written. Pages, FAQs, metadata, structured data and the llms files all read it, and tests check that no price is written anywhere else. In the `selling` state the site ignores this file and uses the application's catalogue.

| Field | Now | To change it |
| --- | --- | --- |
| `state` | `available` | `ended` shows the standard price only. `unavailable` shows no price |
| `capacity` | Empty, so no bar or count is shown | Add approved figures: `total`, `reserved` (set aside for invited businesses), `allocated` (confirmed for new customers), `countedOn` and `approvedBy` |
| `window` | Empty, so no date is shown | Add approved start and end times in UTC, and `approvedBy` |

The bar labels reserved places as reserved, never as bought. If the counts don't add up, the site shows no price until they're corrected. When the end date passes, the offer panels on the homepage and Pricing switch to the standard price within about five minutes. That’s a safeguard. Copy elsewhere is fixed when the site is built, so set `state` to `ended` and redeploy on the day.

This is a public repository. Never write a price agreed privately with a customer here, in a commit message or in a pull request.
