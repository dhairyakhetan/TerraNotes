// What follows the notebook opening (shared/IntroNotebook.jsx) on December's home page. It happens on the page's own hero
// (WinterHome.jsx), not over it: as the notebook lifts away there is only the night, the Howrah Bridge and the river; this
// month's magazine drops into the water, drifts to the middle and waits ("click it"). A click lifts it out of the river
// into its usual place while the rest of the page fades in. The magazine is the page's real one all along: each step
// (STEPS) is only a transform away from where it normally lies, so a click or Skip can cut in at any moment and it
// carries on from where it is. Reduced motion: the same steps, without the travelling.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { introWanted } from '../../lib/introNotebook.js';
import { stripBase } from '../../lib/base.js';
import { homeOf } from '../../lib/routes.js';
import { calm } from '../../lib/motion.js';
import { pageZoom } from '../../lib/layoutMode.js';
import { lockScroll, unlockScroll } from '../../lib/scrollLock.js';
import { FONT } from '../../styles/fonts.js';

// step → [how long it lasts (ms), the next one]. wait: behind the notebook, until it's gone and the pictures are here ·
// night: nothing but the river · fall · drift · here: waiting for the click · home: up to its place
const STEPS = { wait: [0], night: [450, 'fall'], fall: [620, 'drift'], drift: [1700, 'here'], here: [0], home: [1100, 'done'], done: [0] };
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
    if (step === 'wait' && out && ready) setStep('night');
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
  const size = web ? 126 : Math.min(132, water * 0.68), deep = web ? 0.55 : 0.54, afloat = size / w, wet = room - low - water * deep - (top + h / 2);
  const above = [from, -(top + h), 24, -30, afloat], floating = [0, wet, 56, 5, afloat];
  const [x, y, rx, rz, s] = { wait: above, night: above, fall: [from, wet, 62, -16, afloat], drift: floating, here: floating }[step] || [0, 0, 0, -1.5, 1];
  const move = { fall: '620ms cubic-bezier(.55,.06,.9,.6)', drift: '1700ms cubic-bezier(.3,.1,.3,1)', home: '1000ms cubic-bezier(.3,0,.1,1)' }[step];
  const dx = on ? mid - (left + w / 2) + x : 0;
  const rings = step === 'here' ? ['dec-ring', 0, 1.9] : step === 'drift' ? ['dec-splash', from, 0.16] : null;

  return (
    <div onClick={on ? lift : undefined} style={{ position: "absolute", inset: "0", zIndex: on ? "2" : undefined, perspective: step === 'done' ? undefined : "1300px", pointerEvents: on ? "auto" : "none", cursor: on ? "pointer" : undefined }}>
      {rings && [0, 1].map((i) => <span key={i} aria-hidden="true" className={`dz ${rings[0]}`} style={{ position: "absolute", left: `${mid + rings[1] - size * 0.75}px`, top: `${room - low - water * (deep - 0.04) - size * 0.22}px`, width: `${size * 1.5}px`, height: `${size * 0.44}px`, boxSizing: "border-box", border: "2px solid var(--yellow)", borderRadius: "50%", animationDelay: `${i * rings[2]}s` }} />)}
      <div ref={mag} style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${w}px`, pointerEvents: "auto", transform: `translate3d(${dx.toFixed(1)}px,${y.toFixed(1)}px,0) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${s.toFixed(3)})`, transition: calm() || !move ? "none" : `transform ${move}` }}>
        <div className={rings ? 'dz dec-bob' : undefined} style={{ position: "relative" }}>
          {children}
          {on && out && <button type="button" aria-label="Pick up the magazine" onClick={lift} style={{ position: "absolute", inset: "0", padding: "0", border: "0", background: "none", cursor: "pointer" }} />}
        </div>
      </div>
      {step === 'here' && <Hint web={web} style={{ left: `${mid}px`, bottom: `${low + water * deep + size * (web ? 0.56 : 0.6)}px` }} />}
      {on && out && <button type="button" onClick={lift} style={{ position: "absolute", right: web ? "40px" : "12px", top: web ? "24px" : "10px", minWidth: "44px", minHeight: "44px", padding: "0 12px", border: "0", background: "none", cursor: "pointer", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "17px" : "15px", letterSpacing: "0.4px", color: "var(--card)" }}>Skip <span aria-hidden="true">→</span></button>}
    </div>
  );
}

// the small prompt: a paper tag (the bridge behind it is as white as handwriting would be) and an arrow down to the
// magazine, outlined in ink for the same reason
const Hint = ({ web, style }) => (
  <div aria-hidden="true" className="dec-hint" style={{ position: "absolute", width: "200px", marginLeft: "-100px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", pointerEvents: "none", ...style }}>
    <span style={{ padding: web ? "8px 22px 10px" : "6px 18px 8px", background: "var(--card)", color: "var(--ink)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--red)", rotate: "-3deg", fontFamily: FONT.hand, fontWeight: "700", fontSize: web ? "40px" : "34px", lineHeight: "1", whiteSpace: "nowrap" }}>{web ? 'click it' : 'tap it'}</span>
    <svg className="dz dec-point" width="44" height={web ? 60 : 52} viewBox="0 0 44 60" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ overflow: "visible" }}>
      {[["var(--ink)", 12], ["var(--card)", 5]].map(([c, n]) => <path key={n} d="M27 5 C15 18 16 34 22 53 M8 39 L22 54 L35 38" strokeWidth={n} style={{ stroke: c }} />)}
    </svg>
  </div>
);
