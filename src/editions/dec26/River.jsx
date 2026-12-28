// The moving part of December's night hero (WinterHome.jsx), around the still picture winter/skyline.webp: stars that
// twinkle, the river flowing under the Howrah Bridge, and the moon with its light on the water. Each piece is one layer that only changes opacity or slides sideways
// (class dz + look.css .dec-star / .dec-flow / .dec-glint), so it stays cheap on phones, and it holds still for reduced
// motion, LITE, page changes and off screen. The same picture every visit (a seeded random). Decoration only.
import { withBase } from '../../lib/base.js';

const rng = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fill = { position: "absolute", left: "0", top: "0", width: "100%", height: "100%" };

// six handfuls of stars, each fading at its own pace, so together they seem to twinkle one by one
const SKY = (() => { const r = rng(17); return Array.from({ length: 6 }, () => Array.from({ length: 15 }, () => [r() * 100, r() * 100, 0.9 + r() * 1.5]).filter(([x, y]) => x > 23 || y < 36)); })(); // none behind "now trending"
export const Stars = ({ h }) => (
  <div aria-hidden="true" style={{ ...fill, height: `${h}px` }}>
    {SKY.map((group, i) => (
      <svg key={i} className="dz dec-star" style={{ ...fill, animationDuration: `${2.3 + i * 0.7}s`, animationDelay: `${-i * 1.3}s` }}>
        {group.map(([x, y, s]) => <circle key={x} cx={`${x}%`} cy={`${y}%`} r={s} style={{ fill: "var(--spark)" }} />)}
      </svg>
    ))}
  </div>
);

// the river: four bands of ripples, the near ones longer and faster than the far ones. A band is two copies of one tile
// side by side, sliding by exactly one tile, so the loop has no seam.
const TILE = 1440;
const BANDS = (() => {
  const r = rng(41);
  return [[2, 18, 34, 22, 1.2, 70], [16, 44, 30, 42, 1.7, 48], [42, 74, 24, 74, 2.3, 34], [72, 98, 18, 120, 3, 24]].map(([y0, y1, n, len, sw, secs]) => ({
    y0, y1, sw, secs, d: Array.from({ length: n }, (_, i) => {
      const l = len * (0.5 + r()), x = ((i + r() * 0.8) / n) * (TILE - l), y = 4 + r() * 92;
      return [x, y, l, 0.2 + r() * 0.5];
    }),
  }));
})();
// lamplight lying on the water: [left %, width px]
const GLINTS = [[9, 10], [17, 6], [26, 16], [38, 7], [58, 8], [94, 6]];
// the moon's own path of light, wider as it comes nearer: [y %, half width px]
const PATH = Array.from({ length: 13 }, (_, i) => [4 + i * 7.4, 9 + i * 3.4 + ((i * 7) % 5) * 4]);
// moon: how far across it stands (%); quiet: fainter ripples and no moonlight, for words lying on them
export const River = ({ h, moon, quiet }) => (
  <div aria-hidden="true" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: `${h}px`, overflow: "hidden", opacity: quiet ? "0.4" : "1", transition: "opacity 700ms ease-out" }}>
    {GLINTS.map(([x, w], i) => <span key={x} className="dz dec-glint" style={{ position: "absolute", left: `${x}%`, top: "0", width: `${w}px`, height: `${55 + (i % 3) * 18}%`, background: "linear-gradient(var(--yellow),transparent)", animationDuration: `${2.6 + (i % 4) * 0.6}s`, animationDelay: `${-i * 0.8}s` }} />)}
    {!quiet && [0, 1, 2].map((g) => (
      <svg key={g} className="dz dec-path" width="160" height="100%" style={{ position: "absolute", left: `${moon}%`, top: "0", marginLeft: "-80px", animationDelay: `${-g * 0.9}s` }}>
        {PATH.filter((_, i) => i % 3 === g).map(([y, w]) => <line key={y} x1={80 - w} x2={80 + w} y1={`${y}%`} y2={`${y}%`} strokeWidth="3" strokeLinecap="round" style={{ stroke: "var(--spark)" }} />)}
      </svg>
    ))}
    {BANDS.map((b) => (
      <svg key={b.y0} className="dz dec-flow" width={TILE * 2} height={(h * (b.y1 - b.y0)) / 100} style={{ position: "absolute", left: "0", top: `${b.y0}%`, animationDuration: `${b.secs}s` }}>
        {[0, TILE].map((o) => b.d.map(([x, y, l, op]) => <line key={o + x} x1={o + x} x2={o + x + l} y1={`${y}%`} y2={`${y}%`} strokeWidth={b.sw} strokeLinecap="round" opacity={op} style={{ stroke: "var(--yellow)" }} />))}
      </svg>
    ))}
  </div>
);

// the full moon (winter/moon.webp, its glow around it twice as wide as the disc), its middle at x, y. near: during the opening it
// hangs bigger and closer to the middle.
export const Moon = ({ web, x, y, r, near, transition }) => (
  <img src={withBase('/editions/dec26/winter/moon.webp')} alt="" width="600" height="600" style={{ position: "absolute", left: `${x - 2 * r}px`, top: `${y - 2 * r}px`, width: `${4 * r}px`, height: `${4 * r}px`, transform: near ? (web ? "translate(-90px,-10px) scale(1.3)" : "translate(-64px,-120px) scale(1.7)") : "none", transition }} />
);
