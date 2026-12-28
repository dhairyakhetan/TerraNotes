// December 2026's home page, "a Calcutta winter" (src/editions/pages.js OWN_PAGES: both layouts use this one page),
// from the design team's mockup, in white, blue and silver. Top to bottom: the night hero (the "terranotes" masthead,
// "now trending", the magazine cover, the countdown to 2027), "Just some winter essentials",
// "articles and adda" (the article line and the photo wall), "team meet" and "mind workout" (the words game
// and Buddy's games). Every section is exactly one screen tall under the nav, on phones and laptops (Screen). Its own sections flow down the page; the shared ones (and dec26/Team.jsx) are placed at fixed
// coordinates on the usual home artboard, so each sits in a <Slice> that moves its coordinates to here.
// Words and pictures: winter.js. Art: public/editions/dec26/winter/. Loops and hover: look.css (class "winter").
import { useEffect, useRef, useState } from 'react';
import WebHeader from '../../web/WebHeader.jsx';
import WebArticleLine from '../../web/WebArticleLine.jsx';
import PhoneHeader from '../../phone/PhoneHeader.jsx';
import ArticleCard from '../../shared/ArticleCard.jsx';
import PhotoWallSection from '../../shared/PhotoWallSection.jsx';
import PhotoViewer from '../../shared/PhotoViewer.jsx';
import WordsGameSection from '../../shared/WordsGameSection.jsx';
import Team, { teamHeight } from './Team.jsx';
import GameCard from '../../shared/GameCard.jsx';
import { EditionsCard, EditionPills } from '../../shared/InsideAQ.jsx';
import { WebBuddy, PhoneBuddy } from '../../shared/buddy/Buddy.jsx';
import { homeTitle, useEdition } from '../../lib/edition.js';
import { pageZoom, useIsWeb } from '../../lib/layoutMode.js';
import { useByWriter } from '../../lib/byWriter.js';
import { HOST } from '../../host.js';
import { usePauseEach, usePauseOffscreen } from '../../lib/pauseOffscreen.js';
import { usePresence } from '../../lib/usePresence.js';
import { byId } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { withBase } from '../../lib/base.js';
import { FONT } from '../../styles/fonts.js';
import CountdownTag, { NewYearConfetti } from './Countdown.jsx';
import { Moon, River, Stars } from './River.jsx';
import { Magazine, useOpening, useReady } from './Opening.jsx';
import { COVER, ESSENTIALS, TRENDING } from './winter.js';

