// December's opening, in place of the site's notebook (data/editions.js opening: true; when it plays: lib/introNotebook.js).
// It happens on the home page's own hero (WinterHome.jsx), not over it: the empty night, the Howrah Bridge and the river;
// this month's magazine drops into the water, drifts to the middle and waits ("click it"). A click opens it in front of
// the reader: the editors' note inside the cover, what's in the issue beside it. Then it closes and settles into its
// usual place while the rest of the page fades in. The magazine is the page's real one all along: each step (STEPS) is
// only a transform away from where it normally lies, so a click or Skip can cut in at any moment and it carries on from
// where it is. Reduced motion: the same steps, without the travelling.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { introSeen, introWanted } from '../../lib/introNotebook.js';
import { stripBase, withBase } from '../../lib/base.js';
import { homeOf } from '../../lib/routes.js';
import { useEdition } from '../../lib/edition.js';
import { calm } from '../../lib/motion.js';
import { pageZoom } from '../../lib/layoutMode.js';
import { lockScroll, unlockScroll } from '../../lib/scrollLock.js';
import { FONT } from '../../styles/fonts.js';
import { useCountdown } from './Countdown.jsx';
import { contents, COVER } from './winter.js';

// step → [how long it lasts (ms), the next one]. night: nothing but the river · fall · drift · here: waiting for the
// click · open: time to read it · home: back to its place
const STEPS = { night: [450, 'fall'], fall: [620, 'drift'], drift: [1700, 'here'], here: [0], open: [6400, 'home'], home: [950, 'done'], done: [0] };
let played = false; // once per page load, however often the reader comes back to the home page
const due = () => {
  const home = homeOf(stripBase(location.pathname));
  return !played && !!home && !home.section && !new URLSearchParams(location.search).has('by') && introWanted();
};

export function useOpening() {
  const [step, setStep] = useState(() => (due() ? 'night' : 'done'));
  const then = useRef(null); // what to do once it's over: go to the section picked in the contents
  const on = step !== 'done' && step !== 'home';
  useLayoutEffect(() => {
    if (!on) return undefined;
    window.scrollTo(0, 0);
    lockScroll();
    window.aqIntro = true; // (AQ's site reads this too, as with the notebook)
    dispatchEvent(new Event('aq-intro'));
    const key = (e) => {
      if (e.key === 'Escape') setStep('home');
      if ((e.key === 'Enter' || e.key === ' ') && !e.composedPath()[0].closest?.('button,a')) { e.preventDefault(); setStep((s) => (s === 'open' ? 'home' : 'open')); }
    };
    addEventListener('keydown', key);
    return () => { unlockScroll(); removeEventListener('keydown', key); };
  }, [on]);
  useEffect(() => {
    if (step === 'home') { played = true; introSeen(); then.current?.(); then.current = null; }
    const [ms, next] = STEPS[step];
    if (!next) return undefined;
    let t;
    const go = () => { t = setTimeout(() => setStep(next), ms); };
    if (step !== 'night') { go(); return () => clearTimeout(t); }
    // the magazine waits for its cover to be there (not for long)
    let live = true;
    const img = new Image();
    img.src = withBase('/editions/dec26/winter/cover-art.webp');
    Promise.race([img.decode().catch(() => {}), new Promise((ok) => { setTimeout(ok, 2500); })]).then(() => live && go());
    return () => { live = false; clearTimeout(t); };
  }, [step]);
  return { step, on, open: () => setStep('open'), close: (after) => { then.current = after || null; setStep('home'); } };
}

const EASE = 'cubic-bezier(0.22,1,0.36,1)';

