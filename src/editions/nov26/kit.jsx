// November's Fall home page kit (FallHome.jsx and its sections): the design's own palette and type, the picture paths,
// a photo slot, a label tape, and the themed pop-up every "open it bigger" uses (a dim backdrop and a paper card, in the
// pop-up layer outside the page's zoom: lib/dom.js portalRoot). The colours are the design team's (owner-supplied),
// used by this page only; the shared pieces take theirs from look.js.
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { portalRoot } from '../../lib/dom.js';
import { withBase } from '../../lib/base.js';
import { useDialogA11y } from '../../lib/useDialogA11y.js';

export const C = { dark: '#27190d', nav: '#1d130a', cream: '#f3e7db', ink: '#3d302f', brown: '#764b3d', orange: '#eb5323', rust: '#c8401c', gold: '#f0e19f', amber: '#f2a516', honey: '#d98a12', paper: '#fffff8', polaroid: '#f2f1eb', night: '#241a12', soil: '#2a1c11', bark: '#3a2a1f', film: '#2b2b2b', sand: '#dec7a0' };
export const F = { play: "'Playfair Display', Georgia, serif", lora: "'Lora', Georgia, serif", fell: "'IM Fell English', Georgia, serif", hand: "'Caveat', cursive", script: "'Pinyon Script', cursive", ui: "var(--font-body)" };
// this page's own pictures (public/editions/nov26/fall/) and any other file on the site, as real URLs
export const img = (n) => withBase(`/editions/nov26/fall/${n}`);
export const file = (p) => withBase(p);

// a photo slot: the picture (cover, or contain for a cut-out sticker), or a labelled placeholder
export function Slot({ src, label, fill, textColor = '#fff', fit = 'cover', style }) {
  return (
    <div style={{ position: "relative", overflow: "hidden", background: fill, ...style }}>
      {src ? <img src={src} alt={label} loading="lazy" style={{ position: "absolute", inset: fit === 'contain' ? "12%" : "0", width: fit === 'contain' ? "76%" : "100%", height: fit === 'contain' ? "76%" : "100%", objectFit: fit, display: "block", filter: fit === 'contain' ? "drop-shadow(0 6px 8px rgba(0,0,0,.35))" : undefined }} />
        : <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "8px", fontFamily: F.ui, fontSize: "10px", lineHeight: "1.15", textAlign: "center", color: textColor }}>[{label}]</span>}
    </div>
  );
}

// a small paper label ("Head of Design")
export const Tape = ({ children, style }) => <div style={{ position: "absolute", background: "#e7c9a4", padding: "3px 8px", fontFamily: F.play, fontWeight: "600", fontSize: "11px", color: C.ink, boxShadow: "0 3px 6px rgba(0,0,0,.3)", lineHeight: "1.1", textAlign: "center", zIndex: "6", ...style }}>{children}</div>;

// the round orange close button
export const CloseButton = ({ onClose, label = 'Close', style }) => (
  <button type="button" onClick={onClose} aria-label={label} style={{ all: "unset", cursor: "pointer", position: "absolute", zIndex: "8", width: "44px", height: "44px", borderRadius: "50%", background: C.orange, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 14px rgba(0,0,0,.35)", ...style }}>
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
  </button>
);

// the themed pop-up: Esc / the backdrop / the close button shut it; focus stays inside while it's open
export function Modal({ label, onClose, width = 640, children }) {
  const box = useRef(null);
  useDialogA11y(true, box, onClose);
  return createPortal(
    <div ref={box} role="dialog" aria-modal="true" aria-label={label} className="fall" style={{ position: "fixed", inset: "0", zIndex: "300", background: "rgba(20,12,6,.86)", display: "flex", padding: "28px 16px", boxSizing: "border-box", overflowY: "auto", overscrollBehavior: "contain" }}>
      <div onClick={onClose} style={{ position: "fixed", inset: "0", cursor: "zoom-out" }} />
      <div className="fall-in" style={{ position: "relative", width: "100%", maxWidth: `${width}px`, margin: "auto" }}>{children}</div>
    </div>,
    portalRoot(),
  );
}
