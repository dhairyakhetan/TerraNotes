// November 2026's home page, "Fall" (src/editions/pages.js OWN_PAGES: both layouts use this one page). From the design
// team's Fall Issue design: a cover contents page (a clickable read list), Autumn Essentials (the design's stickers),
// City Strolls (Strolls.jsx: the site's own photos, tap for a closer look), the Cooking Journal (CookBook.jsx: a 3D
// book that turns its pages), Articles (each card opens its page), "Meet the team" (Team.jsx: photo maple leaves, tap a polaroid for a profile),
// the Heads, and Games. Everything flows top to bottom inside a fixed artboard (web 1440, phone 390) like every page
// here; `web` picks the sizes. Palette, type and the pop-up: kit.jsx. Loops and hover states: fall.css (class "fall",
// loops carry "dz"). Pictures: public/editions/nov26/fall/. The opening animation is the site's own (shared/IntroNotebook).
import { useEffect, useRef, useState } from 'react';
import { Link } from '../../router.jsx';
import WebHeader from '../../web/WebHeader.jsx';
import PhoneHeader from '../../phone/PhoneHeader.jsx';
import { WebBuddy, PhoneBuddy } from '../../shared/buddy/Buddy.jsx';
import GameCard from '../../shared/GameCard.jsx';
import { EditionsCard, EditionPills } from '../../shared/InsideAQ.jsx';
import { homeTitle, useEdition } from '../../lib/edition.js';
import { useIsWeb } from '../../lib/layoutMode.js';
import { byId } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { teamsOf } from '../../lib/format.js';
import { usePauseEach } from '../../lib/pauseOffscreen.js';
import { articleLink } from '../../data/editions.js';
import SketchTape from './SketchTape.jsx';
import FallingLeaves from './Leaves.jsx';
import Atmosphere from './Atmosphere.jsx';
import Fun from './Fun.jsx';
import Strolls from './Strolls.jsx';
import CookBook from './CookBook.jsx';
import Team, { Profile } from './Team.jsx';
import { C, F, img, Slot, Tape } from './kit.jsx';
import { cardCover } from '../../shared/ArticleCard.jsx';

// Autumn Essentials: six of the design's stickers in circles round the title
const ESSENTIALS = [
  { label: 'carved pumpkins', src: img('sticker-pumpkins.png'), x: 2, y: 18, r: -8, tone: '#c4631f', anim: 'fall-float' },
  { label: 'an Autumn Nights candle', src: img('sticker-candle.png'), x: 37, y: 3, r: 6, tone: '#8a5a33', anim: 'fall-float-b' },
  { label: 'a latte', src: img('sticker-latte.png'), x: 72, y: 16, r: 10, tone: '#6b4630', anim: 'fall-float-c' },
  { label: 'books with a pumpkin', src: img('sticker-books.png'), x: 3, y: 68, r: -12, tone: '#5c3e24', anim: 'fall-float-b' },
  { label: 'folded sweaters', src: img('sticker-sweaters.png'), x: 38, y: 75, r: 4, tone: '#9a8670', anim: 'fall-float' },
  { label: 'a lattice pie', src: img('sticker-pie.png'), x: 72, y: 62, r: -6, tone: '#d17a2a', anim: 'fall-float-c' },
];
const TAPES = ['kraft', 'cream', 'amber', 'kraft'];
// the contents page's read list: where each line sits on the picture (% of it)
const CONTENTS = [['essentials', 'Autumn essentials', 62.8], ['strolls', 'City Strolls', 66.2], ['cookbook', 'Cooking journal', 69.5], ['articles', 'Articles', 72.8], ['members', 'Meet the team', 76.1], ['games', 'Games', 79.4]];
// warm late-afternoon light over the dark sections: a low golden glow, very faint (painted under their content)
const GLOW = (x, y) => `radial-gradient(ellipse 70% 55% at ${x} ${y}, rgba(242,165,22,.13), rgba(242,165,22,0) 70%)`;

