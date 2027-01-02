/** [distance from the centre line, y, corner?] on the 400 x 1000 mannequin canvas. */
export type Pt = [number, number, 1?];
const CX = 200;

/** Smooth closed path through the points; points flagged as corners stay sharp. */
function closed(pts: Pt[]) {
  const n = pts.length;
  const at = (i: number) => pts[(i + n) % n];
  const f = (v: number) => v.toFixed(1);
  const handle = (i: number, sign: 1 | -1): [number, number] => {
    const p = at(i);
    if (p[2]) return [p[0], p[1]];
    const a = at(i - 1);
    const b = at(i + 1);
    return [p[0] + (sign * (b[0] - a[0])) / 6, p[1] + (sign * (b[1] - a[1])) / 6];
  };
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [c, e, p] = [handle(i, 1), handle(i + 1, -1), at(i + 1)];
    d += `C${f(c[0])} ${f(c[1])} ${f(e[0])} ${f(e[1])} ${f(p[0])} ${f(p[1])}`;
  }
  return `${d}Z`;
}

/** Whole symmetrical shape from its right half, listed from top to bottom. */
export function symmetric(half: Pt[]) {
  const right = half.map(([x, y, c]): Pt => [CX + x, y, c]);
  const left = half.filter(([x]) => x !== 0).map(([x, y, c]): Pt => [CX - x, y, c]).reverse();
  return closed([...right, ...left]);
}

/** One limb on each side from a single closed outline. */
export const pair = (pts: Pt[]) =>
  [1, -1].map((s) => closed(pts.map(([x, y, c]): Pt => [CX + s * x, y, c]))) as [string, string];
