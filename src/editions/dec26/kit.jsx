// December's night home page kit (NightHome.jsx and its sections): type, the section heading (a clock time, a hairline,
// the title), the ivory pill buttons, and the pop-up (a dim backdrop and a night card, in the pop-up layer outside the
// page's zoom: lib/dom.js portalRoot). Colours are all the look's (look.js), as CSS variables.
import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { portalRoot } from '../../lib/dom.js';
import { useDialogA11y } from '../../lib/useDialogA11y.js';
import { FONT } from '../../styles/fonts.js';

export const F = FONT;
// a light display serif, tightened as it grows (Apple's rule: negative tracking for big type, none for small)
export const display = (px) => ({ fontFamily: F.serif, fontWeight: "500", fontSize: `${px}px`, lineHeight: px > 60 ? "0.95" : "1.08", letterSpacing: px >= 56 ? "-0.03em" : px >= 32 ? "-0.015em" : "0", textTransform: "none", margin: "0", color: "var(--ink)" });
export const MONO = { fontFamily: F.mono, fontSize: "12px", lineHeight: "16px", letterSpacing: "0.02em", fontVariantNumeric: "tabular-nums" };
export const HAIR = "1px solid color-mix(in srgb, var(--ink) 14%, transparent)";

// a section's heading: "19:00" in lamplight, a hairline to the edge, then the title and a one-line note
export function Heading({ id, time, title, note, web }) {
  return (
    <header style={{ display: "flex", flexDirection: "column", gap: web ? "16px" : "12px", marginBottom: web ? "40px" : "24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <span style={{ ...MONO, fontSize: web ? "13px" : "12px", color: "var(--yellow)" }}>{time}</span>
        <span aria-hidden="true" style={{ flex: "1", borderTop: HAIR }} />
      </div>
      <h2 id={`${id}-title`} style={display(web ? 72 : 44)}>{title}</h2>
      {note && <p style={{ margin: "0", fontFamily: F.body, fontSize: web ? "17px" : "15px", lineHeight: "1.5", color: "var(--dek)", maxWidth: "36rem" }}>{note}</p>}
    </header>
  );
}

// the pill buttons: ivory with night text (primary), or a hairline ghost (secondary); `as` a Link, <a> or <button>
export const pill = (primary, web) => ({ all: "unset", boxSizing: "border-box", cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", minHeight: web ? "48px" : "44px", padding: "0 22px", borderRadius: "999px", fontFamily: F.body, fontWeight: "500", fontSize: web ? "15px" : "14px", textDecoration: "none", whiteSpace: "nowrap", background: primary ? "var(--ink)" : "transparent", color: primary ? "var(--page)" : "var(--ink)", border: primary ? "1px solid var(--ink)" : HAIR });

// the pop-up: Esc, the backdrop or the close button shut it; focus stays inside while it's open
export function Modal({ label, onClose, width = 520, children }) {
  const box = useRef(null);
  useDialogA11y(true, box, onClose);
  return createPortal(
    <div ref={box} role="dialog" aria-modal="true" aria-label={label} className="night" style={{ position: "fixed", inset: "0", zIndex: "300", background: "color-mix(in srgb, var(--outside) 82%, transparent)", display: "flex", padding: "24px 16px", boxSizing: "border-box", overflowY: "auto", overscrollBehavior: "contain" }}>
      <div onClick={onClose} style={{ position: "fixed", inset: "0", cursor: "zoom-out" }} />
      <div className="night-in" style={{ position: "relative", width: "100%", maxWidth: `${width}px`, margin: "auto", background: "var(--card)", border: HAIR, borderRadius: "20px", boxShadow: "0 24px 64px rgba(0,0,0,.5)" }}>
        <button type="button" onClick={onClose} aria-label="Close" className="night-tap" style={{ all: "unset", cursor: "pointer", position: "absolute", top: "12px", right: "12px", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--ink)", zIndex: "2" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" style={{ stroke: "currentColor" }}><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {children}
      </div>
    </div>,
    portalRoot(),
  );
}
