// November's Cooking Journal (FallHome.jsx): a 3D recipe book lying open, always in the middle of its section, that turns
// its pages. Drawn in CSS 3D (no WebGL): leather boards, page stacks whose edges thicken
// on the side the pages pile up, a shadow down the spine, the design's binder clip, and paper leaves that swing over the spine
// with a slight bend and their own shading. The reader can't move the book; the arrows (or a tap on the left / right
// page), and on phones a swipe. Web: an open two-page spread. Phone: one page at a time, the turned page swinging away to the left.
// PAGES: the book's pages in order, the design team's own (their Cooking Journal, Pumpkin Spice latte and Cinnamon rolls
// spreads, each a left and a right page).
import { useEffect, useRef, useState } from 'react';
import { calm } from '../../lib/motion.js';
import { C, F, img } from './kit.jsx';

// the design team's pages (public/editions/nov26/fall/cookbook/), cut from their three spreads at the spine. The recipes
// are part of each picture, so each page also carries its words for screen readers and search (alt).
const PAGE_FILES = [
  ['journal-left', 'Cooking Journal: a cozy look at whats trending in this season\'s cookbook. Photos of a baker sifting flour, sliced pumpkin bread, pumpkin soup and fresh bread rolls'],
  ['journal-right', 'Homemade Treats, aquaterra. Photos of kneading dough, cracking eggs into flour, a pumpkin pie, an apple crumble and a glass of hot cider'],
  ['latte-left', 'Pumpkin Spice latte. Ingredients: 1 tbsp brown sugar; 1/2 tbsp pumpkin puree; 1/2 tsp pumpkin pie spice; 1 tsp vanilla syrup; 1-2 shots espresso; 6 oz Hot milk of your choice; Cinnamon (optional); Whipped cream (optional)'],
  ['latte-right', 'Homemade Treats, aquaterra. What to do? Mix the brown sugar, pumpkin puree, pumpkin pie spice, and vanilla syrup together until well blended, with no lumps. Add in the coffee and milk and stir until blended. Top with whipped cream and cinnamon, if you like.'],
  ['rolls-left', 'Cinnamon rolls. Ingredients. Dough: 500 g flour; 250 ml warm milk; 7 g dry yeast; 75 g sugar; 1 egg; 75 g butter; ½ tsp salt. Filling: 100 g butter; 150 g brown sugar; 2 tbsp cinnamon. *makes 12*'],
  ['rolls-right', 'aquaterra. Frosting: 100 g cream cheese; 40 g butter; 100 g powdered sugar; 1 tsp vanilla extract. What to do? Mix warm milk, yeast and sugar. Add flour, egg and salt. Add butter and knead for 8-10 minutes. Let the dough rise for 1 hour. Mix butter, brown sugar and cinnamon. Roll out the dough, spread the filling and roll it up. Cut into 12 rolls and let rise for 30-45 minutes. Bake at 180°C for 20-25 minutes. Mix the frosting ingredients and spread over warm rolls.'],
];
const PAGES = PAGE_FILES.map(([name, words]) => <img key={name} src={img(`cookbook/${name}.webp`)} alt={words} loading="lazy" decoding="async" draggable="false" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />);
// the pictures' page shape (581 × 788) and the binder clip on top of the spine, in the same picture pixels
const RATIO = 788 / 581;
const CLIP = { w: 290, h: 238, x: 446, y: -234, spine: 581 };
const TURN = 1100; // ms a page takes to turn (fall.css .fall-leaf3d)

