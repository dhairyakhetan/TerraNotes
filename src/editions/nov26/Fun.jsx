// November's small touches (FallHome.jsx and Article.jsx draw it), in the pop-up layer:
// - a reading-progress line along the top of the home page (progress: the article pages have their own);
// - every click scatters a few autumn leaves from where you clicked (not while Buddy's games are open: they're the
//   games' clicks). Decoration only; reduced motion shows none.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { $, portalRoot } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';

const COLORS = ['#c4631f', '#d9a33a', '#a8341c', '#e08a2c', '#8a3b17', '#f2a516'];
const OVAL = 'M50 4C70 22 88 40 80 66C72 88 58 94 50 98C42 94 28 88 20 66C12 40 30 22 50 4Z';
const MAPLE = 'M50 4L62 28L90 24L74 48L94 66L64 66L50 96L36 66L6 66L26 48L10 24L38 28Z';
const leafBg = (c, k) => `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${k ? MAPLE : OVAL}" fill="${c}" stroke="#3d302f" stroke-opacity=".4" stroke-width="2"/></svg>`)}")`;
const gameOpen = () => !!$('[role="dialog"][aria-label="Buddy\'s games"]');
let uid = 0;

export default function Fun({ progress = false }) {
  const [bursts, setBursts] = useState([]);
  const bar = useRef(null);

  useEffect(() => {
    let ticking = false;
    const onClick = (e) => {
      if (calm() || gameOpen() || (!e.clientX && !e.clientY)) return; // keyboard "clicks" have no spot to burst from
      const id = ++uid;
      const leaves = Array.from({ length: 8 }, (_, i) => { const a = Math.random() * Math.PI * 2, d = 36 + Math.random() * 60; return { i, x: Math.round(Math.cos(a) * d), y: Math.round(Math.sin(a) * d + 28), r: Math.round(Math.random() * 540 - 270) }; });
      setBursts((b) => [...b.slice(-5), { id, x: e.clientX, y: e.clientY, leaves }]);
      setTimeout(() => setBursts((b) => b.filter((v) => v.id !== id)), 1200);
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
      <div className="tnf-burst" aria-hidden="true">
        {bursts.map((b) => b.leaves.map((l) => <i key={`${b.id}-${l.i}`} style={{ left: `${b.x}px`, top: `${b.y}px`, backgroundImage: leafBg(COLORS[l.i % COLORS.length], l.i % 2), '--x': `${l.x}px`, '--y': `${l.y}px`, '--r': `${l.r}deg` }} />))}
      </div>
    </div>,
    portalRoot(),
  );
}
