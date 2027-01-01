import assert from "node:assert/strict";
import { test } from "node:test";
import { STEPS, frameAt, waypointAt } from "../src/components/crisp/ascent/timeline";
import { existsSync } from "node:fs";
import { capturesVisible, evidenceRecord, firstPartyRecords } from "../src/content/product-evidence";
import { journeySteps, shotFiles, shots, type ShotId } from "../src/content/northline";

const stages = [[1440, 836], [1920, 1016], [1024, 704], [390, 780], [820, 1116], [2560, 1376]] as const;

test("the Ascent never jumps, never runs its route backwards and ends on the summit", () => {
  for (const [w, h] of stages) {
    let before = frameAt(0, w, h);
    for (let s = .005; s <= STEPS; s += .005) {
      const now = frameAt(s, w, h);
      assert.ok(now.reached >= before.reached - 1e-9, `route reversed at ${s} on ${w}`);
      for (let i = 0; i < STEPS; i++) {
        const a = waypointAt(i, before.camera), b = waypointAt(i, now.camera);
        assert.ok(Math.hypot(b.x - a.x, b.y - a.y) < Math.max(w, h) * .014, `jump at ${s} on ${w}`);
      }
      // The mountain always covers the right and bottom edges of the stage.
      assert.ok(now.camera.x + now.camera.width >= w - .5 && now.camera.y + now.camera.width / 1.5 >= h - .5, `edge shows at ${s} on ${w}`);
      before = now;
    }
    const end = frameAt(STEPS, w, h);
    for (let i = 0; i < STEPS; i++) {
      const at = waypointAt(i, end.camera);
      assert.ok(at.x > 0 && at.x < w && at.y > 0 && at.y < h, `milestone ${i} off screen at the summit on ${w}`);
    }
  }
});

test("every position belongs to one step, in order, and each step owns the middle of its beat", () => {
  let before = 0;
  for (let s = 0; s <= STEPS; s += .01) {
    const { active } = frameAt(s, 1440, 836);
    assert.ok(active === before || active === before + 1, `skipped a step at ${s}`);
    before = active;
  }
  assert.equal(before, STEPS - 1);
  for (let i = 0; i < STEPS; i++) assert.equal(frameAt(i + .5, 1440, 836).active, i);
});

test("first-party images need sign-off before any hosted build can show them", () => {
  const before = { env: process.env.VERCEL_ENV, local: process.env.CRISP_LOCAL_CAPTURES };
  try {
    process.env.CRISP_LOCAL_CAPTURES = "true";
    for (const environment of ["production", "preview"]) {
      process.env.VERCEL_ENV = environment;
      assert.equal(capturesVisible(), evidenceRecord.approvedBy !== null);
    }
  } finally {
    if (before.env === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = before.env;
    if (before.local === undefined) delete process.env.CRISP_LOCAL_CAPTURES; else process.env.CRISP_LOCAL_CAPTURES = before.local;
  }
  assert.ok(firstPartyRecords.every((record) => record.captures.every((capture) => capture.alt.length > 30)));
});

test("every representative shot is described, and any capture uses the agreed files and sign-off", () => {
  assert.equal(new Set(journeySteps.map((step) => step.shot)).size, STEPS);
  const told = new Set(journeySteps.flatMap((step) => step.moments.map((moment) => moment.shot)));
  for (const [id, { alt, capture, parts }] of Object.entries(shots)) {
    assert.ok(alt.length > 30, id);
    assert.ok(told.has(id as ShotId), `${id} is not part of the example`);
    assert.ok(parts.length >= 2 && parts.every((part) => part.label && part.note), id);
    if (!capture) continue;
    const { wide, tall, detail, release, recordedOn, approvedBy } = capture;
    const files = shotFiles(id as ShotId);
    assert.deepEqual(wide, files.wide);
    if (tall) assert.deepEqual(tall, files.tall);
    if (detail) assert.deepEqual(detail, files.detail);
    for (const file of [wide, tall, detail]) if (file) assert.ok(existsSync(`public${file.src}`), file.src);
    for (const [part, [x, y, w, h]] of Object.entries(capture.regions ?? {})) {
      assert.ok(shots[id as ShotId].parts.some((item) => item.id === part), `${id} has no part called ${part}`);
      assert.ok(x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= 1 && y + h <= 1, `${id} ${part} region is outside the image`);
    }
    assert.ok(release && recordedOn && approvedBy, `${id} needs a release, date and approver`);
  }
});
