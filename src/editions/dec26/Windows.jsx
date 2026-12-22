// December's photo wall (NightHome.jsx, id="photos"): "Windows". The readers' photos sit in the lit windows of one
// building at night, each behind a frosted pane. Move over a pane (or swipe across it on a phone) and the frost wipes
// away where you touched, like a sleeve on cold glass; a click or tap opens the site's photo viewer at that photo.
// Keyboard focus clears the frost (night.css) so nobody needs a pointer to see them. The frost is a small canvas drawn
// once (the look's art.frost), then only erased under the pointer: nothing runs while nobody touches it.
import { useEffect, useRef, useState } from 'react';
import PhotoViewer from '../../shared/PhotoViewer.jsx';
import { useEdition } from '../../lib/edition.js';
import { usePresence } from '../../lib/usePresence.js';
import { F, MONO, Heading, pill } from './kit.jsx';

const CW = 240, CH = 180; // the frost's own pixels (scaled up, which softens it)
const rng = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',');

function frost(ctx, color, seed) {
  const r = rng(seed), c = rgb(color);
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, CW, CH);
  ctx.fillStyle = `rgba(${c},.5)`; ctx.fillRect(0, 0, CW, CH);
  for (let i = 0; i < 520; i++) { ctx.fillStyle = `rgba(255,255,255,${(0.05 + r() * 0.25).toFixed(2)})`; ctx.fillRect(r() * CW, r() * CH, 1 + r() * 2, 1 + r() * 2); }
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 0.7; // a few frost ferns from the corners
  for (let k = 0; k < 6; k++) {
    let x = r() < 0.5 ? 0 : CW, y = r() * CH, a = x ? Math.PI - 0.4 + r() * 0.8 : -0.4 + r() * 0.8;
    for (let s = 0; s < 14; s++) {
      const nx = x + Math.cos(a) * 7, ny = y + Math.sin(a) * 7;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny);
      ctx.moveTo(nx, ny); ctx.lineTo(nx + Math.cos(a + 1) * 4, ny + Math.sin(a + 1) * 4);
      ctx.moveTo(nx, ny); ctx.lineTo(nx + Math.cos(a - 1) * 4, ny + Math.sin(a - 1) * 4); ctx.stroke();
      x = nx; y = ny; a += (r() - 0.5) * 0.5;
    }
  }
}

function Pane({ p, i, web, color, onOpen }) {
  const cv = useRef(null), last = useRef(null);
  useEffect(() => { frost(cv.current.getContext('2d'), color, 31 + i * 17); }, [color, i]);
  const wipe = (e) => {
    const el = cv.current, b = el.getBoundingClientRect(), ctx = el.getContext('2d');
    const x = ((e.clientX - b.left) / b.width) * CW, y = ((e.clientY - b.top) / b.height) * CH;
    const from = last.current || [x, y], steps = Math.max(1, Math.ceil(Math.hypot(x - from[0], y - from[1]) / 6));
    ctx.globalCompositeOperation = 'destination-out';
    for (let s = 1; s <= steps; s++) { // a soft round sleeve, dabbed along the stroke so a fast swipe leaves no gaps
      const px = from[0] + ((x - from[0]) * s) / steps, py = from[1] + ((y - from[1]) * s) / steps;
      const g = ctx.createRadialGradient(px, py, 0, px, py, 22);
      g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(px - 22, py - 22, 44, 44);
    }
    last.current = [x, y];
  };
  return (
    <figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
      <button type="button" className="night-pane" onClick={() => onOpen(i)} onPointerMove={wipe} onPointerLeave={() => { last.current = null; }} onPointerUp={() => { last.current = null; }}
        aria-label={`Look closer: ${p.caption || `photo ${i + 1}`}`} aria-haspopup="dialog"
        style={{ all: "unset", cursor: "zoom-in", position: "relative", display: "block", aspectRatio: "4 / 3", borderRadius: "6px", overflow: "hidden", background: p.tint, boxShadow: "0 0 0 8px var(--edge), 0 0 48px color-mix(in srgb, var(--yellow) 18%, transparent)", touchAction: "pan-y" }}>
        {p.photo && <img src={p.photo} alt="" loading="lazy" draggable="false" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} />}
        <canvas ref={cv} width={CW} height={CH} aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }} />
        <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "0", bottom: "0", borderLeft: "6px solid var(--edge)", translate: "-3px 0" }} />
      </button>
      <figcaption style={{ fontFamily: F.hand, fontSize: web ? "22px" : "17px", lineHeight: "1.2", color: "var(--dek)", paddingTop: web ? "8px" : "6px" }}>{p.caption || '[caption]'}</figcaption>
    </figure>
  );
}

export default function Windows({ web }) {
  const { photos, look } = useEdition();
  const [open, setOpen] = useState(null);
  const [shown, leaving] = usePresence(open, 180);
  return (
    <section id="photos" aria-labelledby="photos-title" style={{ scrollMarginTop: "var(--nav-h, 0px)", padding: web ? "96px 120px" : "48px 24px" }}>
      <Heading id="photos" time="21:00" title="Windows" note={web ? 'Readers’ photos, behind cold glass. Move over a window to wipe the frost, click to look closer.' : 'Readers’ photos, behind cold glass. Swipe across a window to wipe it, tap to look closer.'} web={web} />
      <div style={{ background: "var(--wall)", borderRadius: "20px", padding: web ? "56px 56px 40px" : "28px 20px 20px", display: "grid", gridTemplateColumns: `repeat(${web ? 3 : 2}, minmax(0, 1fr))`, gap: web ? "48px 56px" : "28px 20px" }}>
        {photos.map((p, i) => <Pane key={p.photo || i} p={p} i={i} web={web} color={look.art.frost} onOpen={setOpen} />)}
      </div>
      <div style={{ display: "flex", justifyContent: web ? "flex-start" : "center", alignItems: "center", gap: "16px", marginTop: web ? "32px" : "24px" }}>
        <button type="button" onClick={() => setOpen(0)} aria-haspopup="dialog" className="night-tap" style={pill(false, web)}>See every photo</button>
        <span style={{ ...MONO, color: "var(--muted)" }}>{String(photos.length).padStart(2, '0')} windows lit</span>
      </div>
      {shown != null && <PhotoViewer web={web} title="Windows" start={shown} closing={leaving} onClose={() => setOpen(null)} />}
    </section>
  );
}