const go = (id) => (e) => { e.preventDefault(); byId(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };
const GAP = { scrollMarginTop: 'var(--nav-h, 0px)' }; // under AQ's nav inside AQ's website

export default function FallHome() {
  const web = useIsWeb();
  const edition = useEdition();
  const [profile, setProfile] = useState(null);
  const page = useRef(null);
  useEffect(() => { document.title = homeTitle(edition); }, [edition]);
  usePauseEach(page, '.dz'); // loops hold still once scrolled away

  const H2 = (onWeb, onPhone) => (web ? onWeb : onPhone); // a size by layout
  const NAV = { color: "#e8dcc8", textDecoration: "none", minHeight: "44px", display: "flex", alignItems: "center" };
  const heads = edition.members.filter((m) => teamsOf(m).includes('heads'));

  const body = (
    <div id="top" ref={page} className="fall" style={{ position: "relative", width: `${web ? 1440 : 390}px`, margin: "0 auto", overflow: "clip", background: C.dark, fontFamily: F.lora, color: C.ink }}>
      {web ? <WebHeader /> : <PhoneHeader current="home" />}
      {web ? <WebBuddy /> : <PhoneBuddy at={{ left: 330, top: 138 }} />}
      <EditionPills web={web} />
      <Atmosphere />
      <Fun progress />

      {/* ---- the page's own menu ---- */}
      <nav aria-label="Sections" style={{ display: "flex", flexWrap: "wrap", gap: "0 22px", justifyContent: "center", alignItems: "center", padding: "2px 16px", background: C.nav, fontFamily: F.ui, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
        <a href="#contents" onClick={go('contents')} style={{ ...NAV, color: C.gold, fontWeight: "600" }}>Terranotes</a>
        {[['essentials', 'Essentials'], ['strolls', 'Strolls'], ['cookbook', 'Cookbook'], ['articles', 'Articles'], ['members', 'Team'], ['games', 'Games']].map(([id, t]) => <a key={id} href={`#${id}`} onClick={go(id)} style={NAV}>{t}</a>)}
      </nav>

      {/* ---- contents: the cover page, its read list is clickable ---- */}
      <section id="contents" style={{ ...GAP, background: C.cream, lineHeight: "0", display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: "640px" }}>
          <img src={img('contents.jpg')} alt="Terranotes fall issue contents page: @Aquaterra, November 2026, with the read list and a photo of apple pie beside an open book" width="880" height="1245" style={{ width: "100%", height: "auto", display: "block" }} />
          <div className="fall-float dz" style={{ position: "absolute", left: "49.7%", top: "50.6%", width: "44.9%", height: "29.4%" }}>
            <img src={img('contents-pie.jpg')} alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", boxShadow: "0 12px 26px rgba(61,48,47,.4)", display: "block" }} />
            <SketchTape w={92} h={28} rot={-32} tone="kraft" style={{ top: "-6px", left: "-26px" }} />
            <SketchTape w={92} h={28} rot={-32} tone="kraft" curl="left" style={{ bottom: "-4px", right: "-26px" }} />
          </div>
          {CONTENTS.map(([id, label, top]) => <a key={id} className="fall-hot" href={`#${id}`} onClick={go(id)} aria-label={label} style={{ position: "absolute", left: "8%", top: `${top}%`, width: "35%", height: "3.3%", borderRadius: "4px" }} />)}
        </div>
      </section>

      {/* ---- autumn essentials ---- */}
      <section id="essentials" style={{ ...GAP, position: "relative", background: C.film, backgroundImage: GLOW('50%', '45%'), padding: "40px 14px 50px 38px", overflow: "hidden" }}>
        <div aria-hidden="true" style={{ position: "absolute", left: "10px", top: "0", bottom: "0", width: "14px", backgroundImage: "radial-gradient(circle, #111 0 3px, transparent 4px)", backgroundSize: "14px 22px", backgroundRepeat: "repeat-y" }} />
        <div style={{ position: "relative", width: "100%", maxWidth: "680px", margin: "0 auto", aspectRatio: "1 / 1.1" }}>
          <h2 style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", rotate: "-8deg", margin: "0", width: "90%", textAlign: "center", fontFamily: F.play, fontStyle: "italic", fontWeight: "700", fontSize: H2("84px", "42px"), lineHeight: "1.05", color: C.cream, textTransform: "none", letterSpacing: "0" }}>Autumn<br />Essentials</h2>
          {ESSENTIALS.map((e, i) => (
            <div key={e.label} className={`${e.anim} dz`} style={{ position: "absolute", left: `${e.x}%`, top: `${e.y}%`, width: "25%", aspectRatio: "1 / 1" }}>
              <div className="fall-tactile" style={{ position: "absolute", inset: "0" }}>
              <Slot src={e.src} label={e.label} fill={e.tone} fit="contain" textColor={C.cream} style={{ width: "100%", height: "100%", borderRadius: "50%", rotate: `${e.r}deg`, boxShadow: "0 12px 24px rgba(0,0,0,.45), inset 0 0 0 3px rgba(255,240,220,.15)" }} />
              <SketchTape w={H2(88, 56)} h={H2(27, 18)} rot={e.r * -1 - 18} tone={TAPES[i % 4]} curl={i % 2 ? 'left' : 'right'} style={{ top: "0", left: "50%", marginLeft: `-${H2(44, 28)}px` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Strolls web={web} />
      <CookBook web={web} />

      {/* ---- articles ---- */}
      <section id="articles" style={{ ...GAP, position: "relative", background: C.brown, backgroundImage: GLOW('30%', '20%'), padding: "64px 18px 70px", overflow: "hidden" }}>
        <FallingLeaves count={H2(14, 8)} size={H2(18, 14)} opacity={0.8} />
        <div style={{ position: "relative", maxWidth: "1040px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "30px" }}>
          <h2 style={{ flex: "1 1 100%", margin: "0", textAlign: "center", fontFamily: F.play, fontWeight: "500", fontSize: H2("100px", "54px"), color: "#1b1410", letterSpacing: "0.02em", textTransform: "none" }}>ARTICLES</h2>
          {edition.articles.map((a, i) => {
            // the whole card is a link to the article's own page; it shows the start of the piece as a teaser
            const first = a.body.find((b) => typeof b === 'string') || '', preview = first.length > 280 ? `${first.slice(0, first.lastIndexOf(' ', 270))}…` : first;
            return (
              <Link key={a.slug} to={articleLink(a)} className="fall-artcard" aria-label={`${a.title}${a.author ? `, by ${a.author}` : ''}: read the article`} style={{ flex: "1 1 340px", background: C.cream, padding: "24px 22px 20px", boxShadow: "0 16px 34px rgba(0,0,0,.35)", display: "flex", flexDirection: "column", gap: "12px", rotate: `${i % 2 ? 0.6 : -0.6}deg`, boxSizing: "border-box", color: C.ink, textDecoration: "none" }}>
                <span style={{ display: "block", position: "relative", margin: "0 0 4px" }}>
                  <Slot src={a.cover ? cardCover(a.cover) : ''} label={a.cover ? a.alt : 'cover coming soon'} fill={C.sand} textColor={C.ink} style={{ aspectRatio: "16 / 10", boxShadow: "0 6px 14px rgba(61,48,47,.25)" }} />
                  <SketchTape w={96} h={28} rot={i % 2 ? 4 : -5} tone={i % 2 ? 'cream' : 'kraft'} curl={i % 2 ? 'left' : 'right'} style={{ top: "-16px", left: "50%", marginLeft: "-48px" }} />
                </span>
                <span style={{ display: "flex", justifyContent: "space-between", gap: "10px", fontFamily: F.ui, fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: C.brown }}><span>{a.tag}{a.featured ? ' · ★ featured' : ''}</span><span>{a.author ? `By ${a.author}` : a.date}{a.readTime ? ` · ${a.readTime} min` : ''}</span></span>
                <span style={{ fontFamily: F.play, fontSize: "27px", fontWeight: "700", lineHeight: "1.15" }}>{a.title}</span>
                {a.dek && <span style={{ fontFamily: F.hand, fontSize: "21px", lineHeight: "1.15", color: C.rust }}>{a.dek}</span>}
                <span style={{ fontSize: "16px", lineHeight: "1.65", whiteSpace: "pre-line" }}>{preview}</span>
                <span className="fall-artcard-go" style={{ marginTop: "auto", alignSelf: "flex-start", minHeight: "44px", display: "flex", alignItems: "center", gap: "8px", fontFamily: F.ui, fontWeight: "600", fontSize: "14px", color: C.brown }}>Read the article <span aria-hidden="true">→</span></span>
              </Link>
            );
          })}
        </div>
      </section>

      <Team web={web} members={edition.members} teams={edition.teams} onOpen={setProfile} />

      {/* ---- the heads ---- */}
      {heads.length > 0 && (
        <section id="heads" style={{ background: C.soil, backgroundImage: GLOW('50%', '30%'), padding: "46px 18px 60px" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "44px" }}>
            <h2 style={{ margin: "0", fontFamily: F.play, fontWeight: "500", fontSize: H2("84px", "52px"), color: "#f2f1eb", textTransform: "none", letterSpacing: "0" }}>Heads</h2>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "48px 72px" }}>
              {heads.map((m, i) => i % 2 === 0 ? (
                <button key={m.name} type="button" onClick={() => setProfile(m)} aria-label={`${m.name}: open profile`} className="fall-card fall-float dz" style={{ all: "unset", cursor: "pointer", display: "block", position: "relative", width: "230px", background: C.polaroid, padding: "13px 13px 15px", boxSizing: "border-box", rotate: "6deg", boxShadow: "0 18px 40px rgba(0,0,0,.55)" }}>
                  <Tape style={{ top: "-18px", left: "-20px", rotate: "-10deg", padding: "5px 10px", fontSize: "13px" }}>Head of<br />Department</Tape>
                  <SketchTape w={96} h={30} rot={7} tone="amber" style={{ top: "-14px", right: "-22px" }} />
                  <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
                  <span style={{ display: "block", paddingTop: "12px", textAlign: "center", fontFamily: F.fell, fontSize: "23px", color: C.brown }}>{m.name}</span>
                </button>
              ) : (
                <button key={m.name} type="button" onClick={() => setProfile(m)} aria-label={`${m.name}: open profile`} className="fall-card fall-float-b dz" style={{ all: "unset", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontFamily: F.fell, fontSize: "28px", color: C.sand, rotate: "-12deg" }}>{m.name}</span>
                  <span style={{ display: "block", position: "relative", width: "210px", height: "210px" }}>
                    <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ width: "210px", height: "210px", borderRadius: "50%", boxShadow: "0 18px 40px rgba(0,0,0,.55)" }} />
                    <Tape style={{ bottom: "6px", right: "-18px", rotate: "-16deg", padding: "5px 10px", fontSize: "13px" }}>Head of<br />Department</Tape>
                    <SketchTape w={84} h={26} rot={-36} tone="kraft" style={{ top: "6px", left: "-18px" }} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}
      {profile && <Profile m={profile} teams={edition.teams} onClose={() => setProfile(null)} />}

      {/* ---- games: Buddy's, and (inside AQ's website) the editions ---- */}
      <section id="games" style={{ ...GAP, position: "relative", background: C.night, backgroundImage: GLOW('50%', '25%'), padding: "80px 18px 90px", overflow: "hidden" }}>
        <FallingLeaves count={H2(14, 8)} size={H2(18, 14)} opacity={0.8} seed={2} />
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
