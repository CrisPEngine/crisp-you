# Website CMS: owner runbook

The website can run with or without Payload. Today it runs without it, and every page works. Nothing here is needed to launch the site.

This file covers what the CMS can edit, what has to be decided before it's switched on, and how to do it safely. The CRISP connection is described in [CONTENT-API.md](CONTENT-API.md).

## What can be edited today

| Area | In the CMS | Notes |
| --- | --- | --- |
| New Insights articles (`/blog/…`) | Title, summary, body, category, tags, sources, search title and description, index control | Works with drafts, versions and preview. The hero image, author and featured fields are stored but aren't shown yet |
| The ten original articles | No | Their addresses are reserved, so a CMS article can't take one over |
| `/about`, `/product`, `/integrations`, `/trust` | **Don't use yet** | Publishing one replaces the whole page with a plain template. The layout, section links, diagrams and tables disappear. See "Editable sections" below |
| Navigation and footer | Labels of existing links only | Addresses can't be changed |
| Search defaults | One default description | |
| Home, Demo, Access & plans, Roadmap, How it works, Solutions, comparisons, features, legal pages | No | Edit in the code. Legal pages need approval first |
| Media | Staff only: JPEG, PNG or WebP, up to 8 MB | Public display isn't built |
| Capability statuses | No, on purpose | `src/content/roadmap.ts` is the only place. A status needs evidence, not just an editor |

## People

| Role | Can | Can't |
| --- | --- | --- |
| Editor | Write drafts, preview, see version history | Publish, make a page indexable, add staff |
| Publisher | Everything an editor can, plus publish, allow indexing and add staff | Delete articles or staff |

Sessions last an hour. Five failed sign-ins lock an account for ten minutes. There's no public registration: the first-user screen is blocked, and `/admin` returns 404 until a staff account exists.

## Working on an article

1. Create the article. Its address and external ID can't be changed later, so check them first.
2. Save drafts as often as you like. Each save makes a version (the last 100 are kept).
3. Open the preview from the article. It needs a staff session, isn't cached, and can't be indexed.
4. A publisher reads the final version, turns off "no index", and publishes. An article with "no index" on isn't public at all, even when it's published.
5. Open the public address and check it. It also appears in `/blog` and the sitemap.

To undo a change, open Versions, restore the earlier one and publish it. To take an article down, a publisher unpublishes it, and its address returns 404.

## Before it's switched on

These need an owner's decision. None has been made or set up.

| Decision | Options | Suggestion |
| --- | --- | --- |
| Database | A PostgreSQL database that only the website uses. Never the CRISP application's database | A small managed instance in the region your privacy notice supports. Check whether an existing plan covers a second, separate database before paying for one |
| Media | Private object storage, or a private disk on a permanent server | Object storage. Vercel's file system isn't permanent, so `WEBSITE_MEDIA_DIR` can't be used there. A storage adapter has to be added and tested |
| Hosting | The same Vercel project, or a separate protected one for `/admin` | The same project, once the holds below are cleared |
| Staff | Who edits, who publishes | At least two people. The person who writes shouldn't be the only publisher |
| Backups | How often, how long, who tests restoring | Daily, kept for 30 days, with a restore tested before launch and every quarter |

### Holds

Clear every one before a hosted database or `/admin` is exposed.

1. **Dependencies.** Review `npm audit --omit=dev` for the exact lockfile. On 30 December 2026 it listed 13: six high and seven moderate, mostly in the rich text editor and the migration tool. Upgrade, or record why each one can't be reached.
2. **First publisher.** `npm run cms:seed-reviewer` works only against a disposable local database, on purpose. A one-off production command still has to be written and reviewed. It must refuse to run if any staff account exists, read the password from a private prompt or secret store, and never print it.
3. **Sign-in protection.** Rate limits are per server process. Put `/admin` and `/api/cms` behind a shared limit or an access layer.
4. **Storage.** Add and test the media adapter.
5. **Restore test.** Restore a backup into a disposable database and open the site against it.

### Settings

Set these in the hosting provider's secret store. Never put values in a file, a ticket or a chat.

| Variable | Value |
| --- | --- |
| `WEBSITE_DATABASE_URL` | The website's own database, using a role that owns only that database |
| `WEBSITE_PAYLOAD_SECRET` | New and random, 32 characters or more. Not shared with the application |
| `WEBSITE_CMS_ORIGIN` | `https://crisp.you` exactly, with no trailing slash |
| `WEBSITE_MEDIA_DIR` | An absolute, private path, or its replacement once the adapter exists |
| `WEBSITE_CMS_ENABLED` | `true` turns on reading. Leave it off until migrations have run |
| `WEBSITE_CMS_ADMIN_ENABLED` | `true` turns on `/admin`. Turn it on last |

Hosted previews ignore these: the CMS is always off there.

### Order

1. Create the database and storage. Take a first backup.
2. Run `npm run cms -- migrate:status`, then `npm run cms -- migrate`, from a trusted machine. Migrations are versioned in `src/cms/migrations`. Automatic schema changes are off.
3. Create the first publisher, then a separate editor.
4. Set `WEBSITE_CMS_ENABLED=true` and redeploy. Check the site looks the same.
5. Set `WEBSITE_CMS_ADMIN_ENABLED=true` and redeploy. Sign in at `https://crisp.you/admin`.
6. Publish one real article, check it, unpublish it, and restore an earlier version.

To switch it off, set both flags to `false` and redeploy. The original pages and articles don't depend on the database. CMS articles return 404 until it's back.

If the database can't be read, the marketing pages and original articles keep working, CMS articles are missing from `/blog` and the sitemap, and the server logs `SITEMAP_INCOMPLETE`. Set an alert on that text.

## Moving content across, in order

1. **New Insights articles.** Ready now, once the holds are cleared.
2. **The ten original articles.** Import each with the same address and publication date. Show author, image and sources. Compare the old and new page, keep the old section links from `src/content/legacy-anchors.ts`, then release the reserved address. Remove the static copy only after the CMS version has been checked in public.
3. **Editable sections on bespoke pages.** Not built.

### Editable sections: the design

Editors should change words, not structure. So a page gets a fixed set of named slots, and the code keeps the layout.

- One record per page, with a typed field for each slot. For example, `/product` would have `hero.heading`, `hero.body` and, for each chapter, `problem`, `answer`, `decisions[]`, `example` and `limits`.
- Slot names match the section IDs already on the page (`brand-brain`, `idea-engine`, `content`, `review`, `inbox`, `connections`). IDs aren't editable, so links keep working.
- Each field has a length limit taken from the design.
- An empty slot uses the text in the code. So does every slot when the CMS is off. A page can't be half blank.
- Statuses come from the registry. An editor can't type "Available".
- Search title, description and structured data come from the same record, with the code as the fallback.
- Three reusable blocks cover most pages: heading with text, question and answer, and a list of titled points.

Start with `/about`, because it's the simplest. Withdraw the current whole-page replacement before the first slot goes live.

## Trying it locally

Use a disposable local PostgreSQL database named `crisp_website_synthetic` or `crisp_website_synthetic_<suffix>`, and invented content.

```sh
npm run cms:rehearse
```

That creates a temporary database, runs the migrations and every CMS test, rolls back and cleans up. To look around by hand, set the variables in [.env.example](../.env.example) with `WEBSITE_CMS_ISOLATED_TEST=true`, then:

```sh
export PAYLOAD_CONFIG_PATH=src/payload.config.ts
npm run cms -- migrate
npm run cms:seed-reviewer
npm run dev -- --webpack --hostname 127.0.0.1 --port 3097
```
