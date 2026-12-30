import { spawn, spawnSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";
import { once } from "node:events";
import { cp, mkdir, mkdtemp, rm, symlink } from "node:fs/promises";
import { createServer } from "node:net";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const httpOrigin = "http://127.0.0.1:3097";
const env = { PATH: process.env.PATH, NEXT_TELEMETRY_DISABLED: "1" };
const bin = process.env.CRISP_TEST_POSTGRES_BIN;
const pg = (name) => bin ? join(bin, name) : name;
const secret = () => randomBytes(24).toString("hex");
const working = await mkdtemp("/tmp/crisp-cms-rehearsal-");
const checkout = join(working, "app");
const cluster = join(working, "postgres");
const bootstrap = "crisp_rehearsal";
let databaseRunning = false;
let app;

function run(command, args, { variables = env, input, cwd = checkout } = {}) {
  const result = spawnSync(command, args, {
    cwd, env: variables, input,
    stdio: [input ? "pipe" : "ignore", "inherit", "inherit"],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${args[0] ?? command} exited with status ${result.status ?? result.signal}.`);
}

async function loopbackPort(port = 0) {
  const reservation = createServer();
  await new Promise((resolve, reject) => {
    reservation.once("error", reject);
    reservation.listen(port, "127.0.0.1", resolve);
  });
  const selected = reservation.address().port;
  await new Promise((resolve, reject) => reservation.close((error) => error ? reject(error) : resolve()));
  return selected;
}

async function startApp(variables) {
  app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "--webpack", "--hostname", "127.0.0.1", "--port", "3097"], {
    cwd: checkout, env: variables, stdio: "inherit", detached: true,
  });
  await once(app, "spawn");
  const ping = `${httpOrigin}/robots.txt`;
  for (let attempt = 0; attempt < 40; attempt++) {
    if (app.exitCode !== null || app.signalCode !== null) break;
    const response = await fetch(ping, { signal: AbortSignal.timeout(3000) }).catch(() => null);
    if (response?.status === 200) return;
    await delay(500);
  }
  throw new Error("The isolated Next.js server did not become ready.");
}

async function stopApp() {
  if (!app?.pid || app.exitCode !== null || app.signalCode !== null) return;
  // This group was created exclusively for the rehearsal and includes Next's worker.
  const exited = once(app, "exit");
  process.kill(-app.pid, "SIGTERM");
  await exited;
  app = undefined;
}

function destination(pgPort, suffix, origin) {
  const name = `crisp_website_synthetic${suffix}`;
  const password = secret();
  return {
    sql: `CREATE ROLE ${name} LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE PASSWORD '${password}';\nCREATE DATABASE ${name} OWNER ${name};\nREVOKE CONNECT ON DATABASE ${name} FROM PUBLIC;\n`,
    variables: {
      ...env,
      WEBSITE_CMS_ENABLED: "true",
      WEBSITE_CMS_ADMIN_ENABLED: "true",
      WEBSITE_CMS_ISOLATED_TEST: "true",
      WEBSITE_DATABASE_URL: `postgresql://${name}:${password}@127.0.0.1:${pgPort}/${name}`,
      WEBSITE_PAYLOAD_SECRET: secret(),
      WEBSITE_CMS_ORIGIN: origin,
      WEBSITE_MEDIA_DIR: join(working, `media${suffix}`),
      CRISP_CONTENT_API_KEY: secret(),
      CRISP_CONTENT_PUBLISH_KEY: secret(),
      CRISP_CREATE_ONLY_DRAFT_KEY: secret(),
      CRISP_CREATE_ONLY_DRAFT_ENABLED: "true",
      CRISP_LEGACY_CREATE_ENABLED: "true",
      CRISP_TEST_HTTP_URL: httpOrigin,
      PAYLOAD_CONFIG_PATH: "src/payload.config.ts",
    },
  };
}

function migrate(command, variables) {
  run(process.execPath, ["node_modules/payload/bin.js", command], { variables });
}

try {
  await loopbackPort(3097);
  const pgPort = await loopbackPort();
  await mkdir(checkout);
  // Copy only application inputs. Local environment files, Git data and build caches stay outside.
  await Promise.all(["src", "public", "content", "styles", "tests", "scripts", "tsconfig.json",
    "next.config.ts", "postcss.config.mjs", "package.json"].map((file) =>
    cp(join(project, file), join(checkout, file), { recursive: true })));
  await symlink(join(project, "node_modules"), join(checkout, "node_modules"), "dir");

  run(pg("initdb"), ["-D", cluster, "-U", bootstrap, "--auth-local=trust", "--auth-host=scram-sha-256", "--locale=C", "--encoding=UTF8"]);
  run(pg("pg_ctl"), ["-D", cluster, "-l", join(working, "postgres.log"), "-o", `-h 127.0.0.1 -p ${pgPort} -k ${working}`, "-w", "start"]);
  databaseRunning = true;
  const first = destination(pgPort, "", "https://sandbox.example.invalid");
  const second = destination(pgPort, "_b", "https://second-sandbox.example.invalid");
  run("psql", ["-X", "-h", working, "-p", String(pgPort), "-U", bootstrap, "-d", "postgres", "-v", "ON_ERROR_STOP=1"], {
    input: first.sql + second.sql,
  });

  migrate("migrate", first.variables);
  await startApp(first.variables);
  const sharedFixture = `cce-${randomUUID()}`;
  run(process.execPath, ["--import", "tsx", "--test", "tests/cms/postgres.test.ts"], {
    variables: { ...first.variables, CRISP_SITE_B_TEST_KEY: second.variables.CRISP_CREATE_ONLY_DRAFT_KEY, CRISP_TEST_SHARED_FIXTURE: sharedFixture },
  });
  run(process.execPath, ["scripts/check-live-routes.mjs", "--strict"], { variables: { ...env, BASE_URL: httpOrigin } });
  await stopApp();

  for (const command of ["migrate", "migrate:down", "migrate", "migrate:status"]) migrate(command, second.variables);
  await startApp(second.variables);
  run(process.execPath, ["--import", "tsx", "--test", "tests/cms/site-isolation.test.ts"], {
    variables: { ...second.variables, CRISP_SITE_A_TEST_KEY: first.variables.CRISP_CREATE_ONLY_DRAFT_KEY, CRISP_TEST_SHARED_FIXTURE: sharedFixture },
  });
} finally {
  await stopApp();
  if (databaseRunning) run(pg("pg_ctl"), ["-D", cluster, "-m", "fast", "-w", "stop"]);
  await rm(working, { recursive: true, force: true });
}
