// December's words game dressing (src/editions/pages.js WORDS_ART, used by shared/WordsGameSection.jsx): the word sits on
// the steam of a mug of hot chocolate, one round cloud rising from the mug at its bottom left, with two wisps coming off
// the cocoa (look.css .dec-steam), and the A / B / C marks are a bauble, a
// star and a present. Drawn in the cloud's own 200 × 110 box (stretched to the game's cloud size, strokes kept even).
// The marks are line icons in currentColor, so they turn white with the option when it's picked. Decoration only.
import { useEdition } from '../../../lib/edition.js';

// the cloud: round puffs over one soft body [x, y, r]. All of them are outlined first and filled after, so only the outer
// edge shows a line
const PUFFS = [[29, 65, 20], [54, 48, 23], [90, 37, 26], [128, 40, 25], [159, 53, 21], [177, 72, 20], [47, 86, 17], [75, 89, 18], [105, 90, 18], [134, 89, 18], [160, 85, 17]];
const Puffs = () => <>{PUFFS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}<rect x="30" y="42" width="140" height="48" rx="20" /></>;

export function Steam({ w, h }) {
  const { look } = useEdition(), a = look.art;
  return (
    <svg width={w} height={h} viewBox="0 0 200 110" preserveAspectRatio="none" style={{ position: "absolute", left: "0", top: "0", overflow: "visible" }} aria-hidden="true">
      <g transform="translate(2 2.4)" strokeWidth="4" style={{ fill: "var(--ink)", stroke: "var(--ink)" }} className="dec-puffs"><Puffs /></g>
      <g strokeWidth="4" style={{ fill: "var(--ink)", stroke: "var(--ink)" }} className="dec-puffs"><Puffs /></g>
      <g style={{ fill: "var(--card)" }}><Puffs /></g>
      {/* the mug the cloud rises from: a handle, a round-bottomed body with dots, cocoa and two marshmallows in its rim */}
      <g strokeWidth="2" strokeLinejoin="round" className="dec-puffs" style={{ stroke: "var(--ink)" }}>
        {[[14, 0], [24, -1.8]].map(([x, d]) => (
          <path key={x} className="dz dec-steam" d={`M${x} 79 q-2.5 -2.5 0 -4.5 q2.5 -2 0 -4.5`} strokeWidth="1.8" vectorEffect="non-scaling-stroke" style={{ fill: "none", stroke: "var(--string)", strokeLinecap: "round", animationDelay: `${d}s` }} />
        ))}
        <path d="M7 89 H3 Q-3 89 -3 96 Q-3 104 8 104 V100 Q1.5 100 1.5 96 Q1.5 93 4 93 H7 Z" style={{ fill: a.mug }} />
        <path d="M5 84 H35 V103 Q35 113 26 113 H14 Q5 113 5 103 Z" style={{ fill: a.mug }} />
        {[[12, 95], [21, 92], [29, 97], [16, 104], [26, 106]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.7" style={{ fill: "var(--card)", stroke: "none" }} />)}
        <ellipse cx="20" cy="84" rx="15" ry="4" style={{ fill: a.cocoa }} />
        <rect x="11" y="80" width="7" height="5" rx="1.6" transform="rotate(-12 14 82)" style={{ fill: "var(--card)" }} />
        <rect x="20" y="80.5" width="7" height="5" rx="1.6" transform="rotate(10 23 83)" style={{ fill: "var(--card)" }} />
      </g>
    </svg>
  );
}

const icon = (children) => ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ display: "block", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }}>{children}</svg>
);
export const BaubleMark = icon(<><circle cx="12" cy="14" r="7" /><path d="M10 7 L10 5 L14 5 L14 7" /><path d="M12 5 L12 3" /><path d="M5.5 13 Q12 16 18.5 13" /></>);
export const StarMark = icon(<path d="M12 3 L14.6 9 L21 9.4 L16 13.5 L17.6 20 L12 16.4 L6.4 20 L8 13.5 L3 9.4 L9.4 9 Z" />);
export const GiftMark = icon(<><rect x="4" y="10" width="16" height="10" /><rect x="3" y="7" width="18" height="3" /><path d="M12 7 L12 20" /><path d="M12 7 Q8 2 7 5 Q7 7 12 7 Q16 2 17 5 Q17 7 12 7" /></>);
export const WORD_MARKS = [BaubleMark, StarMark, GiftMark];
