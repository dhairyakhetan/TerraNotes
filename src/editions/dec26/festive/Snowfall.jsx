// Snow falling behind Buddy's games in December (src/editions/pages.js GAMES_DECOR: inside the games popup's backdrop,
// under its card): soft white flakes drifting down the window, each at its own speed and size. The loops carry "dz", so
// reduced motion, LITE and page changes stop them (styles/loops.css); with motion off they aren't drawn at all.
// Decoration only.
import { calm, LITE } from '../../../lib/motion.js';

const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

export default function Snowfall() {
  if (calm() || LITE) return null;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 36 }, (_, i) => {
        const s = 4 + rnd(i, 1) * 7, dur = 9 + rnd(i, 2) * 9;
        return <span key={i} className="dz dec-fall" style={{ position: "absolute", left: `${rnd(i, 3) * 100}%`, top: "0", width: `${s}px`, height: `${s}px`, borderRadius: "50%", background: "#FFFFFF", opacity: 0.5 + rnd(i, 4) * 0.4, animationDuration: `${dur}s`, animationDelay: `${-rnd(i, 5) * dur}s` }} />;
      })}
    </div>
  );
}
