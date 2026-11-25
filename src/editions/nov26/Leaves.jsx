// November's falling leaves: small maple and oval leaves drifting down, each at its own speed, size and spin, swaying
// side to side as they fall. Decoration only: hidden from screen readers and never catches a tap. Used on the home
// page's dark sections (absolute, inside them), the article pages (Article.jsx: fixed, in the window's side margins on
// web so they never cross the text) and behind Buddy's games (pages.js GAMES_DECOR). The loops carry "dz", so reduced
// motion, LITE and page changes stop them (styles/loops.css): with motion off they simply aren't drawn.
//   fixed: cover the window (in the pop-up layer) instead of the parent. count: how many. zone: 'margins' (web article
//   margins), 'edges' (the outer strips), else anywhere. opacity: how strong (they're meant to be quiet). seed: a different pattern.
import { createPortal } from 'react-dom';
import { calm, LITE } from '../../lib/motion.js';
import { portalRoot } from '../../lib/dom.js';

const COLORS = ['#c4631f', '#e08a2c', '#a8341c', '#d9a33a', '#8a3b17', '#b5562a'];
// a maple leaf and a simple oval leaf, each with its midrib (viewBox 100 × 100)
const MAPLE = 'M50 2 L54 13 L61 9 L60 24 L70 18 L68 31 L84 24 L78 38 L96 40 L82 50 L88 58 L68 58 L72 70 L56 64 L52 72 L52 96 L48 96 L48 72 L44 64 L28 70 L32 58 L12 58 L18 50 L4 40 L22 38 L16 24 L32 31 L30 18 L40 24 L39 9 L46 13 Z';
const OVAL = 'M50 4 C80 24 84 62 52 92 L50 98 L48 92 C16 62 20 24 50 4 Z';
// a steady pseudo-random number in 0..1 for leaf i (so the pattern is the same on every visit)
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

function Leaf({ i, seed, zone, base }) {
  const r = (k) => rnd(i + seed * 17, k);
  // margins: the web article's wide left margin and a thin strip at the right edge (clear of the text and the
  // "in this piece" rail); edges: the phone's outer strips only
  const x = zone === 'margins' ? (r(1) < 0.75 ? 1 + r(2) * 20 : 96.5 + r(2) * 2.5) : zone === 'edges' ? (r(1) < 0.5 ? r(2) * 4 : 95 + r(2) * 4) : 2 + r(2) * 94;
  const size = base + r(3) * base * 0.9, fall = 11 + r(4) * 9, sway = 2.6 + r(5) * 2.4;
  return (
    <div className="fall-drift dz" style={{ position: "absolute", left: `${x}%`, top: "0", animationDuration: `${fall}s`, animationDelay: `${-r(6) * fall}s` }}>
      <div className="fall-sway dz" style={{ animationDuration: `${sway}s`, animationDelay: `${-r(7) * sway}s`, '--tilt': `${(r(8) - 0.5) * 70}deg` }}>
        <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: "block", overflow: "visible", filter: "drop-shadow(0 3px 2px rgba(40,20,8,.25))" }}>
          <path d={r(9) < 0.55 ? MAPLE : OVAL} style={{ fill: COLORS[Math.floor(r(10) * COLORS.length)] }} />
          <path d="M50 92 L50 16" style={{ fill: "none", stroke: "rgba(60,30,10,.45)", strokeWidth: "3" }} />
        </svg>
      </div>
    </div>
  );
}

export default function FallingLeaves({ fixed = false, count = 10, zone = 'all', opacity = 0.85, size = 16, seed = 0, z = 0 }) {
  if (calm() || LITE) return null; // with motion off the page is complete without them
  const layer = (
    <div aria-hidden="true" style={{ position: fixed ? "fixed" : "absolute", inset: "0", overflow: "hidden", pointerEvents: "none", opacity, zIndex: z, "--fall-h": fixed ? "106vh" : "1500px" }}>
      {Array.from({ length: count }, (_, i) => <Leaf key={i} i={i} seed={seed} zone={zone} base={size} />)}
    </div>
  );
  return fixed ? createPortal(layer, portalRoot()) : layer;
}

// behind Buddy's games (src/editions/pages.js GAMES_DECOR): inside the popup's backdrop, under its card
export const GamesLeaves = () => <FallingLeaves count={16} size={18} opacity={0.9} seed={3} />;
