import path from "node:path";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor, FixedToolbarFeature, HorizontalRuleFeature } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import { Articles, Authors, Categories, Editors, Footer, MarketingPages, Media, Navigation, Seo, Tags } from "./cms/collections";
import { CodeFeature } from "./cms/CodeFeature";
import { canonicalOrigin } from "./cms/settings";

const databaseUrl = process.env.WEBSITE_DATABASE_URL;
const secret = process.env.WEBSITE_PAYLOAD_SECRET;
const origin = canonicalOrigin();
const mediaDir = process.env.WEBSITE_MEDIA_DIR;
if (!databaseUrl || !secret || secret.length < 32 || !origin || !mediaDir || !path.isAbsolute(mediaDir)) {
  throw new Error("Configure the website CMS database, secret, HTTPS origin and private media directory.");
}
const database = new URL(databaseUrl);
if (!/^postgres(?:ql)?:$/.test(database.protocol)) throw new Error("Website CMS requires PostgreSQL.");
if (process.env.NODE_ENV !== "production" && !["localhost", "127.0.0.1", "[::1]"].includes(database.hostname)) {
  throw new Error("Local website CMS requires loopback PostgreSQL.");
}

export default buildConfig({
  secret,
  serverURL: origin,
  csrf: [origin, ...(process.env.NODE_ENV !== "production" ? ["http://127.0.0.1:3097"] : [])],
  routes: { api: "/api/cms", admin: "/admin" },
  admin: { user: Editors.slug, importMap: { baseDir: path.resolve("src"), importMapFile: path.resolve("src/app/(payload)/admin/importMap.js") } },
  db: postgresAdapter({
    idType: "serial",
    pool: { connectionString: databaseUrl, connectionTimeoutMillis: 3000, query_timeout: 5000 },
    migrationDir: path.resolve("src/cms/migrations"),
    disableCreateDatabase: true,
    push: false,
  }),
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, FixedToolbarFeature(), HorizontalRuleFeature(), CodeFeature()] }),
  collections: [Editors, Articles, MarketingPages, Categories, Tags, Authors, Media],
  globals: [Navigation, Footer, Seo],
  graphQL: { disable: true },
  telemetry: false,
  upload: { limits: { fileSize: 8 * 1024 * 1024 } },
  typescript: { outputFile: path.resolve("src/cms/payload-types.ts") },
});
