# Content API: how CRISP hands work to this website

Status: **for isolated testing only.** No route here can write to a hosted website or publish anything. The CRISP application's own sender uses the older `PUT` described under "What the application sends today", and that write is refused outside a disposable local database.

The contract isn't specific to one customer. Any website that implements it can receive drafts.

## Rules

- A website owns its content. CRISP can offer a draft. It can't publish, overwrite or delete.
- Drafts and publishing use different keys. Neither key works on the other's routes.
- A lost response is never retried automatically. A person looks first.
- A receipt proves that a draft was saved. It doesn't prove that anyone published it or read it.

| Key | Allows |
| --- | --- |
| `CRISP_CONTENT_API_KEY` | Reading categories, a draft and its publication state |
| `CRISP_CREATE_ONLY_DRAFT_KEY` | Creating one new draft and reading its receipt |
| `CRISP_CONTENT_PUBLISH_KEY` | Nothing yet. Every publish route returns 403 |

Send a key as `Authorization: Bearer …`. Bodies are JSON, up to 512 KiB.

## Create a draft

`/api/content/v1/drafts/{externalId}/create-only`, where `externalId` is `cce-<uuid>` and never changes.

1. **`POST`** the document. Nothing is saved. The reply holds the exact version the website would store (`projection`) and its SHA-256 `digest`. Show that to the approver.
2. **`PUT`** the same document with two headers: `If-None-Match: *` and `x-crisp-approved-digest: <digest>`. The website saves it once, as revision 1, state `draft`, then reads it back from the database before answering `201`.
3. **`GET`** returns the same receipt later: `site`, `externalId`, `digest`, `projection`, `id`, `revision` and `state`.

Document fields: `schemaVersion`, `externalId`, `slug`, `title`, `dek`, `category`, `contentType`, `seoTitle`, `seoDescription`, `tags`, `relatedArticleSlugs`, `relatedToolSlugs`, `sources` (`title`, `url`, `publisher`), `featured`, `pillar`, `reviewRequired` and `body`. The body holds up to 64 sections and 160,000 characters.

| Status | Meaning | What the sender does |
| --- | --- | --- |
| 201 | Saved and read back | Keep the receipt |
| 400, 413, 415 | Not valid JSON, too large, or the wrong content type | Fix the request |
| 401 | Missing or wrong key | Stop, and tell an owner |
| 409 `identity_exists_or_held` | A draft with this ID or address already exists | Stop. Never overwrite |
| 409 `create_unconfirmed_do_not_retry` | It may have been saved, but couldn't be confirmed | Stop. A person checks with `GET` |
| 409 `readback_unconfirmed` (`GET`) | What's stored no longer matches the receipt, for example because someone edited it | Report "changed in the CMS" |
| 412 | The document isn't the one that was approved | Ask for approval again |
| 422 | A field isn't allowed, or a category is unknown | Fix the document |
| 428 | One of the two headers is missing | Add it |
| 429 | Over 60 requests a minute. Wait for `Retry-After` | Wait |
| 503 `create_only_disabled` | The route is switched off. This is the hosted state | Stop |
| 503 `receiver_unconfirmed_do_not_retry` | The database failed at an unknown point | Stop. A person checks |

Sending the same `PUT` twice can't create two drafts. The second gets `409`.

## Read

| Request | Returns |
| --- | --- |
| `GET /api/content/v1/taxonomy` | Categories, content types, tags and required fields. Categories are fixed in code, so renaming one in the CMS doesn't change this |
| `GET /api/content/v1/drafts/{id}` | The draft with its numeric `revision`, or 404 |
| `GET /api/content/v1/drafts/{id}/publication` | Whether a person has published it, and where |

## What the application sends today

| | Application (reviewed at `f24fa29`) | This website |
| --- | --- | --- |
| Create | `PUT /drafts/{id}` with `baseRevision` and `mode`, creating or updating | Refused when hosted. Isolated tests accept a new draft only |
| Update | The same `PUT` with the last `revision` | Always refused: `409 stale_revision` or `identity_exists_or_held` |
| Read back | `GET /drafts/{id}` | Supported |
| Media | `POST /media` | `403 media_upload_disabled` |
| Publish | `POST /drafts/{id}/publish`, `PATCH /articles/{id}` | `403 automated_publish_disabled` |

## To agree before this is used for real

The website side of draft creation is built and tested. These steps belong to the application, or to both.

1. **Choosing a version.** The application asks what the website supports and uses create-only when it's offered. It must not fall back to the older `PUT`.
2. **Identity.** One permanent `cce-<uuid>` per article, website and workspace.
3. **Approval.** The approver sees the `projection`, and the approval stores its `digest`.
4. **One attempt.** The application records the attempt before it sends, and won't send a second while the first is unconfirmed.
5. **Updates.** Not designed yet. The proposal is a separate route that requires the last known digest and refuses if a person has edited the draft since.
6. **Hosted activation.** A shared rate limit, separate keys for each website, and a rehearsal between two disposable systems over HTTPS.

Publishing stays held after all six. It needs its own design, key and approval.

## Testing

`npm run test:cms` covers validation and the handlers in memory. `npm run cms:rehearse` runs the whole exchange against a temporary PostgreSQL database with invented content and test-only keys.
