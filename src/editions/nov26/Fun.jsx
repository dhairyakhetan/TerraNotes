// November's small surprises (FallHome.jsx and Article.jsx draw it), in the pop-up layer:
// - a reading-progress line along the top of the home page (progress: the article pages have their own);
// - a kulhad cup (bottom left) that pours an autumn fortune, as many as you like;
// - clicking empty page space (not text, not right after a scroll, one pile per 0.7s) rakes up a little pile of leaves
//   (toasts at 10 and 30 piles);
// - secret words typed anywhere: "chai", "autumn" / "fall" (a leaf storm), "boo" and the Konami code (Buddy flies by),
//   "pujo".
// None of it runs while Buddy's games are open (their keys are the games'); the cup sits under the games' backdrop.
// Inside AQ's website the cup rises clear of AQ's phone dock; it tucks away while the page scrolls (so it never sits on
// the text being read) and comes back a moment after it stops. Reduced motion: no bursts, storms or ghosts.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { $, portalRoot } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { HOST } from '../../host.js';

const COLORS = ['#c4631f', '#d9a33a', '#a8341c', '#e08a2c', '#8a3b17', '#f2a516'];
const OVAL = 'M50 4C70 22 88 40 80 66C72 88 58 94 50 98C42 94 28 88 20 66C12 40 30 22 50 4Z';
const MAPLE = 'M50 4L62 28L90 24L74 48L94 66L64 66L50 96L36 66L6 66L26 48L10 24L38 28Z';
const leafBg = (c, k) => `url("data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${k ? MAPLE : OVAL}" fill="${c}" stroke="#3d302f" stroke-opacity=".4" stroke-width="2"/></svg>`)}")`;
const FORTUNES = [
  'Your next chai will be exactly the right temperature. Drink it slowly.',
  'A playlist will suddenly fit the weather this week.',
  'Somebody is going to ask to borrow your shawl. Say yes.',
  'The evening walk home will be under streetlights. Take the long way.',
  'You will find a book on College Street you were not looking for.',
  'Today’s forecast: 70% cozy, 30% nolen gur.',
  'A blanket is finally needed tonight. Enjoy the small victory.',
  'Text the friend you keep meaning to text. They miss you too.',
  'Roasted peanuts in a paper cone are in your near future.',
  'Your fan stays off today. Notice the quiet.',
  'Write one line about this month before it leaves. Fall does not wait.',
  'Somewhere a tram bell is ringing just for you.',
];
const KONAMI = 'ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a';
const gameOpen = () => !!$('[role="dialog"][aria-label="Buddy\'s games"]');
let uid = 0;

