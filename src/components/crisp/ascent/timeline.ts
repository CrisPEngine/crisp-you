import { LINE, ROUTE, WAYPOINTS, WAYPOINT_SAMPLES } from "./route";

/**
 * Pure scroll timeline for the Ascent. Position in, picture out: no velocity, no
 * springs, no memory. The same scroll position always gives the same frame, which
 * is what makes reverse scrolling, resizing and deep links agree with each other.
 */
export const STEPS = 5;
const ASPECT = 1.5;

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const x = clamp(t); return x * x * (3 - 2 * x); };
/** Settles at each milestone without quite stopping, so the mountain still answers the wheel. */
const travel = (t: number) => mix(t, smooth(t), .9);

type Pose = { width: number; x: number; y: number };
export type Frame = {
  camera: Pose; origin: Pose;
  /** Fractional index into LINE reached by the route. */
  reached: number;
  /** 0 to 1 rise of the lime plane behind the summit. */
  summit: number;
  active: number;
};

function pose(step: number, stageW: number, stageH: number): Pose {
  const narrow = stageW < 820;
  const last = step === STEPS - 1;
  const [wx, wy] = ROUTE[WAYPOINTS[step]];
  // Width of the whole mountain on screen. Wide enough mid-climb to feel the rock,
  // then pulled back at the summit until the complete route is visible.
  const width = last
    ? (narrow ? Math.max(stageW * 1.24, Math.min(stageH * .82, stageW * 1.32)) : Math.min(stageW * .84, stageH * 1.42))
    : (narrow ? Math.max(stageW * 2.6, stageH * 1.5) : Math.max(stageW * (1.42 + step * .05), stageH * 2.1));
  const height = width / ASPECT;
  let x: number, y: number;
  if (last) {
    x = stageW - width;
    y = stageH - height * (narrow ? .97 : .985);
  } else {
    x = Math.min(0, Math.max(stageW - width, stageW * (narrow ? .6 : .66) - wx * width));
    y = Math.max(stageH - height, stageH * (narrow ? .72 : .6) - wy * height);
  }
  return { width, x, y };
}

export function frameAt(position: number, stageW: number, stageH: number): Frame {
  const s = clamp(position, 0, STEPS);
  const start = pose(0, stageW, stageH);
  // The establishing view: a little wider and lower than the first milestone.
  const origin: Pose = { ...start };
  const beat = clamp(s - .5, 0, STEPS - 1);
  const from = Math.min(STEPS - 2, Math.floor(beat));
  const t = travel(beat - from);
  const a = pose(from, stageW, stageH), b = pose(from + 1, stageW, stageH);
  const camera = { width: mix(a.width, b.width, t), x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) };
  const reached = s < .5
    ? mix(WAYPOINT_SAMPLES[0] * .35, WAYPOINT_SAMPLES[0], smooth(s / .5))
    : mix(WAYPOINT_SAMPLES[from], WAYPOINT_SAMPLES[from + 1], t);
  return { camera, origin, reached, summit: smooth((s - 3.75) / .7), active: Math.min(STEPS - 1, Math.floor(s)) };
}

/** Caption visibility: out then in around each boundary, never two at once. */
export function captionAt(index: number, position: number) {
  const local = clamp(position, 0, STEPS) - index;
  const enter = index === 0 ? 1 : smooth((local - .005) / .105);
  const leave = index === STEPS - 1 ? 1 : 1 - smooth((local - .89) / .105);
  return local < 0 && index > 0 ? 0 : Math.min(enter, leave);
}

const point = ([x, y]: readonly [number, number], camera: Pose) =>
  `${(camera.x + x * camera.width).toFixed(1)} ${(camera.y + y * camera.width / ASPECT).toFixed(1)}`;

export function linePath(camera: Pose, end: number = LINE.length - 1) {
  const whole = Math.floor(end);
  let path = "";
  for (let i = 0; i <= whole; i++) path += (i ? "L" : "M") + point(LINE[i], camera);
  const rest = end - whole;
  if (rest > 0 && whole + 1 < LINE.length) {
    const a = LINE[whole], b = LINE[whole + 1];
    path += "L" + point([mix(a[0], b[0], rest), mix(a[1], b[1], rest)], camera);
  }
  return path;
}

export function waypointAt(index: number, camera: Pose) {
  const [x, y] = ROUTE[WAYPOINTS[index]];
  return { x: camera.x + x * camera.width, y: camera.y + y * camera.width / ASPECT };
}

/** Widest the mountain is ever drawn, so the layer is only ever scaled down. */
export function widestPose(stageW: number, stageH: number) {
  return Math.max(...Array.from({ length: STEPS }, (_, step) => pose(step, stageW, stageH).width));
}
