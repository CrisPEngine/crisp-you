# Release steps

The site is live at `crisp.you`. These steps replace it with a new version and can be reversed in minutes.

## Before

1. Checks pass on the exact commit: `npm ci`, `lint`, `typecheck`, `verify:routes`, `test:content`, `test:access`, `test:ascent`, `test:cms`, `build`.
2. The owner has looked at the preview for that commit, on a phone and a computer, and approved it.
3. Note the current production deployment. That's the one to go back to.
4. In the website's Vercel project, Production scope only, set the four `WEBSITE_ACCESS_DELIVERY_*` values described in the [README](README.md). `WEBSITE_ACCESS_DELIVERY_PREVIEW_TEST` must be absent. Leave every CMS setting off.
5. Check that analytics variables are the ones already in use. Don't create new ones.

## Release

1. Merge the approved pull request. Production deploys from `main`.
2. Confirm that the deployment's commit is the approved one.

## Straight after

1. `BASE_URL=https://crisp.you npm run verify:routes`. It requests every old and new address, the old section links, the sitemap and the llms files.
2. Open the home page and check that it has no `noindex`, in the page or the `X-Robots-Tag` header, and that `/robots.txt` allows crawling. A preview blocks both.
3. Send one enquiry from `/contact`, then find it in the enquiries mailbox. The message on the page only means that the sending service accepted it.
4. Decline analytics and confirm that nothing loads. Accept, and confirm one page view. Decline again and confirm that it stops.
5. Sign in from the header and land on `https://app.crispdigital.io/sign-in`.

## Go back

If the home page, sign-in or the form fails and can't be fixed in a few minutes, use Vercel's Instant Rollback to the deployment noted earlier. Then revert the merge on `main`, so the next deployment doesn't bring the problem back. To stop only the form, set `WEBSITE_ACCESS_DELIVERY_ENABLED=false` and redeploy: the page offers email in its place.

## Search, in the weeks after

The addresses haven't changed, so this is a redesign and not a site move. Don't use Change of Address.

1. In Search Console, confirm ownership of `crisp.you` and submit `https://crisp.you/sitemap.xml`.
2. Inspect the home page, `/product`, `/pricing` and two articles. Request indexing for those only.
3. Export the pages and queries report for the 28 days before release. Compare it at two, four and eight weeks.
4. Look at Pages for new 404s, "Crawled, currently not indexed" and duplicate canonicals.
5. Check one article in the Rich Results Test. Expect some movement while pages are crawled again. Investigate a page only if it's still down after four weeks.
