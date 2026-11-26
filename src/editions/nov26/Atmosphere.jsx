// November's atmosphere over its pages (FallHome.jsx and Article.jsx draw it), in the pop-up layer so it covers the
// window whatever scrolls: a warm late-afternoon glow from the top right, leaves drifting down the whole window, a fine
// paper grain and a soft vignette. None of it catches a tap (pointer-events: none) and all of it sits under the
// magazine's pop-ups and Buddy's games (z-index 3–5). Reduced motion drops the glow and the leaves; low-end devices
// (LITE) also skip the grain, the one full-window blend.
import { createPortal } from 'react-dom';
import { calm, LITE } from '../../lib/motion.js';
import { portalRoot } from '../../lib/dom.js';
import { useIsWeb } from '../../lib/layoutMode.js';
import FallingLeaves from './Leaves.jsx';

const FIXED = { position: "fixed", inset: "0", pointerEvents: "none" };
const GRAIN = `url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .2 0 0 0 0 .08 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function Atmosphere() {
  const web = useIsWeb(), still = calm();
  return (
    <>
      {createPortal(
        <div aria-hidden="true">
          {!still && <div style={{ ...FIXED, zIndex: "3", background: "radial-gradient(120% 80% at 85% 0%, rgba(242,165,22,.10), transparent 60%), radial-gradient(90% 70% at 0% 100%, rgba(200,64,28,.07), transparent 65%)" }} />}
          {!LITE && <div style={{ ...FIXED, zIndex: "5", opacity: ".09", mixBlendMode: "multiply", backgroundImage: GRAIN }} />}
          <div style={{ ...FIXED, zIndex: "5", boxShadow: "inset 0 0 160px rgba(60,25,8,.28)" }} />
        </div>,
        portalRoot(),
      )}
      <FallingLeaves fixed count={web ? 20 : 10} size={18} opacity={0.62} z={4} seed={7} />
    </>
  );
}
