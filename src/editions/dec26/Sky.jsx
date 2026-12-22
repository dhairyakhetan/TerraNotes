// December's hero sky (NightHome.jsx): stars (the same ones every visit, a few twinkling), Christmas lights, a tree and
// light snow (Festive.jsx), a crescent moon you can grab
// and throw, and the rooftops along the horizon with a few lit windows. The moon follows the pointer 1:1 from where you
// grabbed it, resists the further you pull (a rubber band), and on release springs home carrying your throw's speed
// (damping 0.8, response 0.4 s: Apple's numbers for a thrown thing). Reduced motion: it snaps home. Decorative only
// (aria-hidden): nothing here is needed to read the page.
import { useMemo, useRef } from 'react';
import { calm } from '../../lib/motion.js';
import { pageZoom } from '../../lib/layoutMode.js';
import { useEdition } from '../../lib/edition.js';
import { Lights, Snow, Tree } from './Festive.jsx';

const rng = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const rubber = (d, dim = 420, c = 0.55) => (d * dim * c) / (dim + c * Math.abs(d));

function Moon({ x, y, r }) {
  const el = useRef(null), st = useRef({ x: 0, y: 0, vx: 0, vy: 0, raf: 0 });
  const put = () => { const s = st.current; if (el.current) el.current.style.transform = `translate(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px)`; };
  const home = () => {
    const s = st.current, w = (2 * Math.PI) / 0.4, k = w * w, c = 2 * 0.8 * w;
    if (calm()) { Object.assign(s, { x: 0, y: 0, vx: 0, vy: 0 }); put(); return; }
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000); last = now;
      s.vx += (-k * s.x - c * s.vx) * dt; s.vy += (-k * s.y - c * s.vy) * dt;
      s.x += s.vx * dt; s.y += s.vy * dt; put();
      if (Math.hypot(s.x, s.y) < 0.2 && Math.hypot(s.vx, s.vy) < 2) { Object.assign(s, { x: 0, y: 0 }); put(); return; }
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  };
  const down = (e) => {
    const s = st.current, z = pageZoom();
    cancelAnimationFrame(s.raf); // grabbed mid-flight: carry on from where it is now
    e.currentTarget.setPointerCapture(e.pointerId);
    s.drag = { px: e.clientX, py: e.clientY, ox: s.x, oy: s.y, z, hist: [[e.clientX, e.clientY, e.timeStamp]] };
  };
  const move = (e) => {
    const s = st.current, d = s.drag;
    if (!d) return;
    const rx = d.ox + (e.clientX - d.px) / d.z, ry = d.oy + (e.clientY - d.py) / d.z;
    s.x = rubber(rx); s.y = rubber(ry); put();
    d.hist.push([e.clientX, e.clientY, e.timeStamp]); if (d.hist.length > 5) d.hist.shift();
  };
  const up = () => {
    const s = st.current, d = s.drag;
    if (!d) return;
    const [a, b] = [d.hist[0], d.hist[d.hist.length - 1]], dt = Math.max(1, b[2] - a[2]) / 1000;
    s.vx = ((b[0] - a[0]) / d.z / dt) * 0.55; s.vy = ((b[1] - a[1]) / d.z / dt) * 0.55; // the throw, eased by the band
    s.drag = null; home();
  };
  return (
    <div ref={el} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="night-moon" style={{ position: "absolute", left: `${x - r}px`, top: `${y - r}px`, width: `${r * 2}px`, height: `${r * 2}px`, touchAction: "none", cursor: "grab", willChange: "transform" }}>
      <svg width="100%" height="100%" viewBox="-60 -60 120 120" style={{ overflow: "visible", display: "block" }}>
        <defs><mask id="dec-crescent"><circle r="50" fill="#fff" /><circle cx="21" cy="-9" r="45" fill="#000" /></mask></defs>
        <circle r="50" mask="url(#dec-crescent)" style={{ fill: "var(--ink)" }} />
      </svg>
    </div>
  );
}

export default function Sky({ web, w, h }) {
  const { look } = useEdition();
  const { stars, roofs } = useMemo(() => {
    const r = rng(web ? 7 : 9), stars = [];
    for (let i = 0; i < (web ? 150 : 70); i++) stars.push([r() * w, r() * (h - 120), 0.5 + r() * 1.3, 0.3 + r() * 0.7, r() < 0.12]);
    // the rooftops: blocks of different heights with a water tank now and then, and their windows (a few lit)
    let x = 0, d = `M0 ${h}`; const lit = [];
    while (x < w) {
      const bw = 40 + r() * (web ? 110 : 60), bh = 40 + r() * (web ? 120 : 70), top = h - bh;
      d += ` L${x.toFixed(0)} ${top.toFixed(0)}`;
      if (r() < 0.3) { const tx = x + bw * 0.3; d += ` L${tx.toFixed(0)} ${top.toFixed(0)} L${tx.toFixed(0)} ${(top - 16).toFixed(0)} L${(tx + 22).toFixed(0)} ${(top - 16).toFixed(0)} L${(tx + 22).toFixed(0)} ${top.toFixed(0)}`; }
      d += ` L${(x + bw).toFixed(0)} ${top.toFixed(0)}`;
      for (let wy = top + 14; wy < h - 14; wy += 22) for (let wx = x + 10; wx < x + bw - 14; wx += 18) if (r() < 0.07) lit.push([wx, wy]);
      x += bw;
    }
    return { stars, roofs: { d: `${d} L${w} ${h} Z`, lit } };
  }, [web, w, h]);
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: "0", overflow: "hidden" }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: "0", display: "block" }}>
        {stars.map(([x, y, r, o, tw], i) => <circle key={i} cx={x} cy={y} r={r} className={tw ? 'night-twinkle dz' : undefined} style={{ fill: "var(--spark)", opacity: o, animationDelay: tw ? `${-(i % 7) * 0.6}s` : undefined }} />)}
        <path d={roofs.d} style={{ fill: "var(--outside)" }} />
        {roofs.lit.map(([x, y], i) => <rect key={i} x={x} y={y} width="7" height="10" style={{ fill: "var(--yellow)", opacity: i % 3 ? 0.55 : 0.9 }} />)}
        <Tree x={web ? 820 : 330} base={h} h={web ? 300 : 120} pine={look.art.pine} />
        <Lights w={w} y={web ? 24 : 16} swags={web ? 4 : 2} n={web ? 44 : 18} />
      </svg>
      <Snow w={w} h={h} n={web ? 46 : 22} />
      <div style={{ pointerEvents: "auto" }}><Moon x={web ? w - 300 : w - 84} y={web ? 210 : 132} r={web ? 92 : 44} /></div>
    </div>
  );
}
