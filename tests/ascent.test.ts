import assert from "node:assert/strict";
import { test } from "node:test";
import { STEPS, captionAt, frameAt, waypointAt } from "../src/components/crisp/ascent/timeline";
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

test("only one caption shows at a time and each is fully settled mid-step", () => {
  for (let s = 0; s <= STEPS; s += .01) {
    assert.ok(Array.from({ length: STEPS }, (_, i) => captionAt(i, s)).filter((value) => value > .01).length <= 1);
  }
  for (let i = 0; i < STEPS; i++) assert.equal(captionAt(i, i + .5), 1);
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
  for (const [id, { alt, capture }] of Object.entries(shots)) {
    assert.ok(alt.length > 30, id);
    if (!capture) continue;
    const { wide, tall, detail, release, recordedOn, approvedBy } = capture;
    assert.deepEqual({ wide, tall, detail }, shotFiles(id as ShotId));
    for (const { src } of [wide, tall, detail]) assert.ok(existsSync(`public${src}`), src);
    assert.ok(release && recordedOn && approvedBy, `${id} needs a release, date and approver`);
  }
});
