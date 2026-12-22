// December's Christmas dressing for the hero sky (Sky.jsx draws these): a string of coloured bulbs swagged across the
// top (a few of them glowing on and off, out of step), a Christmas tree with lights and a star standing on the
// rooftops, and a light snowfall. All decorative (Sky.jsx is aria-hidden). Loops carry "dz" (styles/loops.css stops
// them for reduced motion, LITE and page swaps; NightHome.jsx pauses them off screen) and move transform / opacity only.
const rng = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const BULBS = ['var(--red)', 'var(--green)', 'var(--yellow)', 'var(--blue)', 'var(--ink)'];

// the bulbs on a sagging wire from (0, y) to (w, y), `swags` dips across
export function Lights({ w, y, swags, n }) {
  const span = w / swags, sag = span * 0.12;
  let d = `M0 ${y}`;
  for (let i = 0; i < swags; i++) d += ` Q${span * i + span / 2} ${y + sag * 2} ${span * (i + 1)} ${y}`;
  const bulbs = [];
  for (let k = 1; k < n; k++) {
    const t = (k / n) * swags, i = Math.floor(t), f = t - i; // which dip, how far along it
    const x = span * (i + f), yy = y + 2 * (1 - f) * f * sag * 2;
    bulbs.push([x, yy + 7, BULBS[k % BULBS.length], k % 3 === 0]);
  }
  return (
    <g>
      <path d={d} style={{ fill: "none", stroke: "var(--wire)", strokeWidth: "1.5" }} />
      {bulbs.map(([x, yy, c, blink], k) => (
        <g key={k} className={blink ? 'night-blink dz' : undefined} style={{ animationDelay: blink ? `${-(k % 5) * 0.7}s` : undefined }}>
          <circle cx={x} cy={yy} r="11" style={{ fill: c, opacity: ".18" }} />
          <rect x={x - 2.5} y={yy - 9} width="5" height="4" style={{ fill: "var(--string)" }} />
          <ellipse cx={x} cy={yy} rx="4.5" ry="6" style={{ fill: c }} />
        </g>
      ))}
    </g>
  );
}

// a tree on the roofline (pine: the look's art.pine): three tiers, a trunk, a star on top and a scatter of lights; (x, base) its foot, h its height
export function Tree({ x, base, h, pine }) {
  const w = h * 0.62, r = rng(5), tiers = [[0.0, 0.42, 0.55], [0.26, 0.7, 0.8], [0.5, 1.0, 1.0]]; // top, bottom, width (of h / w)
  const top = base - h * 0.92;
  const lights = [];
  for (let i = 0; i < 16; i++) { const t = 0.15 + r() * 0.8, half = (w / 2) * t * 0.9; lights.push([x + (r() * 2 - 1) * half, top + t * h * 0.84, BULBS[i % 4]]); }
  return (
    <g>
      <rect x={x - h * 0.05} y={base - h * 0.1} width={h * 0.1} height={h * 0.1} style={{ fill: "var(--outside)" }} />
      {tiers.map(([a, b, ww]) => <path key={a} d={`M${x} ${top + a * h * 0.82} L${x + (w / 2) * ww} ${top + b * h * 0.82} L${x - (w / 2) * ww} ${top + b * h * 0.82} Z`} style={{ fill: pine }} />)}
      {lights.map(([lx, ly, c], i) => <circle key={i} cx={lx} cy={ly} r={h * 0.014} className={i % 4 === 0 ? 'night-blink dz' : undefined} style={{ fill: c, animationDelay: `${-(i % 6) * 0.5}s` }} />)}
      <path d={`M${x} ${top - h * 0.07} l${h * 0.02} ${h * 0.045} l${h * 0.048} 0 l-${h * 0.038} ${h * 0.03} l${h * 0.015} ${h * 0.05} l-${h * 0.045} -${h * 0.03} l-${h * 0.045} ${h * 0.03} l${h * 0.015} -${h * 0.05} l-${h * 0.038} -${h * 0.03} l${h * 0.048} 0 Z`} style={{ fill: "var(--yellow)" }} />
    </g>
  );
}

// light snow over the sky: flakes that drift down (each its own speed and start), dropped entirely in LITE / reduced
// motion by the loop rules
export function Snow({ w, h, n }) {
  const r = rng(13), flakes = [];
  for (let i = 0; i < n; i++) flakes.push([r() * w, 1 + r() * 2.2, 9 + r() * 9, -r() * 18, 0.4 + r() * 0.5]);
  return (
    <div style={{ position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none", "--fall": `${h}px` }}>
      {flakes.map(([x, s, dur, delay, o], i) => (
        <span key={i} className="night-snow dz" style={{ position: "absolute", left: `${x}px`, top: "-8px", width: `${s * 2}px`, height: `${s * 2}px`, borderRadius: "50%", background: "var(--spark)", opacity: o, animationDuration: `${dur}s`, animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}
