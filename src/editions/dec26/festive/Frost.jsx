// December's photo wall (src/editions/pages.js WALL_DECOR, drawn by shared/PhotoWallSection.jsx behind its lights and
// prints): the pine-green panel as a frosty window, ferns of frost growing in from its four corners and a drift of snow
// along the bottom edge. White at low opacity, so the photos stay the main thing. Decoration only.
const fern = (x, y, sx, sy, n) => { // one frost fern from a corner: a curving stem with short side shoots
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = 0.25 + i * 0.32, len = 60 + (i % 3) * 30, ex = x + sx * Math.cos(a) * len, ey = y + sy * Math.sin(a) * len;
    d += `M${x} ${y} Q${x + sx * len * 0.5} ${y + sy * len * 0.15 * (i + 1)} ${ex} ${ey} `;
    for (let k = 1; k < 5; k++) {
      const t = k / 5, px = x + (ex - x) * t, py = y + (ey - y) * t, l = 9 * (1 - t) + 4;
      d += `M${px} ${py} l${sx * l} ${-sy * l * 0.4} M${px} ${py} l${-sx * l * 0.4} ${sy * l} `;
    }
  }
  return d;
};

export default function FrostWindow({ web, w, h }) {
  const n = web ? 5 : 3, s = web ? 1 : 0.6;
  const drift = `M0 ${h} L0 ${h - 18 * s} ${Array.from({ length: 12 }, (_, i) => `Q${(i + 0.5) * (w / 12)} ${h - (i % 2 ? 30 : 14) * s} ${(i + 1) * (w / 12)} ${h - 18 * s}`).join(' ')} L${w} ${h} Z`;
  return (
    <svg aria-hidden="true" width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", left: "0", top: "0", pointerEvents: "none" }}>
      <g style={{ fill: "none", stroke: "var(--card)", strokeWidth: web ? "1.6" : "1.2", strokeLinecap: "round", opacity: ".22" }} transform={`scale(${s})`}>
        <path d={fern(0, 0, 1, 1, n)} />
        <path d={fern(w / s, 0, -1, 1, n)} />
        <path d={fern(0, h / s, 1, -1, n)} />
        <path d={fern(w / s, h / s, -1, -1, n)} />
      </g>
      <path d={drift} style={{ fill: "var(--card)", opacity: ".16" }} />
    </svg>
  );
}
