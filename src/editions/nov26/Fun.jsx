// November's small touches (FallHome.jsx and Article.jsx draw it), in the pop-up layer:
// - a reading-progress line along the top of the home page (progress: the article pages have their own);
// - every click scatters a few autumn leaves from where you clicked, at most 24 a second however fast you click (a
//   spent second sends fewer, or none: nothing is queued), each gone the moment its 0.8s flight ends. Not while Buddy's
//   games are open (those clicks are the games'); reduced motion shows none. Drawn straight into the layer, no re-render.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { $, portalRoot } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';

const COLORS = ['#c4631f', '#d9a33a', '#a8341c', '#e08a2c', '#8a3b17', '#f2a516'];
const OVAL = 'M50 4C70 22 88 40 80 66C72 88 58 94 50 98C42 94 28 88 20 66C12 40 30 22 50 4Z';
const MAPLE = 'M50 4L62 28L90 24L74 48L94 66L64 66L50 96L36 66L6 66L26 48L10 24L38 28Z';
const leafBg = (c, k) => `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${k ? MAPLE : OVAL}" fill="${c}" stroke="#3d302f" stroke-opacity=".4" stroke-width="2"/></svg>`)}")`;
const gameOpen = () => !!$('[role="dialog"][aria-label="Buddy\'s games"]');
const PER_SEC = 24, PER_CLICK = 8;

export default function Fun({ progress = false }) {
  const bar = useRef(null), layer = useRef(null), budget = useRef({ left: PER_SEC, at: 0 });

  useEffect(() => {
    let ticking = false;
    const onClick = (e) => {
      if (calm() || gameOpen() || (!e.clientX && !e.clientY) || !layer.current) return; // keyboard "clicks" have no spot
      const now = performance.now(), B = budget.current;
      B.left = Math.min(PER_SEC, B.left + ((now - B.at) / 1000) * PER_SEC); B.at = now; // refills at 24 a second
      const n = Math.min(PER_CLICK, Math.floor(B.left));
      if (n <= 0) return;
      B.left -= n;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, d = 36 + Math.random() * 60, el = document.createElement('i');
        el.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background-image:${leafBg(COLORS[i % COLORS.length], i % 2)};--x:${Math.round(Math.cos(a) * d)}px;--y:${Math.round(Math.sin(a) * d + 28)}px;--r:${Math.round(Math.random() * 540 - 270)}deg`;
        el.addEventListener('animationend', () => el.remove(), { once: true });
        layer.current.appendChild(el);
      }
    };
    const draw = () => { ticking = false; const h = document.documentElement, max = h.scrollHeight - innerHeight; if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
    document.addEventListener('click', onClick);
    if (progress) { addEventListener('scroll', onScroll, { passive: true }); draw(); }
    return () => { document.removeEventListener('click', onClick); removeEventListener('scroll', onScroll); };
  }, [progress]);

  return createPortal(
    <div className="tnf">
      {progress && <div ref={bar} className="tnf-progress" aria-hidden="true" />}
      <div ref={layer} className="tnf-burst" aria-hidden="true" />
    </div>,
    portalRoot(),
  );
}
