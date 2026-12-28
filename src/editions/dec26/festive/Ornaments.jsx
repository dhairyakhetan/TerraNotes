// December's small winter pieces, drawn in the magazine's own style (flat fills, ink outlines, the look's colours): a
// hanging bauble on a silver thread (Bauble: hung from the web article wire between the cards, src/editions/pages.js
// HANGERS) and a snowflake (Flake: the home hero, WinterHome.jsx). Loops (class dz + their own, in look.css) move transform / opacity only and stop for reduced
// motion, LITE and page swaps (styles/loops.css). Decoration only: hidden from screen readers.
// a bauble: a silver cap and ring, a ball in one of the look's colours with a painted band (zigzag, dots or stripes) and a
// shine; every fourth one is an ice-blue star instead. v: which one (colours and pattern follow it), string: the thread's
// length, s: the ball's width
const BALL = ['var(--red)', 'var(--green)', 'var(--blue)', 'var(--yellow)', 'var(--red)', 'var(--purple)'];
const PAINT = ['var(--yellow)', 'var(--card)', 'var(--yellow)', 'var(--red)', 'var(--card)', 'var(--yellow)'];
const STAR = 'M30 6 L36.5 22 L54 23 L40.5 34 L45 51 L30 41.5 L15 51 L19.5 34 L6 23 L23.5 22 Z';
export function Bauble({ string = 40, s = 34, v = 0, delay = 0, style }) {
  const star = v % 4 === 3, ball = BALL[v % 6], paint = PAINT[v % 6], k = v % 3;
  return (
    <div aria-hidden="true" className="dz dec-sway" style={{ position: "absolute", width: `${s}px`, height: `${string + s * 1.25}px`, animationDelay: `${delay}s`, pointerEvents: "none", ...style }}>
      <div style={{ position: "absolute", left: `${s / 2 - 0.7}px`, top: "0", width: "1.4px", height: `${string}px`, background: "var(--string)" }} />
      <svg width={s} height={s * 1.25} viewBox="0 0 60 75" style={{ position: "absolute", left: "0", top: `${string - 2}px`, overflow: "visible" }}>
        <circle cx="30" cy="3" r="3" style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "1.6" }} />
        {star ? (
          <path d={STAR} transform="translate(0 6)" style={{ fill: "var(--yellow)", stroke: "var(--ink)", strokeWidth: "2.2", strokeLinejoin: "round" }} />
        ) : (
          <>
            <rect x="22" y="6" width="16" height="9" style={{ fill: "var(--yellow)", stroke: "var(--ink)", strokeWidth: "2" }} />
            <circle cx="30" cy="42" r="27" style={{ fill: ball, stroke: "var(--ink)", strokeWidth: "2.2" }} />
            {k === 0 && <path d="M5 42 L11 36 L17 42 L23 36 L30 42 L37 36 L43 42 L49 36 L55 42" style={{ fill: "none", stroke: paint, strokeWidth: "3", strokeLinejoin: "round" }} />}
            {k === 1 && [12, 21, 30, 39, 48].map((x) => <circle key={x} cx={x} cy="42" r="2.8" style={{ fill: paint }} />)}
            {k === 2 && <><path d="M5 36 Q30 30 55 36" style={{ fill: "none", stroke: paint, strokeWidth: "3" }} /><path d="M5 48 Q30 54 55 48" style={{ fill: "none", stroke: paint, strokeWidth: "3" }} /></>}
            <path d="M17 28 Q20 22 26 20" style={{ fill: "none", stroke: "var(--card)", strokeWidth: "3", strokeLinecap: "round", opacity: ".75" }} />
          </>
        )}
      </svg>
    </div>
  );
}

// a six-armed snowflake, white with an ink outline, falling slowly (look.css .dec-snow) from where it's put
export const Flake = ({ left, top, s, delay }) => (
  <svg className="dz dec-snow" width={s} height={s} viewBox="0 0 40 40" style={{ position: "absolute", left: `${left}px`, top: `${top}px`, opacity: "0", animationDelay: `${delay}s`, overflow: "visible" }}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a} 20 20)`}>
        <path d="M20 3 L20 37 M14 8 L20 13 L26 8 M14 32 L20 27 L26 32" style={{ fill: "none", stroke: "var(--ink)", strokeWidth: "5", strokeLinecap: "round", strokeLinejoin: "round" }} />
        <path d="M20 3 L20 37 M14 8 L20 13 L26 8 M14 32 L20 27 L26 32" style={{ fill: "none", stroke: "var(--card)", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round" }} />
      </g>
    ))}
  </svg>
);
