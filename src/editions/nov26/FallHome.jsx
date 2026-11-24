// November 2026's home page, "Fall" (src/editions/pages.js OWN_PAGES: both layouts use this one page). From the design
// team's Fall Issue design: a cover contents page (a clickable read list), Autumn Essentials, City Strolls (tap a photo
// for a closer look), a flip-through Cooking Journal, Articles, "Meet the team" (tap a leaf), the Heads, and Games.
// Everything flows top to bottom inside a fixed artboard (web 1440, phone 390) like every page here; `web` picks the sizes.
// The page's own colours are the design's (C below: owner-supplied, only this page uses them); the shared look.js roles
// colour the rest (header, menu, article pages). Its loops and hover states are in fall.css (class "fall", loops carry
// "dz"). Pictures are in public/editions/nov26/fall/. The opening animation is the site's own (shared/IntroNotebook).
// Photo slots with src '' (the team's new members) show a labelled placeholder until a picture's path is written in.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from '../../router.jsx';
import WebHeader from '../../web/WebHeader.jsx';
import PhoneHeader from '../../phone/PhoneHeader.jsx';
import { WebBuddy, PhoneBuddy } from '../../shared/buddy/Buddy.jsx';
import GameCard from '../../shared/GameCard.jsx';
import { EditionsCard, EditionPills } from '../../shared/InsideAQ.jsx';
import { homeTitle, useEdition } from '../../lib/edition.js';
import { useIsWeb } from '../../lib/layoutMode.js';
import { byId, portalRoot } from '../../lib/dom.js';
import { withBase } from '../../lib/base.js';
import { calm } from '../../lib/motion.js';
import { teamsOf } from '../../lib/format.js';
import { usePauseEach } from '../../lib/pauseOffscreen.js';
import { useDialogA11y } from '../../lib/useDialogA11y.js';
import { articleLink } from '../../data/editions.js';
import SketchTape from './SketchTape.jsx';

const C = { dark: '#27190d', nav: '#1d130a', cream: '#f3e7db', ink: '#3d302f', brown: '#764b3d', orange: '#eb5323', gold: '#f0e19f', amber: '#f2a516', honey: '#d98a12', red: '#860606', paper: '#fffff8', night: '#241a12', soil: '#2a1c11', bark: '#3a2a1f', film: '#2b2b2b', sand: '#dec7a0' };
const F = { play: "'Playfair Display', Georgia, serif", lora: "'Lora', Georgia, serif", fell: "'IM Fell English', Georgia, serif", hand: "'Caveat', cursive", script: "'Pinyon Script', cursive", ui: "var(--font-body)" };
const img = (n) => withBase(`/editions/nov26/fall/${n}`);
// the site's own photos (the ones its photo walls already show) fill the design's photo spots; SketchTape goes over each
const own = (n) => withBase(`/editions/oct26/photos/${n}.webp`);