// The magazine (children: its cover, WinterHome.jsx Cover), w px wide with its top left corner at left, top. water: how
// tall the river is at the hero's foot.
export function Magazine({ web, room, water, w, left, top, opening, onPick, children }) {
  const { step, on } = opening;
  const mag = useRef(null);
  const [h, setH] = useState(web ? w * 1.45 : w * 1.55);
  useLayoutEffect(() => { setH(mag.current.offsetHeight); }, [w, room]);

  const mid = web ? 720 : 195, still = calm();
  const low = Math.max(0, room - (innerHeight / pageZoom() - (web ? 80 : 64))); // how much of the hero a very short screen can't show
  const k = Math.min((room - low - (web ? 64 : 104)) / h, web ? 1.45 : 350 / w); // open, facing the reader
  // afloat it's small enough to lie wholly in the river
  const size = web ? 126 : Math.min(132, water * 0.68), deep = web ? 0.55 : 0.54, afloat = size / w, wet = room - low - water * deep - (top + h / 2);
  const [x, y, rx, rz, s] = {
    night: [-(web ? 450 : 96), -(top + h), 24, -30, afloat],
    fall: [-(web ? 450 : 96), wet, 62, -16, afloat],
    drift: [0, wet, 56, 5, afloat],
    here: [0, wet, 56, 5, afloat],
    open: [web ? (w * k) / 2 : 0, (room - low) / 2 + (web ? 0 : 14) - (top + h / 2), 0, 0, k],
  }[step] || [0, 0, 0, -1.5, 1];
  const move = { fall: '620ms cubic-bezier(.55,.06,.9,.6)', drift: '1700ms cubic-bezier(.3,.1,.3,1)', open: `900ms ${EASE}`, home: `900ms ${EASE} 120ms` }[step];
  const dx = on ? mid - (left + w / 2) + x : 0;
  const tween = (t) => (still || !t ? 'none' : `transform ${t}`);
  const face = { position: "absolute", inset: "0", boxSizing: "border-box", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  const floating = step === 'drift' || step === 'here';

  // (while it plays, only the button and the contents take clicks themselves: the see-through boxes that hold the pages in
  // 3D would lie in front of them; every other click falls to the scene behind)
  return (
    <div onClick={step === 'open' ? () => opening.close() : on ? opening.open : undefined} style={{ position: "absolute", inset: "0", zIndex: on ? "2" : undefined, perspective: step === 'done' ? undefined : "1300px", pointerEvents: on ? "auto" : "none", cursor: on ? "pointer" : undefined }}>
      {floating && [0, 1].map((i) => <span key={i} aria-hidden="true" className={`dz ${step === 'here' ? 'dec-ring' : 'dec-splash'}`} style={{ position: "absolute", left: `${mid + (step === 'here' ? 0 : x - (web ? 450 : 96)) - size * 0.75}px`, top: `${room - low - water * (deep - 0.04) - size * 0.22}px`, width: `${size * 1.5}px`, height: `${size * 0.44}px`, boxSizing: "border-box", border: "2px solid var(--yellow)", borderRadius: "50%", animationDelay: `${i * (step === 'here' ? 1.9 : 0.16)}s` }} />)}
      <div ref={mag} style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${w}px`, transformStyle: step === 'done' ? undefined : "preserve-3d", transform: `translate3d(${dx.toFixed(1)}px,${y.toFixed(1)}px,0) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${s.toFixed(3)})`, transition: tween(move), pointerEvents: step === 'done' ? "auto" : "none" }}>
        <div className={floating ? 'dz dec-bob' : undefined} style={{ position: "relative", transformStyle: step === 'done' ? undefined : "preserve-3d" }}>
          {/* its soft shadow is a sheet of its own: on the cover it would reach past the spine and cut into the page as it turns */}
          <span aria-hidden="true" style={{ position: "absolute", inset: "0", boxShadow: "0 22px 44px rgba(0,0,0,.45)", transform: step === 'done' ? undefined : "translateZ(-2px)" }} />
          {step !== 'done' && <Contents web={web} h={h} w={w} show={step === 'open' || step === 'home'} live={step === 'open'} onPick={onPick} style={{ ...face, transform: "translateZ(-1px)" }} />}
          <div style={{ transformOrigin: "0 50%", transformStyle: step === 'done' ? undefined : "preserve-3d", transform: step === 'done' ? undefined : `rotateY(${step === 'open' ? -180 : 0}deg)`, transition: tween(step === 'open' ? `1000ms cubic-bezier(.4,.1,.2,1) 320ms` : `620ms cubic-bezier(.4,.1,.3,1)`) }}>
            <div style={step === 'done' ? undefined : { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>{children}</div>
            {step !== 'done' && <Letter w={w} style={{ ...face, transform: "rotateY(180deg)" }} />}
            {on && step !== 'open' && <button type="button" aria-label="Open the magazine" onClick={(e) => { e.stopPropagation(); opening.open(); }} style={{ ...face, zIndex: "1", padding: "0", border: "0", background: "none", cursor: "pointer", pointerEvents: "auto", transform: "translateZ(1px)" }} />}
          </div>
        </div>
      </div>
      {step === 'here' && <Hint web={web} style={{ left: `${mid}px`, bottom: `${low + water * deep + size * (web ? 0.56 : 0.6)}px` }} />}
      {on && <button type="button" onClick={(e) => { e.stopPropagation(); opening.close(); }} style={{ position: "absolute", right: web ? "40px" : "12px", top: web ? "24px" : "10px", minWidth: "44px", minHeight: "44px", padding: "0 12px", border: "0", background: "none", cursor: "pointer", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "17px" : "15px", letterSpacing: "0.4px", color: "var(--card)" }}>Skip <span aria-hidden="true">→</span></button>}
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

const PAGE = { background: "var(--card)", color: "var(--ink)", textAlign: "left", overflow: "hidden" };

// inside the cover: the editors' note (seen on web; a phone shows one page at a time)
function Letter({ w, style }) {
  const { number, month } = useEdition(), { done, parts } = useCountdown();
  const px = (n) => `${((n * w) / 340).toFixed(1)}px`;
  const small = { fontFamily: FONT.mono, fontWeight: "700", fontSize: px(10), letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--muted)" };
  return (
    <div style={{ ...style, ...PAGE, padding: `${px(30)} ${px(30)} ${px(24)}`, display: "flex", flexDirection: "column", boxShadow: "inset -18px 0 24px -16px rgba(15,33,66,.35)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", ...small }}><span>Edition {number}</span><span>{month}</span></div>
      <p style={{ margin: "auto 0 0", fontFamily: FONT.serif, fontSize: px(28), lineHeight: "1.16", letterSpacing: "-0.2px" }}>{COVER.blurb}</p>
      <p style={{ margin: `${px(18)} 0 auto`, fontFamily: FONT.hand, fontSize: px(26), lineHeight: "1", color: "var(--hand)" }}>{COVER.signoff}</p>
      <div style={small}>{done ? 'Happy 2027' : `${parts[0][0]} ${parts[0][0] === 1 ? 'day' : 'days'} to 2027`}</div>
    </div>
  );
}

// the first page: what's in the issue. Each line goes to its section.
function Contents({ web, w, show, live, onPick, style }) {
  const edition = useEdition();
  const px = (n) => `${((n * w) / 340).toFixed(1)}px`;
  return (
    <div inert={!live} style={{ ...style, ...PAGE, pointerEvents: "auto", visibility: show ? "visible" : "hidden", padding: web ? `${px(28)} ${px(26)} ${px(14)} ${px(30)}` : "14px 14px 6px 18px", display: "flex", flexDirection: "column", boxShadow: "inset 18px 0 24px -16px rgba(15,33,66,.35), 3px 3px 0 var(--mutedDark), 4px 4px 0 var(--string)" }}>
      <div style={{ fontFamily: FONT.serif, fontSize: web ? px(38) : "25px", lineHeight: "1", letterSpacing: "-0.3px" }}>in this <em style={{ color: "var(--hand)" }}>issue</em></div>
      <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "space-between", marginTop: web ? px(12) : "4px" }}>
        {contents(edition).map(([id, name, note]) => (
          <button key={id} type="button" className="dec-line" onClick={(e) => { e.stopPropagation(); onPick(id); }} style={{ flex: "1 1 auto", minHeight: web ? px(46) : "31px", padding: "0", border: "0", borderTop: "1.5px solid var(--rule)", background: "none", cursor: "pointer", textAlign: "left", color: "inherit", display: "flex", flexDirection: "column", justifyContent: "center", gap: web ? px(3) : "1px" }}>
            <span style={{ fontFamily: FONT.body, fontWeight: "600", fontSize: web ? px(16) : "11.5px", lineHeight: "1.15" }}>{name}</span>
            <span style={{ fontFamily: FONT.body, fontSize: web ? px(11.5) : "8.6px", lineHeight: "1.35", color: "var(--muted)" }}>{note}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
