// A hand-drawn S-shaped flourish: a curl at the top, a loose tail down the
// side, and a curl at the bottom — like the swirls on the save the date.
// As drawn (left side of the photo) the top curl faces right/in and the bottom
// curl faces left/out; mirror with `-scale-x-100` for the right side.

const W = 144;
const H = 320;
const TAIL_X = 72; // where the vertical tail runs

function spiral(cx: number, cy: number, flipY: boolean, flipX = false) {
  const maxR = 32;
  const turns = 3 * Math.PI; // ends on the left side of the curl
  const pts: [number, number][] = [];
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * turns;
    // slight wobble so it doesn't look machine-perfect
    const r = ((maxR * t) / turns) * (1 + 0.035 * Math.sin(5 * t + 1));
    const dy = r * Math.sin(t);
    const dx = r * Math.cos(t);
    pts.push([flipX ? cx - dx : cx + dx, flipY ? cy + dy : cy - dy]);
  }
  return pts;
}

function flourishPath() {
  // top curl sits right of the tail; bottom curl sits left of it
  const top = spiral(TAIL_X + 32, 40, false); // center → outer edge, heading down
  const bottom = spiral(TAIL_X - 32, H - 40, true, true).reverse(); // outer edge → center
  const fmt = ([x, y]: [number, number]) => `${x.toFixed(2)} ${y.toFixed(2)}`;
  return [
    `M${fmt(top[0])}`,
    ...top.slice(1).map((p) => `L${fmt(p)}`),
    // loose tail down the side
    `C ${TAIL_X - 8} 120, ${TAIL_X + 8} 200, ${fmt(bottom[0])}`,
    ...bottom.slice(1).map((p) => `L${fmt(p)}`),
  ].join(" ");
}

const D = flourishPath();

export default function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d={D}
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
