// November's "City Strolls in autumn" (FallHome.jsx): the design's collage, built live from the site's own photos (the
// ones its photo walls show, public/editions/<id>/photos/): a grid-paper title card ("Kolkata · City Strolls · in
// autumn"), taped polaroids scattered round it, the design's coffee and leaf stickers. Tap a photo for a closer look:
// the pop-up steps through all of them (arrows, or the keys ← →).
// SHOTS: which photos, in order. p = portrait. place: where it was taken, shown in the closer look; only where it's known
// for certain (a landmark you can see in the photo), never guessed. WEB / PHONE: where each sits in the collage (x, y, w in px; r = tilt).
import { useEffect, useState } from 'react';
import SketchTape from './SketchTape.jsx';
import { C, F, img, file, Modal, CloseButton } from './kit.jsx';

const SHOTS = [
  { src: '/editions/oct26/photos/howrah-bridge.webp', caption: 'Howrah Bridge, blue hour', p: 1, place: 'Howrah Bridge (Rabindra Setu), over the Hooghly, Kolkata, West Bengal' },
  { src: '/editions/oct26/photos/setu-sunset.webp', caption: 'Sun under the bridge', p: 1, place: 'Vidyasagar Setu, over the Hooghly, Kolkata, West Bengal' },
  { src: '/editions/oct26/photos/kindness.webp', caption: 'A small kindness', p: 0 },
  { src: '/editions/oct26/photos/city-dusk.webp', caption: 'City at dusk', p: 1 },
  { src: '/editions/oct26/photos/pink-sky.webp', caption: 'Pink sky over the city', p: 0 },
  { src: '/editions/oct26/photos/festive-lights.webp', caption: 'Lights on the drive', p: 1 },
  { src: '/editions/oct26/photos/blue-skyline.webp', caption: 'Blue skyline', p: 0 },
  { src: '/editions/oct26/photos/wall-of-notes.webp', caption: 'A wall of notes', p: 1 },
];
const FLOATS = ['fall-float', 'fall-float-b', 'fall-float-c'];
const TONES = ['kraft', 'cream', 'amber', 'kraft', 'cream', 'kraft', 'amber', 'cream'];
// web: a collage sized to one screen (x, y, w in px; r = tilt), the title card top left, two rows of photos
const WEB = { w: 1100, h: 590, title: { x: 20, y: 10, w: 520 }, shots: [[580, 0, 170, 4], [770, 28, 170, -4], [10, 300, 230, 2], [940, 0, 160, 3], [444, 300, 230, -2], [262, 315, 160, -3], [878, 300, 222, -3], [696, 318, 160, 4]], latte: [500, 215, 96], leaf: [1035, 520, 76] };
// phone: the title card, then the photos in a row you swipe through (portrait / landscape widths)
const STRIP = { p: 150, l: 214 }; // narrow enough that the next photo peeks in: there's more to swipe

// one taped polaroid
function Snap({ s, at, i, web, onOpen }) {
  const strip = !at, [x, y, w, r] = at || [0, 0, s.p ? STRIP.p : STRIP.l, i % 2 ? 3 : -3], pad = web ? 10 : 7;
  const place = strip ? { position: "relative", flex: "none", scrollSnapAlign: "center" } : { position: "absolute", left: `${x}px`, top: `${y}px` };
  return (
    <button type="button" className={`fall-snap ${FLOATS[i % 3]} dz`} onClick={onOpen} aria-label={`Closer look: ${s.caption}`} style={{ all: "unset", display: "block", cursor: "zoom-in", ...place, width: `${w}px`, boxSizing: "border-box", padding: `${pad}px ${pad}px 0`, background: "#fffef8", rotate: `${r}deg`, boxShadow: "0 10px 24px rgba(61,48,47,.3)", zIndex: "2" }}>
      <span style={{ display: "block", position: "relative", aspectRatio: s.p ? "3 / 4" : "4 / 3", overflow: "hidden", background: "#d8c7b1" }}>
        <img src={file(s.src)} alt="" loading="lazy" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </span>
      <span style={{ display: "block", padding: web ? "8px 2px 10px" : "5px 1px 7px", fontFamily: F.hand, fontWeight: "700", fontSize: web ? "21px" : "15px", lineHeight: "1.1", color: C.brown, textAlign: "center" }}>{s.caption}</span>
      <SketchTape w={web ? 92 : 64} h={web ? 28 : 20} rot={i % 2 ? 7 : -6} tone={TONES[i]} curl={i % 2 ? 'left' : 'right'} style={{ top: web ? "-14px" : "-10px", left: "50%", marginLeft: web ? "-46px" : "-32px" }} />
    </button>
  );
}

