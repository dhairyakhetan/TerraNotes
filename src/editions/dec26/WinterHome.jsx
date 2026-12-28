// December 2026's home page, "a Calcutta winter" (src/editions/pages.js OWN_PAGES: both layouts use this one page),
// from the design team's mockup, in white, blue and silver. Top to bottom: the night hero (the "terranotes" masthead,
// "now trending", the magazine cover, the countdown to 2027), "Just some winter essentials",
// "articles and adda" (the article line and the photo wall), "team meet" and "mind workout" (the words game
// and Buddy's games). Its own sections flow down the page; the shared ones (and dec26/Team.jsx) are placed at fixed
// coordinates on the usual home artboard, so each sits in a <Slice> that moves its coordinates to here.
// Words and pictures: winter.js. Art: public/editions/dec26/winter/. Loops and hover: look.css (class "winter").
import { useEffect, useRef, useState } from 'react';
import WebHeader from '../../web/WebHeader.jsx';
import WebArticleLine from '../../web/WebArticleLine.jsx';
import PhoneHeader from '../../phone/PhoneHeader.jsx';
import PhoneHangingArticles, { hangExtra } from '../../phone/PhoneHangingArticles.jsx';
import PhotoWallSection from '../../shared/PhotoWallSection.jsx';
import PhotoViewer from '../../shared/PhotoViewer.jsx';
import WordsGameSection from '../../shared/WordsGameSection.jsx';
import TeamSection, { teamHeight } from '../../shared/TeamSection.jsx';
import GameCard from '../../shared/GameCard.jsx';
import { EditionsCard, EditionPills } from '../../shared/InsideAQ.jsx';
import { WebBuddy, PhoneBuddy } from '../../shared/buddy/Buddy.jsx';
import { homeTitle, useEdition } from '../../lib/edition.js';
import { useIsWeb } from '../../lib/layoutMode.js';
import { usePauseEach, usePauseOffscreen } from '../../lib/pauseOffscreen.js';
import { usePresence } from '../../lib/usePresence.js';
import { byId } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { withBase } from '../../lib/base.js';
import { FONT } from '../../styles/fonts.js';
import CountdownTag from './Countdown.jsx';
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

// a section's heading, lowercase and bold as the design writes them
const Head = ({ web, children, light, style }) => (
  <h2 style={{ margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "64px" : "34px", lineHeight: "1", letterSpacing: web ? "-1.5px" : "-0.8px", color: light ? "var(--card)" : "var(--ink)", ...style }}>{children}</h2>
);

// a piece placed at `from` px down the usual home artboard, shown here in a box `h` tall
const Slice = ({ from, h, children, clip, style }) => (
  <div style={{ position: "relative", height: `${h}px`, ...(clip && { overflow: "clip" }), ...style }}>
    <div style={{ position: "absolute", left: "0", top: `${-from}px`, width: "100%", height: "0" }}>{children}</div>
  </div>
);

