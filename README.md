# CRISP website

Marketing website for [crisp.you](https://crisp.you), built with the Next.js App Router. The editorial pilot site runs with static content when the optional website-owned Payload CMS is disabled.

## Run locally

Use Node `24.22.3` from [.node-version](.node-version) and install the locked dependencies with `npm ci`.

```sh
npm run dev
npm run lint
npm run typecheck
npm run verify:routes
npm run test:cms
npm run build
```

Open [localhost:3000](http://localhost:3000). The [creative recovery handover](docs/website/review/recovery/RELEASE-CANDIDATE.md) links to the browser captures, URL inventory and release checks. The [Payload handover](docs/website/review/recovery/PAYLOAD.md) describes isolated setup, versioned migrations, editor preview and the held integration boundaries. Environment variable names are in [.env.example](.env.example).
