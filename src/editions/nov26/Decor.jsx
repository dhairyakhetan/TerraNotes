// November 2026's decorations on the home pages (src/editions/pages.js DECOR; the page draws them first, so its cards
// sit on top), for the fall issue: a garland of autumn leaves strung across the top, a "sweater weather" tag, leaves
// falling, and on web a mug of chai steaming in the corner. Positions are on the home artboard (web 1440, phone 390),
// in the spots October's doodles used, clear of Buddy's corner (shared/buddy/Buddy.jsx). Decoration only: hidden from
// screen readers. Colours: the look's (the leaves' own in look.js `art`). They move a little (class "dz" + their own,
// loops in look.css): the garland's leaves sway, the tag swings, leaves fall, the steam rises.
import { FONT } from '../../styles/fonts.js';
import { LOOK } from './look.js';

const A = LOOK.art;
const MAPLE = 'M50 4 L58 24 L72 15 L68 36 L88 31 L78 48 L95 56 L70 62 L75 79 L54 70 L52 96 L48 96 L46 70 L25 79 L30 62 L5 56 L22 48 L12 31 L32 36 L28 15 L42 24 Z';
const OAK = 'M50 6 C60 12 70 14 66 26 C78 26 80 38 70 44 C82 50 78 64 66 62 C70 76 60 84 52 80 L52 96 L48 96 L48 80 C40 84 30 76 34 62 C22 64 18 50 30 44 C20 38 22 26 34 26 C30 14 40 12 50 6 Z';
const FILL = [A.maple, A.oak, A.elm, 'var(--yellow)', 'var(--green)'];

// one leaf, maple or oak, `s` px wide, turned `r` degrees, with its midrib
const Leaf = ({ s, kind, c, r = 0, className, style }) => (
  <svg className={className} width={s} height={s} viewBox="0 0 100 100" style={{ position: "absolute", overflow: "visible", ...style }}>
    <g transform={`rotate(${r} 50 50)`}>
      <path d={kind ? OAK : MAPLE} style={{ fill: c, stroke: "var(--ink)", strokeWidth: "4", strokeLinejoin: "round" }} />
      <path d="M50 92 L50 30" style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "3", opacity: ".45" }} />
    </g>
  </svg>
);

// a string of leaves in swags, each tied on and swaying a little
function Garland({ width, top, swags, sag, step }) {
  const seg = width / swags, at = [];
  const y = (x) => 4 + sag * Math.sin(Math.PI * ((x % seg) / seg));
  for (let x = step / 2; x < width; x += step) at.push(x);
  const path = Array.from({ length: Math.ceil(width) + 1 }, (_, x) => `${x ? 'L' : 'M'}${x} ${y(x).toFixed(1)}`).join(' ');
  return (
    <div style={{ position: "absolute", left: "0", top: `${top}px`, width: `${width}px`, height: `${sag + 50}px` }}>
      <svg width={width} height={sag + 8} style={{ position: "absolute", left: "0", top: "0" }}><path d={path} style={{ fill: "none", stroke: "var(--string)", strokeWidth: "1.6" }} /></svg>
      {at.map((x, i) => (
        <div key={x} className="dz nov-sway" style={{ position: "absolute", left: `${x - 13}px`, top: `${y(x) - 2}px`, width: "26px", height: "34px", animationDelay: `${-(i * 0.9) % 4.4}s` }}>
          <Leaf s={26} kind={i % 2} c={FILL[i % FILL.length]} r={180} style={{ left: "0", top: "6px" }} />
        </div>
      ))}
    </div>
  );
}

function Tag({ left, top, w, size, deg }) {
  return (
    <div className="dz nov-sway" style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${w}px`, boxSizing: "border-box", padding: `${Math.round(w * 0.1)}px`, background: "var(--cream)", border: "2px solid var(--ink)", boxShadow: "3px 3px 0 var(--red)", transform: `rotate(${deg}deg)`, fontFamily: FONT.hand, fontSize: `${size}px`, lineHeight: "1", color: "var(--ink)", textAlign: "center" }}>
      <div style={{ width: "10px", height: "10px", margin: "0 auto 6px", borderRadius: "50%", border: "2px solid var(--ink)", background: "var(--card)" }} />
      sweater weather!
    </div>
  );
}

// a cup of chai with steam curling off it (web)
const Mug = ({ left, top }) => (
  <svg width="64" height="78" viewBox="0 0 64 78" style={{ position: "absolute", left: `${left}px`, top: `${top}px`, overflow: "visible" }}>
    {[14, 26, 38].map((x, i) => <path key={x} className="dz nov-steam" d={`M${x} 26 q-6 -8 0 -14 q6 -6 0 -14`} style={{ fill: "none", stroke: "var(--string)", strokeWidth: "2.4", strokeLinecap: "round", animationDelay: `${-i * 1.2}s` }} />)}
    <path d="M4 32 H48 V62 Q48 74 36 74 H16 Q4 74 4 62 Z" style={{ fill: "var(--red)", stroke: "var(--ink)", strokeWidth: "2.4", strokeLinejoin: "round" }} />
    <path d="M48 40 Q60 40 60 50 Q60 60 48 60" style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "2.4" }} />
    <path d="M4 32 H48" style={{ stroke: "var(--ink)", strokeWidth: "2.4" }} />
    <path d="M14 48 h24 M14 56 h24" style={{ stroke: "var(--yellow)", strokeWidth: "3", strokeLinecap: "round" }} />
  </svg>
);

// a leaf falling from the garland, turning as it goes (each one starts `delay` seconds into the loop)
const Falling = ({ left, top, delay, i }) => (
  <Leaf s={18} kind={i % 2} c={FILL[i % 3]} r={i * 40} className="dz nov-fall" style={{ left: `${left}px`, top: `${top}px`, opacity: "0", animationDelay: `${delay}s` }} />
);

export default function Nov26Decor({ web }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", pointerEvents: "none" }}>
      {web ? (
        <>
          <Garland width={1440} top={80} swags={4} sag={26} step={60} />
          <Tag left={1262} top={452} w={132} size={20} deg={5} />
          <Mug left={1300} top={760} />
          <Leaf s={40} kind={0} c={A.maple} r={-20} style={{ left: "880px", top: "462px" }} />
          <Leaf s={30} kind={1} c={A.oak} r={25} style={{ left: "1010px", top: "872px" }} />
          {[[640, 0], [700, 5.5], [1160, 1.8], [1250, 7.3], [1350, 3.6], [1120, 9.1]].map(([x, d], i) => <Falling key={x} left={x} top={120} delay={d} i={i} />)}
        </>
      ) : (
        <>
          <Garland width={390} top={64} swags={2} sag={14} step={42} />
          <Tag left={288} top={266} w={92} size={15} deg={6} />
          <Leaf s={28} kind={0} c={A.maple} r={-15} style={{ left: "300px", top: "626px" }} />
          <Leaf s={22} kind={1} c={A.oak} r={30} style={{ left: "334px", top: "742px" }} />
          {[[40, 0], [200, 4.2], [356, 8.1]].map(([x, d], i) => <Falling key={x} left={x} top={96} delay={d} i={i} />)}
        </>
      )}
    </div>
  );
}