export default function Fun({ progress = false }) {
  const [card, setCard] = useState(null); // { text, n } while the fortune card is open
  const [toast, setToast] = useState(null);
  const [bursts, setBursts] = useState([]), [storm, setStorm] = useState(0), [ghost, setGhost] = useState(0);
  const bar = useRef(null), cup = useRef(null), again = useRef(null), last = useRef(-1), sips = useRef(0), raked = useRef(0);
  const toastTimer = useRef(0), restTimer = useRef(0), lastRake = useRef(0), lastScroll = useRef(0);
  const [away, setAway] = useState(false);

  const say = (msg) => { setToast(msg); clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToast(null), 2400); };
  const burst = (x, y, n) => {
    if (calm()) return;
    const id = ++uid;
    const leaves = Array.from({ length: n }, (_, i) => { const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70; return { i, x: Math.round(Math.cos(a) * d), y: Math.round(Math.sin(a) * d + 30), r: Math.round(Math.random() * 540 - 270) }; });
    setBursts((b) => [...b, { id, x, y, leaves }]);
    setTimeout(() => setBursts((b) => b.filter((v) => v.id !== id)), 1200);
  };
  const leafStorm = () => { if (calm()) return; setStorm((s) => s || Date.now()); setTimeout(() => setStorm(0), 4200); };
  const boo = () => { if (calm()) return; setGhost((g) => g || Date.now()); setTimeout(() => setGhost(0), 6200); };
  const pour = () => {
    let i; do { i = Math.floor(Math.random() * FORTUNES.length); } while (i === last.current);
    last.current = i; sips.current += 1;
    setCard({ text: FORTUNES[i], n: sips.current > 4 ? 'ok you really like these' : `sip ${sips.current}` });
  };
  const closeCard = (focus) => { setCard(null); if (focus) cup.current?.focus(); };

  useEffect(() => { if (card) again.current?.focus(); }, [card != null]);
  useEffect(() => {
    let keys = [], buf = '', ticking = false;
    const onClick = (e) => { // a click on empty page space rakes up leaves
      if (e.defaultPrevented || gameOpen()) return;
      const t = e.composedPath()[0];
      if (t?.closest?.('a,button,input,textarea,select,label,[role=button],[role=dialog],img,svg,video,canvas,p,h1,h2,h3,h4,li,blockquote')) return;
      const now = performance.now();
      if (now - lastRake.current < 700 || now - lastScroll.current < 400) return; // one pile per tap: not a quick repeat, not the tap that stops a scroll
      lastRake.current = now;
      burst(e.clientX, e.clientY, 9);
      raked.current += 1;
      if (raked.current === 10) say('10 piles raked. Fall is proud of you.');
      if (raked.current === 30) say('30 piles. Please go outside and touch real leaves.');
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { setCard(null); return; }
      if (gameOpen() || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.composedPath()[0];
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      keys.push(e.key); if (keys.length > 10) keys.shift();
      if (keys.join(',') === KONAMI) { keys = []; boo(); say('Buddy says boo. Then hi.'); return; }
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      if (/chai$/.test(buf)) { buf = ''; say('One cutting chai, coming up.'); burst(innerWidth / 2, innerHeight / 2, 16); }
      else if (/(autumn|fall)$/.test(buf)) { buf = ''; leafStorm(); say('Leaf storm incoming.'); }
      else if (/boo$/.test(buf)) { buf = ''; boo(); }
      else if (/pujo$/.test(buf)) { buf = ''; say('Asche bochor abar hobe.'); }
    };
    const draw = () => { ticking = false; const h = document.documentElement, max = h.scrollHeight - innerHeight; if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
    const onScroll = () => {
      lastScroll.current = performance.now();
      setAway(true); clearTimeout(restTimer.current); restTimer.current = setTimeout(() => setAway(false), 1200);
      if (progress && !ticking) { ticking = true; requestAnimationFrame(draw); }
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    addEventListener('scroll', onScroll, { passive: true });
    if (progress) draw();
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); removeEventListener('scroll', onScroll); clearTimeout(toastTimer.current); clearTimeout(restTimer.current); };
  }, [progress]);

  const low = HOST.embedded ? 96 : 16; // clear of AQ's phone dock
  return createPortal(
    <div className="tnf">
      {progress && <div ref={bar} className="tnf-progress" aria-hidden="true" />}
      <div className="tnf-burst" aria-hidden="true">
        {bursts.map((b) => b.leaves.map((l) => <i key={`${b.id}-${l.i}`} style={{ left: `${b.x}px`, top: `${b.y}px`, backgroundImage: leafBg(COLORS[l.i % COLORS.length], l.i % 2), '--x': `${l.x}px`, '--y': `${l.y}px`, '--r': `${l.r}deg` }} />))}
      </div>
      {storm > 0 && <div className="tnf-storm" aria-hidden="true">{Array.from({ length: 46 }, (_, i) => <i key={`${storm}-${i}`} style={{ left: `${(Math.random() * 100).toFixed(1)}%`, animationDelay: `${(Math.random() * 1.4).toFixed(2)}s`, animationDuration: `${(2 + Math.random() * 1.4).toFixed(2)}s`, backgroundImage: leafBg(COLORS[i % COLORS.length], i % 3 === 0), '--x': `${Math.round(Math.random() * 240) - 120}px`, '--r': `${Math.round(Math.random() * 720 - 360)}deg` }} />)}</div>}
      {ghost > 0 && (
        <div key={ghost} className="tnf-ghost" aria-hidden="true">
          <svg viewBox="0 0 100 110" width="110"><path d="M50 6C26 6 12 24 12 48v52l12-10 13 10 13-10 13 10 13-10 12 10V48C88 24 74 6 50 6Z" fill="#fffff8" stroke="#3d302f" strokeWidth="3" /><circle cx="38" cy="46" r="6" fill="#3d302f" /><circle cx="62" cy="46" r="6" fill="#3d302f" /><ellipse cx="50" cy="64" rx="7" ry="9" fill="#3d302f" /><circle cx="28" cy="58" r="5" fill="#f2a516" opacity=".6" /><circle cx="72" cy="58" r="5" fill="#f2a516" opacity=".6" /><path d="M70 12l6-8 4 10z" fill="#c8401c" /></svg>
        </div>
      )}
      <button ref={cup} type="button" className={`tnf-cup${away && !card ? ' tnf-away' : ''}`} style={{ bottom: `${low}px` }} aria-label="Get an autumn fortune" aria-expanded={card != null} aria-controls="tnf-fortune" onClick={() => (card ? closeCard(false) : pour())}>
        <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="#fffff8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><g className="tnf-steam"><path d="M12 4c-1.5 2 1.5 3 0 5M17 3c-1.5 2 1.5 3 0 5" /></g><path d="M6 12h18l-2.5 14a2 2 0 0 1-2 1.7H10.5a2 2 0 0 1-2-1.7z" /><path d="M7 16h16" /></svg>
      </button>
      {card && (
        <div id="tnf-fortune" className="tnf-fortune" role="dialog" aria-label="Autumn fortune" style={{ bottom: `${low + 68}px` }}>
          <div className="k">Kulhad fortune · Nov 2026</div>
          <p className="f" aria-live="polite">{card.text}</p>
          <div className="row"><span className="n">{card.n}</span><span><button ref={again} type="button" onClick={pour}>Another</button> <button type="button" className="x" aria-label="Close fortune" onClick={() => closeCard(true)}>✕</button></span></div>
        </div>
      )}
      <div className={`tnf-toast${toast ? ' on' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>,
    portalRoot(),
  );
}
