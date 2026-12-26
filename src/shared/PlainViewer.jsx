import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronIcon, CloseIcon } from './Icons.jsx';
import { $ } from '../lib/dom.js';
import { calm } from '../lib/motion.js';
import { pageZoom } from '../lib/layoutMode.js';
import { lockScroll, unlockScroll } from '../lib/scrollLock.js';
import { useGallery } from '../lib/useGallery.js';
import { useDialogA11y } from '../lib/useDialogA11y.js';
import { FONT } from '../styles/fonts.js';

// The photo wall's viewer for editions with LAYOUT plainViewer (src/editions/pages.js): like a phone's photos app. The
// photo on black with its caption under it, zooming out of its print on the wall; swipe sideways for the next one, swipe
// down (or ✕ / Esc) to send it back to the wall. Arrows on web. Same props as PhotoViewer.
const BLACK = '#000', WHITE = '#fff', SCRIM = 'rgba(40,40,40,0.7)'; // the same in every look embed-ok
const EASE = 'cubic-bezier(0.32, 0.72, 0, 1)', MS = 320, FAR = 110;

// The transform that lays a slide's photo over its print on the wall (null: no print to go to).
function toPrint(img, src) {
  const thumb = src && $(`#photos img[src="${src}"]`);
  if (!img || !thumb || !img.naturalWidth) return null;
  const a = img.getBoundingClientRect(), b = thumb.getBoundingClientRect(), z = pageZoom();
  const shown = img.naturalWidth * Math.min(a.width / img.naturalWidth, a.height / img.naturalHeight);
  return `translate(${(b.left + b.width / 2 - a.left - a.width / 2) / z}px, ${(b.top + b.height / 2 - a.top - a.height / 2) / z}px) scale(${b.width / shown})`;
}