const art = (file) => withBase(`/editions/dec26/winter/${file}.webp`);
const go = (id) => (e) => { e.preventDefault(); byId(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };
const GLOW = '0 0 26px rgba(127,167,230,.6)';

// the design's four-point sparkle
const Sparkle = ({ s, style, delay = 0 }) => (
  <svg aria-hidden="true" className="dz dec-twinkle" width={s} height={s} viewBox="0 0 40 40" style={{ position: "absolute", animationDelay: `${delay}s`, ...style }}>
    <path d="M20 0 C22 13 27 18 40 20 C27 22 22 27 20 40 C18 27 13 22 0 20 C13 18 18 13 20 0 Z" style={{ fill: "var(--spark)" }} />
  </svg>
);

// a section's heading, lowercase as the design writes them, in the serif the photo wall and the words game use; <em>: the
// word in blue italics
const Head = ({ web, children, style }) => (
  <h2 className="winter-head" style={{ margin: "0", textAlign: "center", fontFamily: FONT.serif, fontWeight: "400", fontSize: web ? "72px" : "42px", lineHeight: "1", letterSpacing: web ? "-0.8px" : "-0.3px", color: "var(--ink)", ...style }}>{children}</h2>
);

// a piece placed at `from` px down the usual home artboard, shown here in a box `h` tall
const Slice = ({ from, h, children, clip, style }) => (
  <div style={{ position: "relative", height: `${h}px`, ...(clip && { overflow: "clip" }), ...style }}>
    <div style={{ position: "absolute", left: "0", top: `${-from}px`, width: "100%", height: "0" }}>{children}</div>
  </div>
);

// Every section is one screen: `room` is what the reader sees under the nav, in the artboard's px. Measured as 100svh
// (the phone browser's bars showing), so it doesn't jump while they slide away. Inside AQ's website the phone dock covers
// the foot of the screen, so it's left out. Capped: on a very tall window the sections stop growing.
const DOCK = 64;
function useRoom(web) {
  const read = () => {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;top:0;width:0;height:100svh;visibility:hidden';
    document.body.append(probe);
    const seen = (probe.offsetHeight || innerHeight) / pageZoom() - (web ? 80 : 64) - (HOST.embedded && !web ? DOCK : 0);
    probe.remove();
    return Math.round(Math.max(520, Math.min(web ? 900 : 860, seen)));
  };
  const [room, setRoom] = useState(read);
  useEffect(() => {
    // a phone's own bars sliding away as you scroll change the window's height (some browsers' 100svh with it): the page
    // must not re-stretch under the finger, so there only a new width (turning the phone) counts
    let wide = innerWidth;
    const on = () => { if (!web && innerWidth === wide) return; wide = innerWidth; setRoom(read()); };
    setRoom(read());
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, [web]);
  return room;
}

// one section: a box as tall as the screen, its content (drawn `h` tall) in the middle, scaled down when the window is
// shorter than that (or up, to `max`). lead: how far into the content the element its link names starts.
function Screen({ web, room, h, max = 1, lead = 0, id, label, style, children }) {
  const s = Math.max(0.8, Math.min(max, room / h)), tall = Math.max(room, Math.ceil(h * s));
  const Box = label ? 'section' : 'div';
  return (
    <Box id={id} aria-label={label} style={{ height: `${tall}px`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "visible", "--lead": `${Math.round((tall / s - h) / 2 + lead)}px`, ...style }}>
      <div style={{ position: "relative", flexShrink: "0", width: `${web ? 1440 : 390}px`, height: `${h}px`, zoom: s }}>{children}</div>
    </Box>
  );
}

// this month's issue, lying as a magazine: the masthead and cover line over the picture (`pic` px tall), the editors'
// note at its foot, the edges of its pages at the right and bottom. s: its size (1 = 340px wide)
function Cover({ web, s, pic, number, note, style }) {
  const px = (n) => `${Math.round(n * s * 10) / 10}px`;
  const label = { fontFamily: FONT.mono, fontWeight: "700", fontSize: `${Math.max(9.5, 11 * s)}px`, letterSpacing: "1px", textTransform: "uppercase" };
  return (
    <div style={{ position: "relative", width: px(340), background: `linear-gradient(var(--ink) ${pic - 1}px,var(--card) 0)`, color: "var(--ink)", outline: "1px solid transparent", boxShadow: "3px 3px 0 var(--mutedDark), 4px 4px 0 var(--string), 7px 7px 0 var(--card), 8px 8px 0 var(--string), 0 22px 44px rgba(0,0,0,.45)", ...style }}>
      <div style={{ position: "relative", height: `${pic}px`, overflow: "hidden", color: "var(--card)" }}>
        <img src={art('cover-art')} alt="The last tram on a foggy Calcutta night, the Victoria Memorial and a full moon behind it" width="680" height="720" fetchPriority="high" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 72%" }} />
        {(!web || pic < 330 * s) && <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "0", height: px(pic < 330 * s ? 130 : 112), background: "linear-gradient(rgba(10,26,60,.94) 55%,transparent)" }} />}
        <div style={{ position: "absolute", left: "0", right: "0", top: px(12), textAlign: "center", fontFamily: FONT.head, fontSize: px(43), lineHeight: "1", letterSpacing: `${-1.5 * s}px`, textTransform: "uppercase" }}>TerraNotes</div>
        <div style={{ position: "absolute", left: px(18), right: px(18), top: px(60), display: "flex", justifyContent: "space-between", ...label }}><span>Edition {number}</span><span>December 2026</span></div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: px(12), textAlign: "center", fontFamily: FONT.serif, fontStyle: "italic", fontSize: px(29), lineHeight: "1", whiteSpace: "nowrap" }}>{COVER.line}</div>
      </div>
      <div style={{ padding: `${px(14)} ${px(18)}`, textAlign: "center", fontFamily: FONT.body, fontWeight: "500", fontSize: `${note}px`, lineHeight: "1.35" }}>
        <p style={{ margin: "0", textWrap: "balance" }}>{COVER.blurb}</p>
        <p style={{ margin: "6px 0 0", fontFamily: FONT.hand, fontWeight: "400", fontSize: `${Math.max(19, 23 * s)}px`, lineHeight: "1", color: "var(--hand)" }}>{COVER.signoff}</p>
      </div>
      {/* the fold beside the spine */}
      <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: px(12), background: "linear-gradient(90deg,rgba(15,33,66,.28),rgba(15,33,66,.04) 55%,rgba(255,255,255,.22) 70%,transparent)" }} />
    </div>
  );
}

