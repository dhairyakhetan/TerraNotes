// December's snowman in "Meet the team" (src/editions/pages.js TEAM_NOTE; shared/TeamSection.jsx places it: web under
// the team legend, phones beside it): a snowman in a red scarf and a black hat with a holly sprig, waving a twig arm,
// with a small present at his feet. Flat shapes, ink outlines, the look's colours. Motion: the arm waves from the
// shoulder (an SVG animation), left out with reduced motion or on a low-end device (lib/motion.js), where it stands still.
// Decoration only: hidden from screen readers.
import { calm, LITE } from '../../../lib/motion.js';
import { useEdition } from '../../../lib/edition.js';

const ln = { stroke: "var(--ink)", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" };

export default function Snowman({ web, style }) {
  const still = calm() || LITE, a = useEdition().look.art;
  return (
    <svg aria-hidden="true" viewBox="0 0 220 200" style={{ position: "absolute", height: "auto", overflow: "visible", ...style, width: web ? "250px" : "150px", marginTop: web ? "64px" : "0" }}>
      <ellipse cx="100" cy="196" rx="92" ry="5" style={{ fill: "var(--ink)", opacity: ".12" }} />
      {/* the waving arm, from his right shoulder */}
      <g>
        {!still && <animateTransform attributeName="transform" type="rotate" values="-8 128 96;14 128 96;-8 128 96" dur="1.6s" repeatCount="indefinite" calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />}
        <path d="M128 96 L170 62 M158 72 L164 56 M162 68 L178 64" style={{ ...ln, stroke: a.cocoa, strokeWidth: "3.4" }} />
      </g>
      <path d="M72 100 L36 82 M46 87 L36 72" style={{ ...ln, stroke: a.cocoa, strokeWidth: "3.4" }} />
      {/* the body: three balls of snow */}
      <circle cx="100" cy="158" r="38" style={{ ...ln, fill: a.snow }} />
      <circle cx="100" cy="102" r="29" style={{ ...ln, fill: a.snow }} />
      <circle cx="100" cy="58" r="22" style={{ ...ln, fill: a.snow }} />
      {[[100, 96], [100, 110], [100, 146]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="3" style={{ fill: "var(--ink)" }} />)}
      {/* the face: coal eyes and smile, a carrot nose */}
      <circle cx="92" cy="54" r="2.6" style={{ fill: "var(--ink)" }} />
      <circle cx="108" cy="54" r="2.6" style={{ fill: "var(--ink)" }} />
      <path d="M100 60 L118 64 L100 65 Z" style={{ ...ln, strokeWidth: "1.4", fill: a.carrot }} />
      {[88, 94, 100, 106, 112].map((x, i) => <circle key={x} cx={x} cy={69 + (i === 0 || i === 4 ? -2 : 0)} r="1.5" style={{ fill: "var(--ink)" }} />)}
      {/* the scarf */}
      <path d="M78 78 Q100 88 122 78 L122 86 Q100 96 78 86 Z" style={{ ...ln, fill: "var(--red)" }} />
      <path d="M110 86 L114 112 L104 112 L102 88" style={{ ...ln, fill: "var(--red)" }} />
      <path d="M86 82 L86 88 M96 85 L96 92 M118 80 L118 86" style={{ stroke: "var(--card)", strokeWidth: "2" }} />
      {/* the hat, with a holly sprig */}
      <rect x="78" y="34" width="44" height="6" style={{ ...ln, fill: "var(--ink)" }} />
      <rect x="86" y="8" width="28" height="27" style={{ ...ln, fill: "var(--ink)" }} />
      <rect x="86" y="27" width="28" height="5" style={{ fill: "var(--red)" }} />
      <path d="M112 24 q8 -6 12 2 q-8 2 -12 -2 Z" style={{ ...ln, strokeWidth: "1.4", fill: "var(--green)" }} />
      <circle cx="112" cy="27" r="3" style={{ ...ln, strokeWidth: "1.2", fill: "var(--red)" }} />
      {/* a present at his feet */}
      <rect x="150" y="160" width="40" height="34" style={{ ...ln, fill: "var(--green)" }} />
      <path d="M170 160 L170 194 M150 176 L190 176" style={{ stroke: "var(--yellow)", strokeWidth: "5" }} />
      <rect x="150" y="160" width="40" height="34" style={{ ...ln, fill: "none" }} />
      <path d="M170 160 Q158 146 156 154 Q156 160 170 160 Q182 146 184 154 Q184 160 170 160" style={{ ...ln, fill: "var(--yellow)" }} />
    </svg>
  );
}