// the magazine cover: the design's artwork under its masthead, barcode and cross, the note underneath
function Cover({ web, number }) {
  const s = web ? 1 : 0.86, px = (n) => `${Math.round(n * s)}px`;
  const big = { display: "block", fontFamily: FONT.head, color: "var(--card)", whiteSpace: "nowrap", transformOrigin: "0 0", textTransform: "uppercase" };
  return (
    <div style={{ width: px(340), boxSizing: "border-box", padding: `${px(22)} ${px(26)}`, borderRadius: px(30), background: "var(--card)", boxShadow: "0 18px 48px rgba(0,0,0,.55)", color: "var(--ink)", textAlign: "center" }}>
      <div style={{ position: "relative", height: px(318), borderRadius: px(22), overflow: "hidden", background: "var(--ink)", textAlign: "left" }}>
        <img src={art('cover-art')} alt="" width="560" height="348" style={{ position: "absolute", left: "0", top: px(92), width: "100%", height: px(176), objectFit: "cover" }} />
        <span style={{ ...big, position: "absolute", left: px(12), top: px(14), fontSize: px(30), letterSpacing: "-1.5px", transform: "scaleX(.82)" }}>TerraNotes</span>
        <span style={{ position: "absolute", right: px(12), top: px(16), fontFamily: FONT.mono, fontSize: px(9), lineHeight: "1.4", letterSpacing: "1px", textAlign: "right", textTransform: "uppercase", color: "var(--mutedDark)" }}>December<br />2026</span>
        <span style={{ ...big, position: "absolute", left: px(12), top: px(50), fontSize: px(58), lineHeight: "1", letterSpacing: "-3px", transform: "scaleX(.76)", textShadow: "0 2px 10px rgba(10,22,48,.55)" }}>Edition {number}</span>
        <div aria-hidden="true" style={{ position: "absolute", left: px(12), bottom: px(6), width: px(108), height: px(44), background: "repeating-linear-gradient(90deg,var(--ink) 0 2px,var(--card) 2px 4px,var(--ink) 4px 7px,var(--card) 7px 8px,var(--ink) 8px 9px,var(--card) 9px 12px)", border: `${px(4)} solid var(--card)` }} />
        <div style={{ position: "absolute", left: px(136), bottom: px(11), fontFamily: FONT.head, fontSize: px(12), lineHeight: "1.15", letterSpacing: "-0.5px", color: "var(--card)" }}>{COVER.line[0]}<br />{COVER.line[1]}</div>
        <div aria-hidden="true" style={{ position: "absolute", right: px(24), bottom: px(8), width: px(4), height: px(100), background: "var(--card)" }} />
        <div aria-hidden="true" style={{ position: "absolute", right: px(8), bottom: px(74), width: px(36), height: px(4), background: "var(--card)" }} />
      </div>
      <p style={{ margin: `${px(14)} 0 0`, fontFamily: FONT.body, fontWeight: "600", fontSize: px(14), lineHeight: "1.2", letterSpacing: "0.2px" }}>{COVER.blurb}</p>
      <p style={{ margin: `${px(12)} 0 0`, fontFamily: FONT.body, fontWeight: "600", fontSize: px(13), lineHeight: "1.2", letterSpacing: "0.8px" }}>{COVER.signoff[0]}<br />{COVER.signoff[1]}</p>
    </div>
  );
}

function Hero({ web, number }) {
  const list = (
    <nav aria-label="Now trending" style={{ fontFamily: FONT.body, fontWeight: "600", letterSpacing: "1px", color: "var(--card)", textShadow: "0 1px 8px rgba(0,0,0,.9)" }}>
      <div style={{ fontSize: web ? "30px" : "24px" }}>now trending</div>
      <ul style={{ margin: "6px 0 0", padding: "0 0 0 24px" }}>
        {TRENDING.map(([id, t]) => (
          <li key={id} style={{ fontSize: web ? "24px" : "20px" }}>
            <a className="winter-link" href={`#${id}`} onClick={go(id)} style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "var(--card)", textDecoration: "none" }}>{t}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
  const more = (
    <a className={`winter-more ${web ? 'btn' : 'press'}`} href="#essentials" onClick={go('essentials')} style={{ "--c": "var(--red)", display: "inline-flex", alignItems: "center", gap: "18px", minHeight: "52px", padding: "0 10px 0 28px", borderRadius: "999px", background: "var(--card)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--red)", fontFamily: FONT.body, fontWeight: "600", fontSize: "18px", letterSpacing: "1.5px", color: "var(--ink)", textDecoration: "none" }}>
      READ MORE<span aria-hidden="true" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "var(--ink)", color: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center" }}>↓</span>
    </a>
  );
  // the countdown tag is placed absolutely (Countdown.jsx), so it gets a box of its own size
  // web: its thread comes down from the hero's top edge (226px above); phone: it hangs from the bridge's cable
  const countdown = <div style={{ position: "relative", width: "208px", height: "230px", flexShrink: "0" }}><CountdownTag web string={web ? 270 : 15} style={{ left: "0", top: web ? "-226px" : "29px" }} /></div>;
  return (
    <section aria-label="Cover" style={{ position: "relative", overflow: "hidden", background: "var(--ink)", padding: web ? "26px 0 56px" : "18px 0 0" }}>
      <img src={art('skyline')} alt="" width="1600" height="1000" fetchPriority="high" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: web ? "100%" : "560px", objectFit: "cover", objectPosition: "50% 100%", ...(!web && { maskImage: "linear-gradient(transparent,black 45%)", WebkitMaskImage: "linear-gradient(transparent,black 45%)" }) }} />
      <h1 style={{ position: "relative", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "168px" : "70px", lineHeight: "1.05", letterSpacing: web ? "-3px" : "-1.5px", color: "var(--card)", textShadow: GLOW }}>terranotes</h1>
      {web ? (
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 340px 1fr", alignItems: "start", marginTop: "14px" }}>
          <div style={{ padding: "46px 0 0 72px" }}>{list}</div>
          <Cover web number={number} />
          <div style={{ display: "flex", justifyContent: "center" }}>{countdown}</div>
          <div style={{ gridColumn: "2", display: "flex", justifyContent: "center", marginTop: "40px" }}>{more}</div>
        </div>
      ) : (
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: "26px", marginTop: "16px", paddingBottom: "48px" }}>
          <Cover number={number} />
          {more}
          <div style={{ alignSelf: "stretch", padding: "0 24px" }}>{list}</div>
          {countdown}
        </div>
      )}
      <Sparkle s={web ? 62 : 34} style={{ right: web ? "96px" : "48px", bottom: web ? "56px" : "30px" }} />
      <Sparkle s={web ? 62 : 34} delay={-0.9} style={{ right: web ? "40px" : "16px", bottom: web ? "56px" : "30px" }} />
      <Sparkle s={web ? 46 : 26} delay={-1.7} style={{ right: web ? "76px" : "36px", bottom: web ? "104px" : "56px" }} />
    </section>
  );
}