// Autumn Essentials: six round photos around the title (the site's own photos: own(), above)
const ESSENTIALS = [
  { label: 'sunlight through autumn leaves', src: own('sun-through-leaves'), x: 2, y: 18, r: -8, tone: '#c4631f', anim: 'fall-float' },
  { label: 'festive lights at night', src: own('festive-lights'), x: 37, y: 3, r: 6, tone: '#8a5a33', anim: 'fall-float-b' },
  { label: 'a child at a train window', src: own('window-seat'), x: 72, y: 16, r: 10, tone: '#6b4630', anim: 'fall-float-c' },
  { label: 'palms against a sunset', src: own('palms-at-sunset'), x: 3, y: 68, r: -12, tone: '#5c3e24', anim: 'fall-float-b' },
  { label: 'mist over the hills', src: own('misty-hills'), x: 38, y: 75, r: 4, tone: '#9a8670', anim: 'fall-float' },
  { label: 'the sky on fire at dusk', src: own('sky-on-fire'), x: 72, y: 62, r: -6, tone: '#d17a2a', anim: 'fall-float-c' },
];
// the stickers on the contents page's hotspots: where each list line sits on the picture (% of it)
const CONTENTS = [['essentials', 'Autumn essentials', 62.8], ['strolls', 'City Strolls', 66.2], ['cookbook', 'Cooking journal', 69.5], ['articles', 'Articles', 72.8], ['members', 'Meet the team', 76.1], ['games', 'Games', 79.4]];
// City Strolls: the photos on the collage (x, y, w, h = % of it) and their closer look
const STROLLS = [
  { name: 'Indian Botanical Garden', caption: 'Long shaded walks under the old canopy.', file: 'stroll-botanical.jpg', x: 62.9, y: 13.4, w: 29.8, h: 19.5 },
  { name: 'Art Rickshaw, resin workshop', caption: 'A colourful café and an afternoon of resin art.', file: 'stroll-rickshaw.jpg', x: 71.5, y: 34.1, w: 23.7, h: 17.6 },
  { name: 'Agri-Horticultural Society garden', caption: 'Flower beds waking up for the season.', file: 'stroll-agri.jpg', x: 3.8, y: 53.6, w: 55.6, h: 30.7 },
  { name: 'Pico Café', caption: 'Warm lights, good coffee, slow conversations.', file: 'stroll-pico.jpg', x: 60.5, y: 65.1, w: 32.1, h: 23.9 },
];
// Meet the team: the four leaves. A team's lead (the design's) comes first in its pile with a tape.
const LEAVES = [
  { key: 'design', name: 'Design', tone: '#7a3d1c', r: -6, tr: -14, anim: 'fall-float' },
  { key: 'tech', name: 'Tech', tone: '#b4561d', r: 8, tr: 18, anim: 'fall-float-b' },
  { key: 'insta', name: 'Instagram', tone: '#5b4126', r: 4, tr: 30, anim: 'fall-float-c' },
  { key: 'writing', name: 'Writing', tone: '#6a3a22', r: -10, tr: -30, anim: 'fall-float' },
];
const LEADS = { 'Diya Choudhury': 'Head of Design', 'Dhairya Khetan': 'Head of Tech', 'Dhwani Sethia': 'Head of Instagram' };
const LEAF_COLORS = ['#c4631f', '#e08a2c', '#a8341c', '#d9a33a', '#8a3b17'];
const LEAVES_FALLING = Array.from({ length: 10 }, (_, k) => ({ x: (k * 9.7 + 3) % 94, x2: (k * 13.1 + 6) % 94, s: 14 + (k * 5) % 14, c: LEAF_COLORS[k % 5], d: 10 + (k * 3) % 8, delay: -((k * 1.7) % 12), delay2: -((k * 2.3) % 14) }));
const TAPES = ['kraft', 'cream', 'amber', 'kraft'];
const TILTS = [-4, 3, -2, 5, -5, 2, -3];
const FLOATS = ['fall-float', 'fall-float-b', 'fall-float-c'];

