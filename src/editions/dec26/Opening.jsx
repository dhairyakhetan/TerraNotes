// What follows the notebook opening (shared/IntroNotebook.jsx) on December's home page. It happens on the page's own hero
// (WinterHome.jsx), not over it: as the notebook lifts away there is only the night, the Howrah Bridge and the river; this
// month's magazine drops into the water, drifts to the middle, then lifts out of the river into its usual place while the
// rest of the page fades in, all by itself. The magazine is the page's real one all along: each step
// (STEPS) is only a transform away from where it normally lies, so Skip, or a click anywhere, can cut in at any moment and it
// carries on from where it is. Its tilt on the water is drawn flat (squashed, not turned in 3D): Safari can draw a layer
// turned in 3D under the moving river beside it. Reduced motion: the same steps, without the travelling.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { introWanted } from '../../lib/introNotebook.js';
import { stripBase } from '../../lib/base.js';
import { homeOf } from '../../lib/routes.js';
import { calm } from '../../lib/motion.js';
import { pageZoom } from '../../lib/layoutMode.js';
import { lockScroll, unlockScroll } from '../../lib/scrollLock.js';
import { FONT } from '../../styles/fonts.js';

// step → [how long it lasts (ms), the next one]. wait: behind the notebook, until it's gone and the pictures are here ·
// night: nothing but the river · fall · drift, and a moment's rest · home: up to its place
const STEPS = { wait: [0], night: [450, 'fall'], fall: [620, 'drift'], drift: [1950, 'home'], home: [1100, 'done'], done: [0] };
// whenever the notebook plays over this page (its rules: lib/introNotebook.js), not on a link to one of its sections
const due = () => {
  const home = homeOf(stripBase(location.pathname));
  return !window.aqIntroOut && !!home && !home.section && !new URLSearchParams(location.search).has('by') && (window.aqIntro || introWanted());
};

// true once these pictures are downloaded and ready to draw, so none is ever seen half there (after 8 s: show what there is)
export function useReady(urls) {
  const [ready, setReady] = useState(false);
  const key = urls.join();
  useEffect(() => {
    let live = true;
    const all = key.split(',').map((src) => { const img = new Image(); img.fetchPriority = 'high'; img.src = src; return img.decode().catch(() => {}); });
    const t = setTimeout(() => setReady(true), 8000);
    Promise.all(all).then(() => live && setReady(true));
    return () => { live = false; clearTimeout(t); };
  }, [key]);
  return ready;
}

export function useOpening(ready) {
  const [step, setStep] = useState(() => (due() ? 'wait' : 'done'));
  const [out, setOut] = useState(false); // the notebook has gone
  const on = step !== 'done' && step !== 'home';
  useEffect(() => {
    if (step !== 'wait') return undefined;
    const gone = () => setOut(true);
    if (window.aqIntroOut) gone();
    addEventListener('aq-intro-out', gone);
    return () => removeEventListener('aq-intro-out', gone);
  }, [step]);
  // (the notebook holds the page still, and has the keyboard, until then)
  useLayoutEffect(() => {
    if (!on || !out) return undefined;
    window.scrollTo(0, 0);
    lockScroll();
    const key = (e) => {
      if (e.key !== 'Escape' && (!['Enter', ' '].includes(e.key) || e.composedPath()[0].closest?.('button,a'))) return;
      e.preventDefault();
      setStep('home');
    };
    addEventListener('keydown', key);
    return () => { unlockScroll(); removeEventListener('keydown', key); };
  }, [on, out]);
  useEffect(() => {
    if (step === 'wait' && out && ready) { // (once the river has really been drawn: a slow phone mustn't miss the fall)
      let f = requestAnimationFrame(() => { f = requestAnimationFrame(() => setStep('night')); });
      return () => cancelAnimationFrame(f);
    }
    const [ms, next] = STEPS[step];
    if (!next) return undefined;
    const t = setTimeout(() => setStep(next), ms);
    return () => clearTimeout(t);
  }, [step, out, ready]);
  return { step, on, out, lift: () => setStep('home') };
}

// The magazine (children: its cover, WinterHome.jsx Cover), w px wide with its top left corner at left, top. water: how
// tall the river is at the hero's foot.
export function Magazine({ web, room, water, w, left, top, opening, children }) {
  const { step, on, out, lift } = opening;
  const mag = useRef(null);
  const [h, setH] = useState(web ? w * 1.45 : w * 1.55);
  useLayoutEffect(() => { setH(mag.current.offsetHeight); }, [w, room]);

  const mid = web ? 720 : 195, from = web ? -450 : -96; // it lands this far from the middle
  const low = Math.max(0, room - (innerHeight / pageZoom() - (web ? 80 : 64))); // how much of the hero a very short screen can't show
  // afloat it's small enough to lie wholly in the river
  const size = web ? 126 : Math.min(132, water * 0.68), deep = web ? 0.55 : 0.62, afloat = size / w, wet = room - low - water * deep - (top + h / 2);
  const above = [from, -(top + h), 0.91, -30, afloat]; // [x, y, how flat it lies, turn, size]
  const [x, y, flat, rz, s] = { wait: above, night: above, fall: [from, wet, 0.56, -16, afloat], drift: [0, wet, 0.64, 5, afloat] }[step] || [0, 0, 1, -1.5, 1];
  const move = { fall: '620ms cubic-bezier(.55,.06,.9,.6)', drift: '1700ms cubic-bezier(.3,.1,.3,1)', home: '1000ms cubic-bezier(.3,0,.1,1)' }[step];
  const dx = on ? mid - (left + w / 2) + x : 0;

  return (
    <div onClick={on ? lift : undefined} style={{ position: "absolute", inset: "0", zIndex: on ? "2" : undefined, pointerEvents: on ? "auto" : "none" }}>
      {step === 'drift' && [0, 1].map((i) => <span key={i} aria-hidden="true" className="dz dec-splash" style={{ position: "absolute", left: `${mid + from - size * 0.75}px`, top: `${room - low - water * (deep - 0.04) - size * 0.22}px`, width: `${size * 1.5}px`, height: `${size * 0.44}px`, boxSizing: "border-box", border: "2px solid var(--yellow)", borderRadius: "50%", animationDelay: `${i * 0.16}s` }} />)}
      <div ref={mag} style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${w}px`, pointerEvents: "auto", transform: `translate(${dx.toFixed(1)}px,${y.toFixed(1)}px) scaleY(${flat}) rotate(${rz}deg) scale(${s.toFixed(3)})`, transition: calm() || !move ? "none" : `transform ${move}` }}>
        <div className={step === 'drift' ? 'dz dec-bob' : undefined} style={{ position: "relative" }}>
          {children}
        </div>
      </div>
      {on && out && <button type="button" onClick={lift} style={{ position: "absolute", right: web ? "40px" : "12px", top: web ? "24px" : "10px", minWidth: "44px", minHeight: "44px", padding: "0 12px", border: "0", background: "none", cursor: "pointer", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "17px" : "15px", letterSpacing: "0.4px", color: "var(--card)" }}>Skip <span aria-hidden="true">→</span></button>}
    </div>
  );
}