export default function PlainViewer({ web, photos, title = 'Photo wall', start = 0, closing, onClose }) {
  const W = web ? 1440 : 390, n = photos.length;
  const { cur, go, dx, dragging, handlers } = useGallery(n, start, { width: W, far: web ? 110 : 70, flick: { v: 0.45, min: 12 } });
  const [down, setDown] = useState(null); // {x, y} while being swiped down
  const [leaving, setLeaving] = useState(false);
  const touch = useRef(null), dialog = useRef(null), back = useRef(null), imgs = useRef([]);

  const dismiss = () => {
    if (touch.current?.busy) return;
    touch.current = { busy: true };
    if (calm()) return onClose();
    const img = imgs.current[cur], from = img.style.transform || 'none';
    const to = toPrint(img, photos[cur].photo) || 'translate(0, 60%)';
    setLeaving(true);
    back.current.animate({ opacity: [getComputedStyle(back.current).opacity, 0] }, { duration: MS, easing: EASE, fill: 'forwards' });
    img.animate({ transform: [from, to] }, { duration: MS, easing: EASE, fill: 'forwards' }).onfinish = onClose;
  };

  useEffect(() => { lockScroll(); return unlockScroll; }, []);
  useDialogA11y(!closing, dialog, dismiss, 'button[aria-label="Close photos"]');
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'ArrowRight') go(cur + 1); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [cur]);
  useLayoutEffect(() => { // open: grow out of the print
    const img = imgs.current[start];
    if (calm() || !img) return;
    back.current.animate({ opacity: [0, 1] }, { duration: MS, easing: EASE });
    img.style.opacity = '0';
    img.decode().catch(() => {}).then(() => {
      img.style.opacity = '';
      const from = toPrint(img, photos[start].photo);
      if (from) img.animate({ transform: [from, 'none'] }, { duration: MS, easing: EASE });
    });
  }, []);

  // sideways goes to the gallery; downwards is ours. Which one is settled by the first few pixels.
  const pointer = {
    onPointerDown: (e) => {
      if (e.button !== 0 || touch.current?.busy) return;
      touch.current = { x: e.clientX, y: e.clientY, t: Date.now(), axis: null };
      handlers.onPointerDown(e);
    },
    onPointerMove: (e) => {
      const t = touch.current;
      if (!t || t.busy) return;
      const x = (e.clientX - t.x) / pageZoom(), y = (e.clientY - t.y) / pageZoom();
      if (!t.axis && Math.hypot(x, y) > 6) {
        t.axis = y > Math.abs(x) ? 'y' : 'x';
        if (t.axis === 'y') handlers.onPointerCancel();
      }
      if (t.axis === 'y') setDown({ x, y: Math.max(0, y) });
      else if (t.axis === 'x') handlers.onPointerMove(e);
    },
    onPointerUp: () => {
      const t = touch.current;
      if (!t || t.busy) return;
      touch.current = null;
      if (t.axis !== 'y') return handlers.onPointerUp();
      if (down && (down.y > FAR || (down.y > 30 && down.y / (Date.now() - t.t) > 0.5))) dismiss();
      setDown(null);
    },
    onPointerCancel: () => { touch.current = null; setDown(null); handlers.onPointerCancel(); },
  };

  const pull = down ? Math.min(1, down.y / 400) : 0;
  const chrome = { opacity: leaving || down ? 0 : 1, transition: 'opacity 150ms ease' };
  const bare = { position: "absolute", width: "48px", height: "48px", padding: "0", border: "0", borderRadius: "999px", background: SCRIM, "--ink": WHITE, display: "flex", alignItems: "center", justifyContent: "center", zIndex: "3", ...chrome };
  return (
    <div ref={dialog} className={`${web ? 'web-viewer' : 'photo-viewer'} ${closing ? 'viewer-out' : ''}`} role="dialog" aria-modal="true" aria-label={`${title}: photos`} style={{ position: "fixed", left: "0", right: "0", top: "0", margin: "0 auto", width: `${W}px`, zIndex: "90", overflow: "hidden" }}>
      <div ref={back} style={{ position: "absolute", inset: "0", background: BLACK, boxShadow: `0 0 0 100vmax ${BLACK}`, opacity: 1 - pull }} />
      <div {...pointer} style={{ position: "absolute", inset: "0", touchAction: "none", userSelect: "none" }}>
        <div className="gal-track" style={{ display: "flex", width: `${n * W}px`, height: "100%", transform: `translate3d(${-cur * W + dx}px, 0, 0)`, transition: dragging ? 'none' : `transform 420ms ${EASE}` }}>
          {photos.map((p, i) => (
            <div key={i} className="gal-slide" aria-hidden={i === cur ? 'false' : 'true'} style={{ width: `${W}px`, height: "100%", flexShrink: "0", display: "flex", flexDirection: "column" }}>
              <div style={{ flex: "1", minHeight: "0", transform: i === cur && down ? `translate(${down.x}px, ${down.y}px) scale(${1 - pull * 0.4})` : 'none', transition: down ? 'none' : `transform 260ms ${EASE}` }}>
                <img ref={(el) => { imgs.current[i] = el; }} src={p.photo} alt={p.caption} draggable="false" style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
              <div style={{ flexShrink: "0", minHeight: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 24px", textAlign: "center", fontFamily: FONT.hand, fontSize: web ? "28px" : "22px", color: WHITE, ...chrome }}>{p.caption}</div>
            </div>
          ))}
        </div>
      </div>
      <button onClick={dismiss} aria-label="Close photos" style={{ ...bare, top: "14px", right: "14px" }}><CloseIcon size={18} /></button>
      {web && cur > 0 && <button onClick={() => go(cur - 1)} aria-label="Previous photo" style={{ ...bare, left: "24px", top: "calc(50% - 24px)" }}><ChevronIcon dir="left" size={22} /></button>}
      {web && cur < n - 1 && <button onClick={() => go(cur + 1)} aria-label="Next photo" style={{ ...bare, right: "24px", top: "calc(50% - 24px)" }}><ChevronIcon dir="right" size={22} /></button>}
    </div>
  );
}
