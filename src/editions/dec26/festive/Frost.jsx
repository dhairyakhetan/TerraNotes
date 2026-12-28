// December's photo wall (src/editions/pages.js WALL_DECOR, drawn by shared/PhotoWallSection.jsx behind its lights and
// prints): snow settled along the panel's bottom edge, and a few flakes in the dark above it. Decoration only.
export default function SnowyWall({ web, w, h }) {
  const s = web ? 1 : 0.45, n = 6, step = w / n;
  const drift = `M0 ${h} V${h - 12 * s} ${Array.from({ length: n }, (_, i) => `Q${(i + 0.5) * step} ${h - (i % 2 ? 34 : 12) * s} ${(i + 1) * step} ${h - 12 * s}`).join(' ')} V${h} Z`;
  return (
    <svg aria-hidden="true" width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: "0", top: "0", pointerEvents: "none", fill: "var(--card)" }}>
      {Array.from({ length: web ? 34 : 18 }, (_, i) => <circle key={i} cx={(i * 0.618 % 1) * w} cy={(0.05 + (i * 0.377 % 0.86)) * h} r={(1.4 + (i % 3) * 0.7) * (web ? 1 : 0.8)} opacity=".3" />)}
      <path d={drift} />
    </svg>
  );
}