// the night: one screen, whatever its height. Web: the title over the issue, the list and "read more" on its left, the
// countdown hanging on its right. Phone: the title, the issue with the countdown beside it, the list over the river.
// While the opening plays (Opening.jsx) the night is all there is, its moon big and near; the rest fades in as it ends.
// the phone's READ MORE, in the middle, and Buddy's button (look.css .buddy-call) level with it at the right edge: how far
// up from the hero's foot they are, and where Buddy's starts
const rowUp = (room) => Math.round(Math.max(50, Math.min(84, room - 540)));
const BUDDY = 390 - 18 - 52;
function Hero({ web, room, number, opening, ready }) {
  const title = web ? Math.round(Math.max(104, Math.min(150, room * 0.19))) : 62;
  const under = web ? 14 + title * 1.05 : 84; // where the issue starts
  const s = web ? Math.min(1.12, (room - under - 40) / 500) : 230 / 340; // (phones: its pages end clear of the swinging countdown)
  // (phones: what the title, the buttons, 16px between and the magazine's own 122px of words and shadow leave)
  const pic = web ? 360 * s : Math.max(170, Math.min(272, room - rowUp(room) - 52 - 16 - under - 122));
  const foot = web ? 0 : Math.min(64, Math.max(22, room - 540)); // a tall phone's river is taller
  const water = web ? 150 : foot + 142, bank = room - water; // the river's height, and its far bank
  const row = rowUp(room); // the phone's buttons lie on the river, this far up
  const { on } = opening;
  const rest = { opacity: on ? 0 : 1, visibility: on ? "hidden" : "visible", transition: opening.step === 'home' ? "opacity 700ms ease-out 260ms" : "none" };
  const shown = { opacity: ready ? 1 : 0, transition: "opacity 500ms ease-out" }; // the bridge, moon and river come in whole, together
  const near = calm() ? "none" : "transform 1100ms cubic-bezier(0.22,1,0.36,1)";
  const list = (
    <ul style={{ margin: "0", padding: "0", listStyle: "none" }}>
      {TRENDING.map(([id, t]) => (
        <li key={id} style={{ fontSize: "24px" }}>
          <a className="winter-link" href={`#${id}`} onClick={go(id)} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "var(--card)", textDecoration: "none" }}>{t}</a>
        </li>
      ))}
    </ul>
  );
  const more = (
    <a className={`winter-more ${web ? 'btn' : 'press'}`} href="#essentials" onClick={go('essentials')} style={{ "--c": "var(--red)", display: "inline-flex", alignItems: "center", gap: web ? "18px" : "14px", minHeight: "52px", boxSizing: "border-box", padding: web ? "0 10px 0 28px" : "0 9px 0 22px", borderRadius: "999px", background: "var(--card)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--red)", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "18px" : "15px", letterSpacing: web ? "1.5px" : "1px", color: "var(--ink)", textDecoration: "none", textShadow: "none" }}>
      READ MORE<span aria-hidden="true" style={{ width: web ? "34px" : "32px", height: web ? "34px" : "32px", borderRadius: "50%", background: "var(--ink)", color: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center" }}>↓</span>
    </a>
  );
  const night = { fontFamily: FONT.body, fontWeight: "600", letterSpacing: "1px", color: "var(--card)", textShadow: "0 1px 8px rgba(0,0,0,.9)" };
  return (
    <section aria-label="Cover" style={{ position: "relative", height: `${room}px`, overflow: "hidden", background: `linear-gradient(#0A1A3C,#1B3A70 ${Math.round(bank * 0.8)}px,#2C5794 ${bank}px)` }}>
      {/* the bridge stands on the section's foot (the picture's river is `water` tall), the moon over its east tower */}
      <div aria-hidden="true" style={{ position: "absolute", inset: "0" }}>
        <Stars h={Math.round(room * 0.7)} />
        <div style={{ position: "absolute", inset: "0", ...shown }}>
        <Moon {...(web ? { x: 992, y: Math.max(196, bank - 312), r: 74 } : { x: 322, y: Math.max(bank - 128, 276), r: 34 })} near={on} web={web} transition={near} />
        <img src={art(web ? 'skyline' : 'skyline-phone')} alt="" width={web ? 2400 : 1170} height={web ? 800 : 1080} fetchPriority="high" style={{ position: "absolute", left: "0", bottom: `${water - (web ? 150 : 206)}px`, width: "100%", height: "auto" }} />
        <River h={water} web={web} moon={992 / 14.4} quiet={!web && !on} />
        </div>
      </div>
      <div style={rest}>
      <h1 style={{ position: "absolute", left: web ? "0" : "18px", right: "0", top: web ? "14px" : "12px", margin: "0", textAlign: web ? "center" : "left", fontFamily: FONT.body, fontWeight: "600", fontSize: `${title}px`, lineHeight: "1.05", letterSpacing: web ? "-3px" : "-1.5px", color: "var(--card)", textShadow: GLOW }}>terranotes</h1>
      {/* the countdown hangs from the section's top edge */}
      <CountdownTag web={web} string={web ? Math.round(room * 0.34) : 84} style={{ left: web ? "1106px" : "280px", top: "0" }} />
      </div>
      <Magazine web={web} room={room} water={water} w={340 * s} left={web ? 720 - 170 * s : 18} top={under + (web ? 12 : 0)} opening={opening}>
        <Cover web={web} s={s} pic={pic} number={number} note={web ? 14 * s : 12} />
      </Magazine>
      <div style={rest}>
      {web ? (
        <nav aria-label="Now trending" style={{ ...night, position: "absolute", left: "72px", top: `${Math.round(under + (room - under - water - 298) / 2)}px` }}>
          <div style={{ fontSize: "30px", marginBottom: "6px" }}>now trending</div>
          {list}
          <div style={{ marginTop: "24px" }}>{more}</div>
        </nav>
      ) : (
        <div style={{ position: "absolute", left: "0", right: "0", bottom: `${row}px`, textAlign: "center" }}>{more}</div>
      )}
      {web && [[62, 96, 22, 0], [62, 40, 22, -0.9], [46, 76, 70, -1.7]].map(([z, right, bottom, delay]) => <Sparkle key={right} s={z} delay={delay} style={{ right: `${right}px`, bottom: `${bottom}px` }} />)}
      </div>
    </section>
  );
}

// the form under the essentials: the design's three filled-in fields
const Field = ({ web, label, children, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: web ? "34px" : "10px", boxSizing: "border-box", minHeight: "44px", padding: web ? "0 12px" : "4px 10px", ...style }}>
    <span style={{ flexShrink: "0", width: web ? "136px" : "70px", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "11px" : "9.5px", letterSpacing: "0.4px", color: "var(--muted)" }}>{label}</span>
    <span style={{ fontFamily: FONT.hand, fontSize: web ? "30px" : "19px", lineHeight: "1", color: "var(--ink)" }}>{children}</span>
  </div>
);

