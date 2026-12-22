// December's words game dressing (src/editions/pages.js WORDS_ART, used by shared/WordsGameSection.jsx): the cloud is the
// steam off a mug of hot chocolate (the mug at the bottom left, its steam rolling up and off to the right in one soft
// cloud that the word sits on, two thin wisps drifting up: look.css .dec-steam), and the A / B / C marks are a bauble, a
// star and a present. Drawn in the cloud's own 200 × 110 box (stretched to the game's cloud size, strokes kept even).
// The marks are line icons in currentColor, so they turn white with the option when it's picked. Decoration only.
import { useEdition } from '../../../lib/edition.js';

const STEAM = 'M14 80 C6 70 18 62 15 54 C12 44 24 34 40 38 C56 24 88 30 108 22 C128 14 160 18 176 28 C196 32 200 54 184 56 C174 56 172 46 180 45 C198 60 198 90 176 96 C168 109 140 111 124 107 C108 112 84 112 70 107 C56 111 42 109 38 99 C34 94 34 88 36 82 Z';

export function Steam({ w, h }) {
  const { look } = useEdition(), a = look.art;
  return (
    <svg width={w} height={h} viewBox="0 0 200 110" preserveAspectRatio="none" style={{ position: "absolute", left: "0", top: "0", overflow: "visible" }} aria-hidden="true">
      <path d={STEAM} transform="translate(2.5 3)" style={{ fill: "var(--ink)" }} />
      <path d={STEAM} strokeWidth="2" vectorEffect="non-scaling-stroke" style={{ fill: "var(--card)", stroke: "var(--ink)" }} />
      {[[96, 0], [140, 2]].map(([x, d]) => (
        <path key={x} className="dz dec-steam" d={`M${x} 16 q-6 -6 0 -11 q6 -5 0 -11`} strokeWidth="1.6" vectorEffect="non-scaling-stroke" style={{ fill: "none", stroke: "var(--muted)", strokeLinecap: "round", opacity: ".6", animationDelay: `${-d}s` }} />
      ))}
      {/* the mug: red with white dots, cream on top, a handle on the left */}
      <g>
        <path d="M4 92 Q-4 92 -4 99 Q-4 106 6 105" strokeWidth="2.4" vectorEffect="non-scaling-stroke" style={{ fill: "none", stroke: "var(--ink)" }} />
        <path d="M4 84 L36 84 L34 108 L6 108 Z" strokeWidth="2" vectorEffect="non-scaling-stroke" style={{ fill: a.mug, stroke: "var(--ink)", strokeLinejoin: "round" }} />
        {[[11, 92], [22, 97], [30, 90], [14, 102], [27, 104]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" style={{ fill: "var(--card)" }} />)}
        <path d="M3 84 Q8 77 14 82 Q20 76 26 82 Q32 77 37 84 Z" strokeWidth="1.8" vectorEffect="non-scaling-stroke" style={{ fill: "var(--card)", stroke: "var(--ink)", strokeLinejoin: "round" }} />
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