// the closer look: one photo at a time, with arrows
function Closer({ start, onClose }) {
  const [i, setI] = useState(start), s = SHOTS[i], n = SHOTS.length;
  const step = (d) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    const key = (e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  const arrow = (d) => (
    <button type="button" onClick={() => step(d)} aria-label={d > 0 ? 'Next photo' : 'Previous photo'} style={{ all: "unset", cursor: "pointer", width: "46px", height: "46px", borderRadius: "50%", background: d > 0 ? C.amber : "transparent", border: d > 0 ? "none" : `1.5px solid ${C.cream}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={d > 0 ? C.bark : C.cream} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d > 0 ? 'M9 18l6-6-6-6' : 'M15 18l-6-6 6-6'} /></svg>
    </button>
  );
  return (
    <Modal label={`City Strolls: ${s.caption}`} onClose={onClose} width={680}>
      <div style={{ position: "relative", background: C.paper, padding: "14px 14px 18px", boxShadow: "0 30px 80px rgba(0,0,0,.6)", rotate: "-1deg", color: C.ink }}>
        <img key={s.src} className="fall-in" src={file(s.src)} alt={s.caption} style={{ width: "100%", maxHeight: "68vh", objectFit: "contain", display: "block", background: "#efe6d6" }} />
        <SketchTape w={130} h={36} rot={-3} tone="kraft" style={{ top: "-16px", left: "50%", marginLeft: "-65px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "12px 4px 0" }}>
          <div>
            <div style={{ fontFamily: F.hand, fontWeight: "700", fontSize: "28px", color: C.rust, lineHeight: "1.1" }}>{s.caption}</div>
            {s.place && <div style={{ display: "flex", alignItems: "flex-start", gap: "6px", marginTop: "4px", fontFamily: F.lora, fontSize: "14px", lineHeight: "1.4", color: C.ink }}>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" style={{ flexShrink: "0", marginTop: "3px", fill: "none", stroke: C.rust, strokeWidth: "2.2" }}><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
              <span><span className="sr-only">Location: </span>{s.place}</span>
            </div>}
            <div style={{ fontFamily: F.lora, fontStyle: "italic", fontSize: "14px", color: C.brown, marginTop: "2px" }}>City Strolls · {i + 1} of {n}</div>
          </div>
        </div>
        <CloseButton onClose={onClose} label="Close photo" style={{ top: "-14px", right: "-12px" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "18px", marginTop: "18px" }}>{arrow(-1)}{arrow(1)}</div>
    </Modal>
  );
}

// the title card: grid paper, a torn bottom edge
const TitleCard = ({ web, style }) => (
  <div style={{ boxSizing: "border-box", padding: web ? "34px 26px 50px" : "22px 18px 34px", backgroundColor: "#fbfbf5", backgroundImage: "repeating-linear-gradient(0deg, rgba(150,150,140,.28) 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgba(150,150,140,.28) 0 1px, transparent 1px 24px), linear-gradient(35deg, transparent 49.7%, rgba(150,150,140,.3) 50%, transparent 50.3%), linear-gradient(-35deg, transparent 49.7%, rgba(150,150,140,.3) 50%, transparent 50.3%)", clipPath: "polygon(0 0, 100% 0, 100% 86%, 94% 92%, 88% 87%, 80% 95%, 72% 88%, 63% 96%, 55% 89%, 46% 97%, 38% 90%, 29% 96%, 20% 88%, 11% 95%, 0 89%)", textAlign: "center", color: C.rust, ...style }}>
    <div style={{ display: "inline-block", border: `2px solid ${C.rust}`, borderRadius: "50%", padding: web ? "3px 26px" : "2px 18px", fontFamily: F.play, fontWeight: "700", fontSize: web ? "26px" : "18px", rotate: "-3deg" }}>Kolkata</div>
    <h2 style={{ margin: web ? "10px 0 0" : "6px 0 0", fontFamily: F.play, fontWeight: "500", fontSize: web ? "56px" : "36px", lineHeight: "1", letterSpacing: "-1px", textTransform: "uppercase" }}>City Strolls</h2>
    <div style={{ fontFamily: F.play, fontStyle: "italic", fontWeight: "600", fontSize: web ? "42px" : "28px", lineHeight: "1.05" }}>in autumn</div>
  </div>
);
const sticker = (name, [x, y, w], rot) => <img src={img(name)} alt="" aria-hidden="true" style={{ position: "absolute", left: `${x}px`, top: `${y}px`, width: `${w}px`, rotate: `${rot}deg`, zIndex: "3", filter: "drop-shadow(0 8px 10px rgba(0,0,0,.25))" }} />;

export default function Strolls({ web }) {
  const [open, setOpen] = useState(-1);
  return (
    <section id="strolls" style={{ scrollMarginTop: "var(--nav-h, 0px)", position: "relative", background: C.paper, padding: web ? "40px 0 6px" : "24px 0 6px", overflow: "hidden" }}>
      {web ? (
        <div style={{ position: "relative", width: `${WEB.w}px`, height: `${WEB.h}px`, margin: "0 auto" }}>
          <TitleCard web style={{ position: "absolute", left: `${WEB.title.x}px`, top: `${WEB.title.y}px`, width: `${WEB.title.w}px` }} />
          {sticker('sticker-latte.png', WEB.latte, -8)}
          {sticker('sticker-leaf.png', WEB.leaf, 18)}
          {SHOTS.map((s, i) => <Snap key={s.src} s={s} at={WEB.shots[i]} i={i} web onOpen={() => setOpen(i)} />)}
        </div>
      ) : (
        <>
          <div style={{ position: "relative", width: "354px", margin: "0 auto" }}>
            <TitleCard />
            {sticker('sticker-latte.png', [276, 108, 80], -8)}
          </div>
          <div className="fall-strip" role="list" aria-label="City Strolls photos" style={{ display: "flex", alignItems: "center", gap: "20px", overflowX: "auto", overscrollBehaviorX: "contain", scrollSnapType: "x mandatory", padding: "22px 24px 18px", scrollPaddingInline: "24px" }}>
            {SHOTS.map((s, i) => <div key={s.src} role="listitem" style={{ display: "contents" }}><Snap s={s} i={i} onOpen={() => setOpen(i)} /></div>)}
          </div>
        </>
      )}
      <p style={{ margin: "0", padding: web ? "4px 18px 20px" : "0 18px 18px", textAlign: "center", fontFamily: F.hand, fontSize: web ? "22px" : "19px", color: C.brown }}>{web ? 'tap a photo for a closer look' : 'swipe through · tap a photo for a closer look'}</p>
      {open >= 0 && <Closer start={open} onClose={() => setOpen(-1)} />}
    </section>
  );
}