// the form under the essentials: the design's three filled-in fields
const Field = ({ web, label, children, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: web ? "34px" : "12px", minHeight: web ? "45px" : "52px", padding: web ? "0 12px" : "4px 10px", ...style }}>
    <span style={{ flexShrink: "0", width: web ? "136px" : "78px", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "11px" : "9.5px", letterSpacing: "0.4px", color: "var(--muted)" }}>{label}</span>
    <span style={{ fontFamily: FONT.hand, fontSize: web ? "31px" : "23px", lineHeight: "1", color: "var(--ink)" }}>{children}</span>
  </div>
);

function Essentials({ web }) {
  const line = "1.5px solid var(--string)";
  return (
    <section id="essentials" aria-label="Winter essentials" style={{ position: "relative", height: web ? "880px" : "986px", background: "repeating-linear-gradient(180deg,var(--page),var(--cream) 33.34%)" }}>
      <p style={{ position: "absolute", left: "0", right: "0", top: web ? "32px" : "26px", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "27px" : "19px", lineHeight: "0.95", letterSpacing: "-0.6px", color: "var(--muted)" }}>WE DONT RECOMMEND<br />MUCH BUT..</p>
      <h2 style={{ position: "absolute", left: "0", right: "0", top: web ? "326px" : "82px", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "500", fontSize: web ? "82px" : "52px", lineHeight: "0.82", letterSpacing: web ? "-5px" : "-3px", color: "var(--dek)" }}>JUST SOME<br />WINTER<br />ESSENTIALS</h2>
      {ESSENTIALS.map((e) => {
        const [left, top, width] = web ? e.web : e.phone;
        return (
          <img key={e.file} className="winter-item" src={art(e.file)} alt={e.alt} loading="lazy" decoding="async" style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${width}px`, height: "auto", rotate: `${e.tilt}deg`, filter: "drop-shadow(0 6px 8px rgba(15,33,66,.2))" }} />
        );
      })}
      <div style={{ position: "absolute", left: web ? "71px" : "14px", right: web ? "71px" : "14px", bottom: web ? "42px" : "26px", border: line }}>
        <div style={{ display: "grid", gridTemplateColumns: web ? "1fr 1fr" : "1fr", borderBottom: line }}>
          <Field web={web} label="SO HOW DO WE KNOW" style={{ borderRight: web ? line : "0", borderBottom: web ? "0" : line }}>Oh, we know</Field>
          <Field web={web} label="RSVP">setting theme for calcutta wala winter</Field>
        </div>
        <Field web={web} label="WHERE">xoxo, terra notes</Field>
      </div>
    </section>
  );
}

// the phone's hanging article cards (they keep the usual home's page coordinates)
function PhoneLine({ articles }) {
  const hangers = useRef(null);
  usePauseOffscreen(hangers); // the swinging cards hold still once scrolled away
  const end = 1190 + hangExtra(articles); // where they end on the usual artboard (+ 70)
  return (
    <div style={{ position: "relative" }}>
    {/* the wire the first two strings are tied to, crossing them (95 and 284px along) where the slice starts */}
    <svg aria-hidden="true" width="390" height="14" style={{ position: "absolute", left: "0", top: "-7px", overflow: "visible" }}><path d="M0 0 Q195 18 390 0" fill="none" strokeWidth="1.5" style={{ stroke: "var(--string)" }} /></svg>
    <Slice from={312} h={end - 342} clip>
      <div id="articles" aria-hidden="true" style={{ position: "absolute", left: "0", top: "312px", width: "1px", height: "1px", scrollMarginTop: "110px" }} />
      <div ref={hangers} className="winter-line" style={{ position: "absolute", left: "0", top: "0", width: "390px", height: `${end - 90}px`, pointerEvents: "none" }}><PhoneHangingArticles /></div>
    </Slice>
    </div>
  );
}

export default function WinterHome() {
  const web = useIsWeb();
  const edition = useEdition();
  const [photo, setPhoto] = useState(null); // index open in the photo viewer
  const [shownPhoto, photoLeaving] = usePresence(photo, 180);
  const page = useRef(null);
  useEffect(() => { document.title = homeTitle(edition); }, [edition]);
  usePauseEach(page, '.dz,.fl1,.fl2,.fl3,.fl4,.fl5,.fl6,.fk1,.fk2,.fk3,.fk4,.spark,.bulb,.buddy-bob'); // loops hold still once scrolled away

  const body = (
    <div id="top" ref={page} className={web ? 'winter' : 'winter page-home'} style={{ position: "relative", width: `${web ? 1440 : 390}px`, margin: "0 auto", overflow: "clip", background: "var(--page)", fontFamily: FONT.body, color: "var(--ink)" }}>
      {web ? <WebHeader /> : <PhoneHeader current="home" />}
      {web ? <WebBuddy /> : <PhoneBuddy at={{ left: 330, top: 190 }} />}
      <EditionPills web={web} />

      <Hero web={web} number={edition.number} />
      <Essentials web={web} />

      {/* on web the "Articles" card's string runs up past the heading to the edge of the paper above */}
      <div style={{ position: "relative", padding: web ? "80px 0 24px" : "48px 0 28px" }}>
        {web && <span aria-hidden="true" style={{ position: "absolute", left: "194.3px", top: "0", bottom: "-12px", width: "1.4px", background: "var(--string)" }} />}
        <Head web={web}>articles and adda</Head>
      </div>
      {edition.articles.length > 0 && (web ? <Slice from={420} h={660} clip><WebArticleLine /></Slice> : <PhoneLine articles={edition.articles} />)}
      <Slice from={web ? 1090 : 1190} h={web ? 760 : 600} style={{ marginTop: web ? "40px" : "0" }}><PhotoWallSection web={web} onOpen={setPhoto} /></Slice>

      <Slice from={web ? 2570 : 2470} h={teamHeight(edition, web ? 'web' : 'phone')} style={{ marginTop: web ? "40px" : "24px" }}><TeamSection web={web} /></Slice>

      <div id="workout"><Head web={web} style={{ padding: web ? "40px 0 8px" : "24px 0 0" }}>mind workout</Head></div>
      <Slice from={web ? 1910 : 1830} h={web ? 560 : 650}><WordsGameSection web={web} /></Slice>
      <section aria-label="Games" style={{ display: "flex", flexDirection: web ? "row" : "column", alignItems: web ? "stretch" : "center", justifyContent: "center", gap: web ? "44px" : "36px", padding: web ? "0 0 88px" : "0 0 56px" }}>
        <GameCard web={web} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }} />
        <EditionsCard web={web} />
      </section>
    </div>
  );

  return (
    <>
      {web ? <div className="web">{body}</div> : body}
      {shownPhoto != null && <PhotoViewer web={web} start={shownPhoto} closing={photoLeaving} onClose={() => setPhoto(null)} />}
    </>
  );
}