function Essentials({ web, room, more }) {
  const line = "1.5px solid var(--string)";
  return (
    <Screen web={web} room={room} h={web ? 610 : 598 + more} id="essentials" label="Winter essentials" style={{ background: "linear-gradient(var(--page),var(--cream))" }}>
      <p style={{ position: "absolute", left: "0", right: "0", top: web ? "26px" : "18px", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "24px" : "17px", lineHeight: "0.95", letterSpacing: "-0.4px", color: "var(--muted)" }}>WE DONT RECOMMEND<br />MUCH BUT..</p>
      <h2 style={{ position: "absolute", left: "0", right: "0", top: web ? "88px" : "58px", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "500", fontSize: `${web ? 82 : 46 + more * 0.08}px`, lineHeight: "0.82", letterSpacing: web ? "-5px" : "-2.6px", color: "var(--dek)" }}>JUST SOME<br />WINTER<br />ESSENTIALS</h2>
      {ESSENTIALS.map((e) => {
        const [left, top, width] = web ? e.web : e.phone;
        return (
          <img key={e.file} className="winter-item" src={art(e.file)} alt={e.alt} loading="lazy" decoding="async" style={{ position: "absolute", left: `${left}px`, top: `${web ? top : top + more * (top > 250 ? 0.7 : 0.38)}px`, width: `${width}px`, height: "auto", rotate: `${e.tilt}deg`, filter: "drop-shadow(0 6px 8px rgba(15,33,66,.2))" }} />
        );
      })}
      <div style={{ position: "absolute", left: web ? "71px" : "14px", right: web ? "71px" : "14px", bottom: web ? "26px" : "18px", border: line }}>
        <div style={{ display: "grid", gridTemplateColumns: web ? "1fr 1fr" : "1fr", borderBottom: line }}>
          <Field web={web} label="SO HOW DO WE KNOW" style={{ borderRight: web ? line : "0", borderBottom: web ? "0" : line }}>Oh, we know</Field>
          <Field web={web} label="RSVP">setting theme for calcutta wala winter</Field>
        </div>
        <Field web={web} label="WHERE">xoxo, terra notes</Field>
      </div>
    </Screen>
  );
}

