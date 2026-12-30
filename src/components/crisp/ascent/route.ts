/**
 * The one route up the one mountain, in normalised coordinates of ridge-*.webp (3:2).
 * Points follow the crest on the rock side, so the line never floats in the sky.
 */
export const ROUTE = [
  [.1, .965], [.17, .915], [.225, .885], [.275, .845], [.335, .79], [.375, .728], [.415, .683],
  [.465, .662], [.505, .585], [.555, .527], [.592, .462], [.64, .432], [.678, .35], [.725, .298],
  [.758, .278], [.79, .205], [.822, .163], [.848, .115], [.869, .078],
] as const;

const SAMPLES = 10;
/** Indexes into ROUTE where each milestone stands. */
export const WAYPOINTS = [3, 6, 9, 13, 18] as const;
/** The same milestones as indexes into the sampled line. */
export const WAYPOINT_SAMPLES = WAYPOINTS.map((index) => index * SAMPLES);

/** Catmull-Rom through every point, sampled once at module load. */
export const LINE: readonly (readonly [number, number])[] = (() => {
  const out: [number, number][] = [];
  for (let i = 0; i < ROUTE.length - 1; i++) {
    const a = ROUTE[Math.max(0, i - 1)], b = ROUTE[i], c = ROUTE[i + 1], d = ROUTE[Math.min(ROUTE.length - 1, i + 2)];
    for (let k = 0; k < SAMPLES; k++) {
      const t = k / SAMPLES;
      const at = (j: 0 | 1) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3);
      out.push([at(0), at(1)]);
    }
  }
  out.push([...ROUTE[ROUTE.length - 1]]);
  return out;
})();

export function staticPath(width: number, height: number) {
  return LINE.map(([x, y], i) => `${i ? "L" : "M"}${(x * width).toFixed(1)} ${(y * height).toFixed(1)}`).join("");
}