const go = (id) => (e) => { e.preventDefault(); byId(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };
const GAP = { scrollMarginTop: 'var(--nav-h, 0px)' }; // under AQ's nav inside AQ's website

// a photo slot: the picture, or a labelled placeholder
function Slot({ src, label, fill, textColor = '#fff', style }) {
  return (
    <div style={{ position: "relative", overflow: "hidden", background: fill, ...style }}>
      {src ? <img src={src} alt={label} style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        : <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "6px", fontFamily: F.ui, fontSize: "10px", lineHeight: "1.15", textAlign: "center", color: textColor }}>[{label}]</span>}
    </div>
  );
}
const Tape = ({ children, style }) => <div style={{ position: "absolute", background: "#e7c9a4", padding: "3px 8px", fontFamily: F.play, fontWeight: "700", fontSize: "11px", color: C.ink, boxShadow: "0 3px 6px rgba(0,0,0,.3)", lineHeight: "1.1", textAlign: "center", ...style }}>{children}</div>;
const Falling = ({ second }) => (
  <div aria-hidden="true" style={{ position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" }}>
    {LEAVES_FALLING.map((l, i) => <div key={i} className="fall-leaf dz" style={{ left: `${second ? l.x2 : l.x}%`, width: `${l.s}px`, height: `${l.s}px`, background: l.c, animationDuration: `${l.d}s`, animationDelay: `${second ? l.delay2 : l.delay}s` }} />)}
  </div>
);

// the page-turner: one cookbook page = a front (and a blank back)
function CookPage({ n, page, count, children }) {
  const turned = n < page;
  return (
    <div className="fall-page" style={{ position: "absolute", inset: "0", transformOrigin: "left center", transformStyle: "preserve-3d", transform: `rotateY(${turned ? -180 : 0}deg)`, zIndex: turned ? 20 + n : 20 + (count - n) }}>
      <div className="fall-face" style={{ background: "#fdfbf6", borderRadius: "4px 8px 8px 4px", boxShadow: "0 14px 34px rgba(0,0,0,.45)", padding: "26px 25px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px" }}>{children}</div>
      <div className="fall-face" style={{ transform: "rotateY(180deg)", background: "#efe8da", borderRadius: "8px 4px 4px 8px" }} />
    </div>
  );
}

// "tap a photo for a closer look": a polaroid over a dim backdrop, in the pop-up layer (outside the page's zoom)
function Closer({ stroll, onClose }) {
  const box = useRef(null);
  useDialogA11y(true, box, onClose, 'button');
  return createPortal(
    <div ref={box} role="dialog" aria-modal="true" aria-label={stroll.name} style={{ position: "fixed", inset: "0", zIndex: "300", background: "rgba(20,12,6,.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "22px", boxSizing: "border-box" }}>
      <button type="button" onClick={onClose} aria-label="Close photo" style={{ all: "unset", position: "absolute", inset: "0", cursor: "zoom-out" }} />
      <div style={{ position: "relative", background: C.paper, padding: "12px 12px 18px", width: "100%", maxWidth: "640px", maxHeight: "100%", overflow: "auto", boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.6)", rotate: "-1deg", color: C.ink }}>
        <img src={img(stroll.file)} alt={stroll.name} style={{ width: "100%", height: "auto", display: "block" }} />
        <SketchTape w={120} h={34} rot={-3} tone="kraft" style={{ top: "0", left: "50%", marginLeft: "-60px" }} />
        <div style={{ padding: "12px 4px 0" }}>
          <div style={{ fontFamily: F.hand, fontWeight: "700", fontSize: "28px", color: C.orange, lineHeight: "1.1" }}>{stroll.name}</div>
          <div style={{ fontFamily: F.lora, fontStyle: "italic", fontSize: "15px" }}>{stroll.caption}</div>
        </div>
        <button type="button" onClick={onClose} aria-label="Close photo" style={{ all: "unset", cursor: "pointer", position: "absolute", top: "-4px", right: "-4px", width: "44px", height: "44px", borderRadius: "50%", background: C.orange, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>,
    portalRoot(),
  );
}

export default function FallHome() {
  const web = useIsWeb();
  const edition = useEdition();
  const [pg, setPg] = useState(0), [stroll, setStroll] = useState(-1), [team, setTeam] = useState(-1), [open, setOpen] = useState({});
  const page = useRef(null);
  useEffect(() => { document.title = homeTitle(edition); }, [edition]);
  usePauseEach(page, '.dz'); // loops hold still once scrolled away

  const W = web ? 1440 : 390;
  const H2 = (onWeb, onPhone) => (web ? onWeb : onPhone); // a size by layout
  const NAV = { color: "#e8dcc8", textDecoration: "none", padding: "0", minHeight: "44px", display: "flex", alignItems: "center" };
  const members = edition.members;
  const heads = members.filter((m) => teamsOf(m).includes('heads'));
  const cur = team >= 0 ? LEAVES[team] : null;
  const curMembers = cur ? members.filter((m) => teamsOf(m).includes(cur.key)).sort((a, b) => (LEADS[b.name] ? 1 : 0) - (LEADS[a.name] ? 1 : 0)) : [];
  const COOK = 6;

  const body = (
    <div id="top" ref={page} className="fall" style={{ position: "relative", width: `${W}px`, margin: "0 auto", overflow: "clip", background: C.dark, fontFamily: F.lora, color: C.ink }}>
      {web ? <WebHeader /> : <PhoneHeader current="home" />}
      {web ? <WebBuddy /> : <PhoneBuddy at={{ left: 330, top: 138 }} />}
      <EditionPills web={web} />

      {/* ---- the page's own menu ---- */}
      <nav aria-label="Sections" style={{ display: "flex", flexWrap: "wrap", gap: "0 22px", justifyContent: "center", alignItems: "center", padding: "2px 16px", background: C.nav, fontFamily: F.ui, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        <a href="#contents" onClick={go('contents')} style={{ ...NAV, color: C.gold, fontWeight: "600" }}>Terranotes</a>
        {[['essentials', 'Essentials'], ['strolls', 'Strolls'], ['cookbook', 'Cookbook'], ['articles', 'Articles'], ['members', 'Team'], ['games', 'Games']].map(([id, t]) => <a key={id} href={`#${id}`} onClick={go(id)} style={NAV}>{t}</a>)}
      </nav>

      {/* ---- contents: the cover page, its read list is clickable ---- */}
      <section id="contents" style={{ ...GAP, background: C.cream, lineHeight: "0", display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: "640px" }}>
          <img src={img('contents.jpg')} alt="Terranotes fall issue contents page: Edition 1, @Aquaterra, November 2026, with the read list and a photo of apple pie beside an open book" width="880" height="1245" style={{ width: "100%", height: "auto", display: "block" }} />
          <div className="fall-float dz" style={{ position: "absolute", left: "49.7%", top: "50.6%", width: "44.9%", height: "29.4%" }}>
            <img src={img('contents-pie.jpg')} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", boxShadow: "0 12px 26px rgba(61,48,47,.4)", display: "block" }} />
            <SketchTape w={92} h={28} rot={-32} tone="kraft" style={{ top: "-6px", left: "-26px" }} />
            <SketchTape w={92} h={28} rot={-32} tone="kraft" curl="left" style={{ bottom: "-4px", right: "-26px" }} />
          </div>
          {CONTENTS.map(([id, label, top]) => <a key={id} className="fall-hot" href={`#${id}`} onClick={go(id)} aria-label={label} style={{ position: "absolute", left: "8%", top: `${top}%`, width: "35%", height: "3.3%", borderRadius: "4px" }} />)}
        </div>
      </section>

      {/* ---- autumn essentials ---- */}
      <section id="essentials" style={{ ...GAP, position: "relative", background: C.film, padding: web ? "40px 14px 50px 38px" : "40px 14px 50px 38px", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "10px", top: "0", bottom: "0", width: "14px", backgroundImage: "radial-gradient(circle, #111 0 3px, transparent 4px)", backgroundSize: "14px 22px", backgroundRepeat: "repeat-y" }} />
        <div style={{ position: "relative", width: "100%", maxWidth: "680px", margin: "0 auto", aspectRatio: "1 / 1.1" }}>
          <h2 style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", rotate: "-8deg", margin: "0", width: "90%", textAlign: "center", fontFamily: F.play, fontStyle: "italic", fontWeight: "700", fontSize: H2("84px", "42px"), lineHeight: "1.05", color: C.cream, textTransform: "none", letterSpacing: "0" }}>Autumn<br />Essentials</h2>
          {ESSENTIALS.map((e, i) => (
            <div key={e.label} className={`${e.anim} dz`} style={{ position: "absolute", left: `${e.x}%`, top: `${e.y}%`, width: "25%", aspectRatio: "1 / 1" }}>
              <Slot src={e.src} label={e.label} fill={e.tone} textColor={C.cream} style={{ width: "100%", height: "100%", borderRadius: "50%", rotate: `${e.r}deg`, boxShadow: "0 12px 24px rgba(0,0,0,.45)" }} />
              <SketchTape w={88} h={27} rot={e.r * -1 - 18} tone={TAPES[i % 4]} curl={i % 2 ? 'left' : 'right'} style={{ top: "2%", left: "50%", marginLeft: "-44px" }} />
            </div>
          ))}
        </div>
      </section>

      {/* ---- city strolls ---- */}
      <section id="strolls" style={{ ...GAP, position: "relative", background: C.paper }}>
        <div style={{ position: "relative", lineHeight: "0", width: "100%", maxWidth: "640px", margin: "0 auto" }}>
          <img src={img('strolls.jpg')} alt="City Strolls in autumn, Kolkata: a collage of photos from four places" style={{ width: "100%", height: "auto", display: "block" }} />
          {STROLLS.map((p, i) => <button key={p.name} type="button" className="fall-hot" onClick={() => setStroll(i)} aria-label={`Closer look: ${p.name}`} style={{ all: "unset", cursor: "zoom-in", position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, height: `${p.h}%`, borderRadius: "4px" }} />)}
        </div>
        <p style={{ margin: "0", padding: "0 18px 22px", textAlign: "center", fontFamily: F.hand, fontSize: "22px", color: C.brown }}>tap a photo for a closer look</p>
      </section>
      {stroll >= 0 && <Closer stroll={STROLLS[stroll]} onClose={() => setStroll(-1)} />}

      {/* ---- cooking journal: one page at a time, flippable ---- */}
      <section id="cookbook" style={{ ...GAP, background: C.bark, padding: "40px 22px 44px", display: "flex", flexDirection: "column", alignItems: "center", gap: "22px", overflow: "hidden" }}>
        <div style={{ width: "100%", maxWidth: "480px", display: "flex", justifyContent: "space-between", fontFamily: F.ui, fontSize: "12px", color: C.cream }}><span>Aquaterra</span><span>Autumn Edition</span></div>
        <div style={{ position: "relative", width: "100%", maxWidth: "480px", aspectRatio: "0.72 / 1", perspective: "1800px" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-16px", translate: "-50% 0", zIndex: "60", width: "48px", height: "36px", borderRadius: "9px 9px 3px 3px", background: "#b9998a", boxShadow: "inset 0 -5px 0 #9c7c6d, 0 4px 8px rgba(0,0,0,.4)" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "6px -6px -6px 6px", background: "#e9e2d3", borderRadius: "4px 8px 8px 4px" }} />
          <CookPage n={0} page={pg} count={COOK}>
            <div style={{ fontFamily: F.play, fontSize: "50px", color: C.honey, lineHeight: "1" }}>COOKING</div>
            <div style={{ fontFamily: F.script, fontSize: "50px", color: C.honey, lineHeight: "1", paddingLeft: "26%", marginTop: "-6px" }}>Journal</div>
            <div style={{ fontFamily: F.hand, fontSize: "22px", color: C.honey, lineHeight: "1.15", paddingLeft: "26%" }}>A cozy look at whats trending in this season's cookbook</div>
            <div style={{ flex: "1", display: "flex", gap: "12px", alignItems: "flex-end" }}>
              <div style={{ position: "relative", flex: "1", aspectRatio: "3 / 4" }}><Slot src={own('kindness')} label="a kind gesture on the street" fill="#c98a52" style={{ width: "100%", height: "100%" }} /><SketchTape w={84} h={26} rot={-8} tone="amber" style={{ top: "-9px", left: "50%", marginLeft: "-42px" }} /></div>
              <div style={{ position: "relative", flex: "1", aspectRatio: "1 / 1", background: "#fff", padding: "7px", boxSizing: "border-box", boxShadow: "0 4px 10px rgba(0,0,0,.2)", rotate: "-3deg" }}><Slot src={own('setu-sunset')} label="a bridge at sunset" fill="#b86a2c" style={{ width: "100%", height: "100%" }} /><SketchTape w={70} h={24} rot={14} tone="cream" curl="left" style={{ top: "-8px", right: "-14px" }} /></div>
            </div>
          </CookPage>
          <CookPage n={1} page={pg} count={COOK}>
            <div style={{ alignSelf: "flex-start", background: "#f2a516", padding: "10px 18px", rotate: "-4deg", boxShadow: "0 4px 8px rgba(0,0,0,.2)" }}><div style={{ fontFamily: F.play, fontSize: "11px", color: "#fff", textAlign: "right" }}>aquaterra</div><div style={{ fontFamily: F.hand, fontSize: "30px", color: C.ink, lineHeight: "1" }}>Homemade<br />Treats</div></div>
            <div style={{ flex: "1", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", marginTop: "6px" }}>
              <div style={{ position: "relative" }}><Slot src={own('pink-sky')} label="a pink evening sky over the city" fill="#cfa77a" style={{ width: "100%", height: "100%" }} /><SketchTape w={78} h={24} rot={-38} tone="kraft" style={{ top: "-4px", left: "-22px" }} /></div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ position: "relative", flex: "1" }}><Slot src={own('sea-sunset')} label="a sunset over the sea" fill="#a85a2a" style={{ width: "100%", height: "100%" }} /><SketchTape w={70} h={22} rot={6} tone="amber" curl="left" style={{ top: "-8px", left: "50%", marginLeft: "-35px" }} /></div>
                <div style={{ position: "relative", flex: "1" }}><Slot src={own('wall-of-notes')} label="a wall of pinned notes" fill="#d9863a" style={{ width: "100%", height: "100%" }} /><SketchTape w={70} h={22} rot={-30} tone="cream" style={{ bottom: "-4px", right: "-20px" }} /></div>
              </div>
            </div>
          </CookPage>
          <CookPage n={2} page={pg} count={COOK}>
            <div style={{ fontFamily: F.play, fontSize: "36px", color: C.honey, lineHeight: "1", textTransform: "uppercase" }}>Pumpkin Spice</div>
            <div style={{ fontFamily: F.script, fontSize: "44px", color: C.honey, lineHeight: "1", paddingLeft: "34%" }}>latte</div>
            <div style={{ fontFamily: F.hand, fontWeight: "700", fontSize: "32px", color: C.honey, marginTop: "6px" }}>Ingredients</div>
            <ul style={{ margin: "0", paddingLeft: "20px", fontFamily: F.fell, fontSize: "18px", color: C.honey, lineHeight: "1.45" }}>
              {['1 tbsp brown sugar', '1/2 tbsp pumpkin puree', '1/2 tsp pumpkin pie spice', '1 tsp vanilla syrup', '1–2 shots espresso', '6 oz hot milk of your choice', 'Cinnamon (optional)', 'Whipped cream (optional)'].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </CookPage>
          <CookPage n={3} page={pg} count={COOK}>
            <div style={{ alignSelf: "flex-end", background: "#f2a516", padding: "8px 14px", rotate: "3deg" }}><div style={{ fontFamily: F.play, fontSize: "10px", color: "#fff", textAlign: "right" }}>aquaterra</div><div style={{ fontFamily: F.hand, fontSize: "24px", color: C.ink, lineHeight: "1" }}>Homemade Treats</div></div>
            <div style={{ fontFamily: F.hand, fontWeight: "700", fontSize: "34px", color: C.honey }}>what to do?</div>
            <ul style={{ margin: "0", paddingLeft: "20px", fontFamily: F.fell, fontSize: "18px", color: C.honey, lineHeight: "1.5" }}>
              <li>Mix the brown sugar, pumpkin puree, pumpkin pie spice, and vanilla syrup together until well blended, with no lumps.</li>
              <li>Add in the coffee and milk and stir until blended.</li>
              <li>Top with whipped cream and cinnamon, if you like.</li>
            </ul>
          </CookPage>
          <CookPage n={4} page={pg} count={COOK}>
            <div style={{ fontFamily: F.play, fontSize: "40px", color: C.honey, lineHeight: "1", textTransform: "uppercase" }}>Cinnamon</div>
            <div style={{ fontFamily: F.script, fontSize: "44px", color: C.honey, lineHeight: "1", paddingLeft: "44%" }}>rolls</div>
            <div style={{ fontFamily: F.hand, fontWeight: "700", fontSize: "32px", color: C.honey, marginTop: "4px" }}>Ingredients</div>
            <div style={{ fontFamily: F.fell, fontSize: "17px", color: C.honey, lineHeight: "1.4" }}>
              <div style={{ fontStyle: "italic" }}>Dough:</div>
              <div>500 g flour · 250 ml warm milk · 7 g dry yeast · 75 g sugar · 1 egg · 75 g butter · ½ tsp salt</div>
              <div style={{ fontStyle: "italic", marginTop: "8px" }}>Filling:</div>
              <div>100 g butter · 150 g brown sugar · 2 tbsp cinnamon</div>
              <div style={{ fontStyle: "italic", marginTop: "8px" }}>Frosting:</div>
              <div>100 g cream cheese · 40 g butter · 100 g powdered sugar · 1 tsp vanilla extract</div>
              <div style={{ marginTop: "10px" }}>*makes 12*</div>
            </div>
          </CookPage>
          <CookPage n={5} page={pg} count={COOK}>
            <div style={{ fontFamily: F.play, fontSize: "11px", color: C.honey, textAlign: "center" }}>aquaterra</div>
            <div style={{ fontFamily: F.hand, fontWeight: "700", fontSize: "32px", color: C.honey }}>what to do?</div>
            <ol style={{ margin: "0", paddingLeft: "22px", fontFamily: F.fell, fontSize: "16px", color: C.honey, lineHeight: "1.4" }}>
              {['Mix warm milk, yeast and sugar.', 'Add flour, egg and salt.', 'Add butter and knead for 8–10 minutes.', 'Let the dough rise for 1 hour.', 'Mix butter, brown sugar and cinnamon.', 'Roll out the dough, spread the filling and roll it up.', 'Cut into 12 rolls and let rise for 30–45 minutes.', 'Bake at 180°C for 20–25 minutes.', 'Mix the frosting ingredients and spread over warm rolls.'].map((t) => <li key={t}>{t}</li>)}
            </ol>
          </CookPage>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontFamily: F.ui, color: C.cream }}>
          <button type="button" onClick={() => setPg((p) => Math.max(0, p - 1))} disabled={pg === 0} aria-label="Previous page" style={{ all: "unset", cursor: "pointer", width: "46px", height: "46px", borderRadius: "50%", border: `1.5px solid ${C.cream}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: pg === 0 ? 0.35 : 1 }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.cream} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <span aria-live="polite" style={{ fontSize: "13px", minWidth: "70px", textAlign: "center" }}>{`${pg + 1} / ${COOK}`}</span>
          <button type="button" onClick={() => setPg((p) => Math.min(COOK - 1, p + 1))} disabled={pg >= COOK - 1} aria-label="Next page" style={{ all: "unset", cursor: "pointer", width: "46px", height: "46px", borderRadius: "50%", background: C.amber, display: "flex", alignItems: "center", justifyContent: "center", opacity: pg >= COOK - 1 ? 0.35 : 1 }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.bark} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </section>

      {/* ---- articles ---- */}
      <section id="articles" style={{ ...GAP, position: "relative", background: C.brown, padding: "64px 18px 70px", overflow: "hidden" }}>
        <Falling />
        <div style={{ position: "relative", maxWidth: "1040px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "30px" }}>
          <h2 style={{ flex: "1 1 100%", margin: "0", textAlign: "center", fontFamily: F.play, fontWeight: "500", fontSize: H2("100px", "54px"), color: "#1b1410", letterSpacing: "0.02em", textTransform: "none" }}>ARTICLES</h2>
          {edition.articles.map((a, i) => {
            const text = a.body.filter((b) => typeof b === 'string'), isOpen = !!open[a.slug];
            return (
              <article key={a.slug} style={{ flex: "1 1 340px", background: C.cream, padding: "24px 22px 20px", boxShadow: "0 16px 34px rgba(0,0,0,.35)", display: "flex", flexDirection: "column", gap: "12px", rotate: `${i % 2 ? 0.6 : -0.6}deg`, boxSizing: "border-box" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F.ui, fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: C.brown }}><span>{a.tag}</span><span>{a.date} · placeholder</span></div>
                <h3 style={{ margin: "0", fontFamily: F.play, fontSize: "27px", lineHeight: "1.15", textTransform: "none", letterSpacing: "0" }}><Link to={articleLink(a)} style={{ color: C.ink, textDecoration: "none" }}>{a.title}</Link></h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.65", color: C.ink, whiteSpace: "pre-line" }}>{isOpen ? text.join('\n\n') : text[0]}</p>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen((o) => ({ ...o, [a.slug]: !o[a.slug] }))} style={{ all: "unset", cursor: "pointer", alignSelf: "flex-start", minHeight: "44px", display: "flex", alignItems: "center", fontFamily: F.ui, fontWeight: "600", fontSize: "14px", color: C.brown, textDecoration: "underline", textUnderlineOffset: "4px" }}>{isOpen ? 'Show less' : 'Read more'}</button>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---- meet the team ---- */}
      <section id="members" style={{ ...GAP, background: C.paper, padding: "44px 18px 50px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px" }}>
          <h2 style={{ margin: "0", textAlign: "center", fontFamily: F.play, fontWeight: "500", fontSize: H2("56px", "30px"), color: "#333", textTransform: "none", letterSpacing: "0" }}>Quick, Before Fall Leaves!</h2>
          <div style={{ fontFamily: F.play, fontSize: H2("76px", "44px"), color: "#333", lineHeight: "1" }}>Meet the</div>
          <p style={{ margin: "0", fontFamily: F.hand, fontSize: "21px", color: C.brown }}>tap a leaf to meet a team</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "24px 20px" }}>
            {LEAVES.map((t, i) => (
              <button key={t.key} type="button" className={`fall-pop ${t.anim} dz`} onClick={() => setTeam(i)} aria-pressed={team === i} aria-label={`Show the ${t.name} team`} style={{ all: "unset", cursor: "pointer", justifySelf: "center", width: "100%", maxWidth: "220px", aspectRatio: "1 / 1", background: t.tone, borderRadius: "0 72% 0 72%", rotate: `${t.r}deg`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: team === i ? `0 0 0 5px ${C.gold}, 0 14px 30px rgba(0,0,0,.35)` : "0 12px 26px rgba(0,0,0,.25)" }}>
                <span style={{ fontFamily: F.script, fontSize: H2("46px", "34px"), color: C.gold, rotate: `${t.tr}deg` }}>{t.name}</span>
              </button>
            ))}
          </div>
          <div style={{ fontFamily: F.play, fontSize: H2("110px", "60px"), color: "#333", lineHeight: "1", textAlign: "right" }}>Team!</div>
        </div>
      </section>
      {cur && (
        <section aria-live="polite" aria-label={`${cur.name} team`} style={{ background: "#241810", padding: "36px 18px 50px" }}>
          <div style={{ maxWidth: "1040px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "26px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <h3 style={{ margin: "0", fontFamily: F.play, fontWeight: "500", fontSize: "44px", color: "#f2f1eb", textTransform: "none", letterSpacing: "0" }}>{cur.name}</h3>
              <button type="button" onClick={() => setTeam(-1)} style={{ all: "unset", cursor: "pointer", minHeight: "44px", padding: "0 16px", border: `1.5px solid ${C.sand}`, borderRadius: "999px", display: "flex", alignItems: "center", fontFamily: F.ui, fontSize: "13px", color: C.sand }}>Close</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "34px 24px", paddingTop: "10px" }}>
              {curMembers.map((m, j) => (
                <div key={m.name} className={`${FLOATS[j % 3]} dz`} style={{ position: "relative", justifySelf: "center", width: "100%", maxWidth: "230px", background: "#f2f1eb", padding: "9px 9px 10px", boxSizing: "border-box", rotate: `${TILTS[j % TILTS.length]}deg`, boxShadow: "0 14px 28px rgba(0,0,0,.5)" }}>
                  <SketchTape w={78} h={24} rot={j % 2 ? 6 : -5} tone={TAPES[j % 4]} curl={j % 2 ? 'left' : 'right'} style={{ top: "-12px", left: LEADS[m.name] ? "68%" : "50%", marginLeft: "-39px" }} />
                  {LEADS[m.name] && <Tape style={{ top: "-12px", left: "-10px", zIndex: "2", rotate: "-10deg" }}>{LEADS[m.name]}</Tape>}
                  <Slot src={m.photo} label={m.photo ? `${m.name}` : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
                  <div style={{ paddingTop: "9px", textAlign: "center", fontFamily: F.fell, fontSize: "16px", color: C.brown, lineHeight: "1.2" }}>{m.name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---- the heads ---- */}
      {heads.length > 0 && (
        <section id="heads" style={{ background: C.soil, padding: "46px 18px 60px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "44px" }}>
            <h2 style={{ margin: "0", fontFamily: F.play, fontWeight: "500", fontSize: H2("84px", "52px"), color: "#f2f1eb", textTransform: "none", letterSpacing: "0" }}>Heads</h2>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "48px 72px" }}>
              {heads.map((m, i) => i % 2 === 0 ? (
                <div key={m.name} className="fall-float dz" style={{ position: "relative", width: "230px", background: "#f2f1eb", padding: "13px 13px 15px", boxSizing: "border-box", rotate: "6deg", boxShadow: "0 18px 40px rgba(0,0,0,.55)" }}>
                  <Tape style={{ top: "-18px", left: "-20px", rotate: "-10deg", padding: "5px 10px", fontSize: "13px" }}>Head of<br />Department</Tape>
                  <SketchTape w={96} h={30} rot={7} tone="amber" style={{ top: "-14px", right: "-22px" }} />
                  <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
                  <div style={{ paddingTop: "12px", textAlign: "center", fontFamily: F.fell, fontSize: "23px", color: C.brown }}>{m.name}</div>
                </div>
              ) : (
                <div key={m.name} className="fall-float-b dz" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <div style={{ fontFamily: F.fell, fontSize: "28px", color: C.sand, rotate: "-12deg" }}>{m.name}</div>
                  <div style={{ position: "relative", width: "210px", height: "210px" }}>
                    <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ width: "210px", height: "210px", borderRadius: "50%", boxShadow: "0 18px 40px rgba(0,0,0,.55)" }} />
                    <Tape style={{ bottom: "6px", right: "-18px", rotate: "-16deg", padding: "5px 10px", fontSize: "13px" }}>Head of<br />Department</Tape>
                    <SketchTape w={84} h={26} rot={-36} tone="kraft" style={{ top: "6px", left: "-18px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---- games: Buddy's, and (inside AQ's website) the editions ---- */}
      <section id="games" style={{ ...GAP, position: "relative", background: C.night, padding: "80px 18px 90px", overflow: "hidden" }}>
        <Falling second />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "28px", textAlign: "center" }}>
          <h2 style={{ margin: "0", fontFamily: F.play, fontWeight: "500", fontSize: H2("100px", "54px"), color: C.cream, letterSpacing: "0.02em", textTransform: "none" }}>GAMES</h2>
          <div style={{ display: "flex", flexDirection: web ? "row" : "column", alignItems: web ? "stretch" : "center", justifyContent: "center", gap: web ? "44px" : "36px", textAlign: "left" }}>
            <GameCard web={web} />
            <EditionsCard web={web} />
          </div>
        </div>
      </section>

      <footer style={{ background: C.nav, padding: "24px 16px", textAlign: "center", fontFamily: F.ui, fontSize: "11px", letterSpacing: "0.08em", color: "#bfae95" }}>TERRANOTES · AQUATERRA · EDITION {edition.number} · NOVEMBER 2026</footer>
    </div>
  );
  return web ? <div className="web">{body}</div> : body;
}