// the phone's articles: every card pegged on one wire you swipe sideways (as on web), as tall as the screen allows.
// ?by=<writer>: that writer's pieces first, taped (lib/byWriter.js).
function PhoneLine({ room }) {
  const line = useRef(null);
  usePauseOffscreen(line); // the swinging cards hold still once scrolled away
  const { by, isMine, list } = useByWriter();
  const H = Math.min(room, 700), card = H - 194, W = 236, step = W + 24, width = 20 + list.length * step;
  const at = (i) => 20 + i * step + W / 2;
  // one smooth wave: flat at every peg (y 14) and at every dip between two (y 23)
  const flow = (x0, y0, x1, y1) => `C${(x0 + x1) / 2} ${y0} ${(x0 + x1) / 2} ${y1} ${x1} ${y1}`;
  const wire = `M0 23 ${list.map((_, i) => `${flow(i ? at(i) - step / 2 : 0, 23, at(i), 14)} ${flow(at(i), 14, i < list.length - 1 ? at(i) + step / 2 : width, 23)}`).join(' ')}`;
  return (
    <div id="articles" ref={line} style={{ height: `${room}px`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <Head style={{ paddingTop: "10px" }}>articles and <em>adda</em></Head>
      <div className="art-scroller" role="region" tabIndex={0} aria-label="All write-ups, swipe sideways" style={{ height: `${card + 74}px`, marginTop: "12px", overflowX: "auto", overflowY: "hidden", scrollbarWidth: "none", cursor: "auto" }}>
        <div style={{ position: "relative", width: `${width}px`, height: "100%" }}>
          <svg aria-hidden="true" width={width} height="34" style={{ position: "absolute", left: "0", top: "0" }}><path d={wire} fill="none" strokeWidth="1.6" style={{ stroke: "var(--string)" }} /></svg>
          {list.map((a, i) => (
            <div key={a.slug} className="sway" style={{ position: "absolute", left: `${20 + i * step}px`, top: "14px", width: `${W}px`, height: `${card + 30}px`, "--a": ".45deg", "--d": `${5.2 + (i % 3) * 0.5}s`, animationDelay: `${-1.3 * i}s` }}>
              <span aria-hidden="true" style={{ position: "absolute", left: `${W / 2 - 0.7}px`, top: "0", width: "1.4px", height: "32px", background: "var(--string)" }} />
              <ArticleCard article={a} mark={isMine(a) ? by : undefined} className="card" style={{ position: "absolute", left: "0", top: "30px", width: `${W}px`, height: `${card}px`, transform: `rotate(${[-0.8, 0.7, -0.5][i % 3]}deg)` }} imgH={`${Math.round(card * (card > 460 ? 0.62 : 0.56))}px`} titleSize="25px" dekSize="20px" />
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: "10px", textAlign: "center", fontFamily: FONT.mono, fontSize: "10.5px", letterSpacing: "1.4px" }}>{`${String(list.length).padStart(2, '0')} WRITE-UPS · SWIPE →`}</div>
    </div>
  );
}

export default function WinterHome() {
  const web = useIsWeb(), room = useRoom(web);
  const edition = useEdition();
  const [photo, setPhoto] = useState(null); // index open in the photo viewer
  const [shownPhoto, photoLeaving] = usePresence(photo, 180);
  const page = useRef(null);
  const ready = useReady([art(web ? 'skyline' : 'skyline-phone'), art('moon'), art('cover-art')]);
  const opening = useOpening(ready), { on } = opening;
  useEffect(() => { document.title = homeTitle(edition); }, [edition]);
  usePauseEach(page, '.dz,.fl1,.fl2,.fl3,.fl4,.fl5,.fl6,.fk1,.fk2,.fk3,.fk4,.spark,.bulb,.buddy-bob'); // loops hold still once scrolled away
  const team = teamHeight(edition, web, room), fit = { web, room };
  const more = web ? 0 : Math.max(0, Math.min(180, room - 612)); // a tall phone's extra height, shared out inside the sections

  const body = (
    <div id="top" ref={page} className={web ? 'winter' : 'winter page-home'} style={{ "--more": `${more}px`, position: "relative", width: `${web ? 1440 : 390}px`, margin: "0 auto", overflow: "clip", background: "var(--page)", fontFamily: FONT.body, color: "var(--ink)" }}>
      {web ? <WebHeader /> : <PhoneHeader current="home" />}
      {!on && (web ? <WebBuddy /> : <PhoneBuddy at={{ left: BUDDY - 13, top: 64 + room - rowUp(room) - 52 - 30 }} />)}
      {!on && <EditionPills web={web} />}

      <Hero web={web} room={room} number={edition.number} opening={opening} ready={ready} />
      <NewYearConfetti web={web} ready={ready && opening.step === 'done'} colors={[...Object.values(edition.teams).map((t) => t.color), "var(--card)", "var(--yellow)"]} />
      <div inert={on}>
      <Essentials web={web} room={room} more={more} />

      {/* on web the heading sits over the wire, and the "Articles" card's string runs up to the edge of the paper above */}
      {edition.articles.length > 0 && (web ? (
        <Screen {...fit} h={610}>
          <Head web style={{ position: "absolute", left: "0", right: "0", top: "18px" }}>articles and <em>adda</em></Head>
          <span aria-hidden="true" style={{ position: "absolute", left: "194.3px", top: "calc(-1 * var(--lead))", width: "1.4px", height: "calc(var(--lead) + 12px)", background: "var(--string)" }} />
          <Slice from={420} h={610}><WebArticleLine /></Slice>
        </Screen>
      ) : <PhoneLine room={room} />)}
      <Screen {...fit} h={web ? 620 : 612 + more} lead={web ? 10 : 6}><Slice from={web ? 1080 : 1184} h={web ? 620 : 612 + more}><PhotoWallSection web={web} onOpen={setPhoto} /></Slice></Screen>
      <Screen {...fit} h={team}><Slice from={web ? 2570 : 2470} h={team}><Team web={web} room={room} /></Slice></Screen>

      <Screen {...fit} h={web ? 564 : 596 + more} lead={web ? 60 : 54 + Math.round(more * 0.2)} id="workout">
        <Head web={web} style={{ position: "absolute", left: "0", right: "0", top: web ? "12px" : `${6 + more * 0.12}px` }}>mind <em>workout</em></Head>
        <Slice from={web ? 1850 : 1776 - Math.round(more * 0.2)} h={web ? 564 : 596 + more}><WordsGameSection web={web} /></Slice>
      </Screen>
      <Screen {...fit} h={web ? 372 : 540} max={web ? 1.14 : 1} label="Games">
        <div style={{ height: "100%", display: "flex", flexDirection: web ? "row" : "column", alignItems: "center", justifyContent: "center", gap: web ? "44px" : "32px" }}>
          <GameCard web={web} style={web ? { height: "313px", display: "flex", flexDirection: "column", justifyContent: "space-between" } : undefined} />
          <EditionsCard web={web} />
        </div>
      </Screen>
      </div>
    </div>
  );

  return (
    <>
      {web ? <div className="web">{body}</div> : body}
      {shownPhoto != null && <PhotoViewer web={web} start={shownPhoto} closing={photoLeaving} onClose={() => setPhoto(null)} />}
    </>
  );
}