// a page's paper, with the spine's shadow on its spine side ('left' = the spine is on its left)
const paper = (spine) => ({ background: "#fdfbf6", backgroundImage: `linear-gradient(to ${spine === 'left' ? 'right' : 'left'}, rgba(60,40,20,.2), rgba(60,40,20,.05) 7%, rgba(60,40,20,0) 14%)`, borderRadius: spine === 'left' ? "2px 6px 6px 2px" : "6px 2px 2px 6px", padding: spine === 'left' ? "24px 24px 24px 32px" : "24px 32px 24px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "8px" });
// the edges of a stack of `n` sheets under a page, drawn as stepped hard shadows (side: -1 left stack, 1 right)
const edges = (n, side) => Array.from({ length: Math.min(12, 2 + n * 3) }, (_, i) => `${side * (i + 1) * 0.8}px ${(i + 1) * 0.7}px 0 ${i % 2 ? '#e7dfcc' : '#d6cab2'}`).join(', ');

export default function CookBook({ web }) {
  const n = PAGES.length, spread = web;
  const L = spread ? (n - 2) / 2 : n - 1; // leaves that turn
  const [turned, setTurned] = useState(0), [moving, setMoving] = useState(-1);
  const timer = useRef(0), touch = useRef(null);
  // a swipe across the book turns it (left: on, right: back)
  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => { const dx = e.changedTouches[0].clientX - (touch.current ?? e.changedTouches[0].clientX); touch.current = null; if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1); };
  useEffect(() => () => clearTimeout(timer.current), []);
  const turn = (d) => {
    const next = turned + d;
    if (next < 0 || next > L) return;
    setMoving(d > 0 ? turned : turned - 1);
    setTurned(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMoving(-1), calm() ? 0 : TURN + 60);
  };
  const PW = web ? 420 : 330, PH = Math.round(PW * RATIO), k = PW / CLIP.spine; // k: picture pixels to page pixels
  const clipW = spread ? Math.round(CLIP.w * k) : Math.round(PW * 0.42); // phones: a smaller clip, centred on the page
  const front = (k) => (spread ? PAGES[2 * k + 1] : PAGES[k]);
  const back = (k) => (spread ? PAGES[2 * k + 2] : null);
  const label = spread ? `${2 * turned + 1}–${2 * turned + 2} of ${n}` : `${turned + 1} of ${n}`;
  const W = spread ? PW * 2 : PW;
  const arrow = (d, off) => (
    <button type="button" onClick={() => turn(d)} disabled={off} aria-label={d > 0 ? 'Turn the page' : 'Turn back a page'} style={{ all: "unset", cursor: off ? "default" : "pointer", width: "46px", height: "46px", borderRadius: "50%", background: d > 0 ? C.amber : "transparent", border: d > 0 ? "none" : `1.5px solid ${C.cream}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: off ? 0.35 : 1 }}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={d > 0 ? C.bark : C.cream} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d > 0 ? 'M9 18l6-6-6-6' : 'M15 18l-6-6 6-6'} /></svg>
    </button>
  );

  return (
    <section id="cookbook" style={{ scrollMarginTop: "var(--nav-h, 0px)", background: C.bark, backgroundImage: "radial-gradient(ellipse at 50% 40%, rgba(255,214,150,.12), rgba(0,0,0,0) 60%)", padding: web ? "56px 0 48px" : "40px 0 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: web ? "32px" : "24px", overflow: "hidden" }}>
      <div style={{ width: `${W}px`, display: "flex", justifyContent: "space-between", fontFamily: F.ui, fontSize: "12px", color: C.cream }}><span>Aquaterra</span><span>Autumn Edition</span></div>
      {/* the stage: the book lies back a little, never moves, and stays centred */}
      <div style={{ perspective: "2200px", perspectiveOrigin: "50% 30%", paddingTop: web ? "64px" : "20px" }}>
        <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} role="group" aria-roledescription="book" aria-label={`Cooking Journal, pages ${label}`} style={{ position: "relative", width: `${W}px`, height: `${PH}px`, transform: "rotateX(14deg)", transformOrigin: "50% 100%", perspective: "2600px" }}>
          {/* the boards and their shadow on the table */}
          <div aria-hidden="true" style={{ position: "absolute", inset: "-12px -14px -16px -14px", borderRadius: "8px", background: "linear-gradient(160deg, #7a4a2a, #4f2e19 60%, #3f2414)", boxShadow: "0 40px 60px rgba(0,0,0,.55), 0 10px 16px rgba(0,0,0,.4), inset 0 0 0 2px rgba(255,220,170,.12)" }} />
          {spread && <div aria-hidden="true" style={{ position: "absolute", left: `${PW - 10}px`, top: "-14px", bottom: "-18px", width: "20px", background: "linear-gradient(to right, #3f2414, #6b4026 50%, #3f2414)", borderRadius: "3px" }} />}
          {/* the pages lying flat: left (spread) and the last page on the right, with their stacks' edges */}
          {spread && <div style={{ position: "absolute", left: "0", top: "0", width: `${PW}px`, height: `${PH}px`, ...paper('right'), boxShadow: edges(turned, -1) }}>{PAGES[0]}</div>}
          <div style={{ position: "absolute", left: spread ? `${PW}px` : "0", top: "0", width: `${PW}px`, height: `${PH}px`, ...paper('left'), boxShadow: edges(L - turned, 1) }}>{PAGES[n - 1]}</div>
          {/* the leaves */}
          {Array.from({ length: L }, (_, k) => {
            const done = k < turned, active = moving === k;
            return (
              <div key={k} className={`fall-leaf3d${active ? ' fall-turning' : ''}`} style={{ position: "absolute", top: "0", left: spread ? `${PW}px` : "0", width: `${PW}px`, height: `${PH}px`, transformOrigin: "left center", transformStyle: "preserve-3d", transform: `rotateY(${done ? -180 : 0}deg)`, zIndex: active ? 50 : done ? 10 + k : 10 + (L - k), visibility: !spread && done && !active ? "hidden" : "visible" }}>
                <div className="fall-bend" style={{ position: "absolute", inset: "0", transformStyle: "preserve-3d", transformOrigin: "left center" }}>
                  <div className="fall-face" style={{ ...paper('left'), boxShadow: "0 2px 6px rgba(0,0,0,.18)" }} aria-hidden={done}>{front(k)}<span className="fall-shade" /></div>
                  <div className="fall-face" style={{ ...paper('right'), transform: "rotateY(180deg)" }} aria-hidden={!done}>{back(k)}<span className="fall-shade fall-shade-back" /></div>
                </div>
              </div>
            );
          })}
          {/* the binder clip on the spine (the design's) */}
          <img src={img('cookbook/clip.png')} alt="" aria-hidden="true" draggable="false" style={{ position: "absolute", left: `${spread ? Math.round(CLIP.x * k) : Math.round((PW - clipW) / 2)}px`, top: `${spread ? Math.round(CLIP.y * k) : -Math.round(clipW * CLIP.h / CLIP.w * 0.86)}px`, width: `${clipW}px`, height: "auto", zIndex: "60", pointerEvents: "none", filter: "drop-shadow(0 6px 8px rgba(0,0,0,.35))" }} />
          {/* a tap on the left page turns back, on the right turns on */}
          <div aria-hidden="true" onClick={() => turn(-1)} style={{ position: "absolute", left: "0", top: "0", width: spread ? `${PW}px` : "30%", height: "100%", zIndex: "70", cursor: turned > 0 ? "w-resize" : "default" }} />
          <div aria-hidden="true" onClick={() => turn(1)} style={{ position: "absolute", right: "0", top: "0", width: spread ? `${PW}px` : "70%", height: "100%", zIndex: "70", cursor: turned < L ? "e-resize" : "default" }} />
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", fontFamily: F.ui, color: C.cream }}>
        {arrow(-1, turned === 0)}
        <span aria-live="polite" style={{ fontSize: "13px", minWidth: "80px", textAlign: "center" }}>{label}</span>
        {arrow(1, turned >= L)}
      </div>
    </section>
  );
}
