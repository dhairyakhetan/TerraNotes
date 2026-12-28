// December 2026's home page, "a Calcutta winter" (src/editions/pages.js OWN_PAGES: both layouts use this one page),
// from the design team's mockup, in white, blue and silver. Top to bottom: the night hero (the "terranotes" masthead,
// "now trending", the magazine cover, the countdown to 2027), "Just some winter essentials", "billboard of the szn",
// "cooked up", "articles and adda" (the article line and the photo wall), "team meet" and "mind workout" (the words game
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
import ImageSlot from '../../shared/ImageSlot.jsx';
import { EditionsCard, EditionPills } from '../../shared/InsideAQ.jsx';
import { WebBuddy, PhoneBuddy } from '../../shared/buddy/Buddy.jsx';
import { homeTitle, useEdition } from '../../lib/edition.js';
import { useIsWeb } from '../../lib/layoutMode.js';
import { usePauseEach, usePauseOffscreen } from '../../lib/pauseOffscreen.js';
import { usePresence } from '../../lib/usePresence.js';
import { useReveal } from '../../lib/reveal.js';
import { byId } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { withBase } from '../../lib/base.js';
import { FONT } from '../../styles/fonts.js';
import CountdownTag from './Countdown.jsx';
import { Flake } from './festive/Ornaments.jsx';
import { BILLBOARD, COOKED, COVER, ESSENTIALS, TRENDING } from './winter.js';

const art = (file) => withBase(`/editions/dec26/winter/${file}.webp`);
const go = (id) => (e) => { e.preventDefault(); byId(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };
const gap = (web) => ({ scrollMarginTop: web ? '80px' : '64px' }); // a section scrolled to stops under the sticky header
const GLOW = '0 0 8px rgba(190,224,247,.9), 0 0 28px rgba(74,144,226,.75)';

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
        <span style={{ ...big, position: "absolute", left: px(2), top: px(14), fontSize: px(30), letterSpacing: "-1.5px", transform: "scaleX(.82)" }}>TerraNotes</span>
        <span style={{ position: "absolute", right: px(12), top: px(16), fontFamily: FONT.mono, fontSize: px(9), lineHeight: "1.4", letterSpacing: "1px", textAlign: "right", textTransform: "uppercase", color: "var(--mutedDark)" }}>December<br />2026</span>
        <span style={{ ...big, position: "absolute", left: px(2), top: px(50), fontSize: px(61), lineHeight: "1", letterSpacing: "-3px", transform: "scaleX(.76)", textShadow: "0 2px 10px rgba(10,22,48,.55)" }}>Edition {number}</span>
        <div aria-hidden="true" style={{ position: "absolute", left: px(10), bottom: px(6), width: px(122), height: px(44), background: "repeating-linear-gradient(90deg,var(--ink) 0 2px,var(--card) 2px 4px,var(--ink) 4px 7px,var(--card) 7px 8px,var(--ink) 8px 9px,var(--card) 9px 12px)", border: `${px(4)} solid var(--card)` }} />
        <div style={{ position: "absolute", left: px(140), bottom: px(9), fontFamily: FONT.head, fontSize: px(12), lineHeight: "1.15", letterSpacing: "-0.5px", color: "var(--card)" }}>{COVER.line[0]}<br />{COVER.line[1]}</div>
        <div aria-hidden="true" style={{ position: "absolute", right: px(22), bottom: px(4), width: px(5), height: px(100), background: "var(--card)" }} />
        <div aria-hidden="true" style={{ position: "absolute", right: px(4), bottom: px(70), width: px(41), height: px(5), background: "var(--card)" }} />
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
    <a className={`winter-more ${web ? 'btn' : 'press'}`} href="#essentials" onClick={go('essentials')} style={{ "--c": "var(--string)", display: "inline-flex", alignItems: "center", gap: "18px", minHeight: "52px", padding: "0 10px 0 28px", borderRadius: "999px", background: "linear-gradient(180deg,var(--card),var(--mutedDark))", border: "2px solid var(--string)", boxShadow: "0 4px 0 var(--string)", fontFamily: FONT.body, fontWeight: "600", fontSize: "18px", letterSpacing: "1.5px", color: "var(--ink)", textDecoration: "none" }}>
      READ MORE<span aria-hidden="true" style={{ width: "34px", height: "34px", borderRadius: "50%", background: "var(--ink)", color: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center" }}>↓</span>
    </a>
  );
  // the countdown tag is placed absolutely (Countdown.jsx), so it gets a box of its own size
  const countdown = <div style={{ position: "relative", width: "208px", height: "230px", flexShrink: "0" }}><CountdownTag web style={{ left: "0", top: "0" }} /></div>;
  return (
    <section aria-label="Cover" style={{ position: "relative", overflow: "hidden", background: "var(--ink)", padding: web ? "26px 0 56px" : "18px 0 0" }}>
      <img src={art('skyline')} alt="" width="1600" height="1000" fetchPriority="high" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: web ? "100%" : "560px", objectFit: "cover", objectPosition: "50% 100%", ...(!web && { maskImage: "linear-gradient(transparent,black 45%)", WebkitMaskImage: "linear-gradient(transparent,black 45%)" }) }} />
      {(web ? [[110, 0, 16], [420, 4.4, 12], [700, 1.8, 14], [1010, 6.2, 18], [1330, 3.1, 14]] : [[30, 0, 12], [190, 3.6, 10], [350, 7.2, 12]]).map(([x, d, s]) => <Flake key={x} left={x} top={40} s={s} delay={d} />)}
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
    <span style={{ flexShrink: "0", width: web ? "120px" : "78px", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "11px" : "9.5px", letterSpacing: "0.4px", color: "var(--muted)" }}>{label}</span>
    <span style={{ fontFamily: FONT.hand, fontSize: web ? "31px" : "23px", lineHeight: "1", color: "var(--ink)" }}>{children}</span>
  </div>
);

function Essentials({ web }) {
  const box = useRef(null);
  useReveal(box);
  const line = "1.5px solid var(--string)";
  return (
    <section id="essentials" ref={box} aria-label="Winter essentials" style={{ ...gap(web), position: "relative", height: web ? "810px" : "950px", background: "var(--cream)", backgroundImage: "linear-gradient(180deg,transparent 23%,rgba(15,33,66,.06) 23.3%,rgba(255,255,255,.55) 23.6%,transparent 26%,transparent 65%,rgba(15,33,66,.06) 65.3%,rgba(255,255,255,.55) 65.6%,transparent 68%)" }}>
      <p style={{ position: "absolute", left: "0", right: "0", top: web ? "18px" : "26px", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "600", fontSize: web ? "27px" : "19px", lineHeight: "0.95", letterSpacing: "-0.6px", color: "var(--muted)" }}>WE DONT RECOMMEND<br />MUCH BUT..</p>
      <h2 style={{ position: "absolute", left: "0", right: "0", top: web ? "292px" : "82px", margin: "0", textAlign: "center", fontFamily: FONT.body, fontWeight: "500", fontSize: web ? "82px" : "52px", lineHeight: "0.82", letterSpacing: web ? "-5px" : "-3px", color: "var(--dek)" }}>JUST SOME<br />WINTER<br />ESSENTIALS</h2>
      {ESSENTIALS.map((e, i) => {
        const [left, top, width] = web ? e.web : e.phone;
        return (
          <div key={e.file} className="dz winter-float" style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${width}px`, animationDelay: `${-i * 0.9}s` }}>
            <img className="winter-item" src={art(e.file)} alt={e.alt} loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "auto", rotate: `${e.tilt}deg`, filter: "drop-shadow(0 10px 14px rgba(15,33,66,.22))" }} />
          </div>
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

// a roll-up banner: silver rail, its picture (an icy sky over snow until there is one), silver base on two feet
function Banner({ web, item }) {
  const rail = { display: "block", background: "linear-gradient(180deg,var(--card),var(--string))" };
  const w = web ? 270 : 166;
  return (
    <figure className="winter-item" style={{ width: `${w}px`, margin: "0" }}>
      <span style={{ ...rail, height: web ? "10px" : "7px", margin: "0 -3px", borderRadius: "3px" }} />
      <div style={{ position: "relative", height: web ? "590px" : "362px", overflow: "hidden", background: "linear-gradient(180deg,var(--mutedDark),var(--cream) 70%)", boxShadow: "0 16px 30px rgba(0,0,0,.4)" }}>
        {item.photo ? <img src={withBase(item.photo)} alt={item.title} loading="lazy" decoding="async" style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} /> : (
          <>
            <svg aria-hidden="true" viewBox="0 0 170 370" preserveAspectRatio="none" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%" }}>
              <path d="M30 118 a22 22 0 0 1 6 -43 a34 34 0 0 1 64 -6 a26 26 0 0 1 42 20 a15 15 0 0 1 -2 29 Z" style={{ fill: "var(--card)" }} />
              <path d="M0 290 Q50 252 100 280 T170 278 V370 H0 Z" style={{ fill: "var(--yellow)" }} />
              <path d="M0 318 Q60 288 118 314 T170 310 V370 H0 Z" style={{ fill: "var(--card)" }} />
            </svg>
            <figcaption style={{ position: "absolute", left: "0", right: "0", top: "46%", textAlign: "center", fontFamily: FONT.mono, fontSize: web ? "14px" : "12px", color: "var(--slotInk)" }}>{item.title}</figcaption>
          </>
        )}
      </div>
      <span style={{ ...rail, height: web ? "22px" : "15px", margin: "0 -6px", borderRadius: "4px", position: "relative" }} />
      {[1, 2].map((n) => <span key={n} aria-hidden="true" style={{ display: "inline-block", width: "14px", height: "10px", margin: n === 1 ? `0 0 0 ${w * 0.28}px` : `0 0 0 ${w * 0.34}px`, background: "var(--string)", verticalAlign: "top" }} />)}
    </figure>
  );
}

function Billboard({ web }) {
  const box = useRef(null);
  useReveal(box);
  const s = web ? 96 : 60; // a wall tile
  return (
    <section id="billboard" ref={box} aria-label="Billboard of the season" style={{ ...gap(web), position: "relative", overflow: "hidden", padding: web ? "34px 0 56px" : "26px 0 36px", backgroundColor: "var(--slotDark)", backgroundImage: `linear-gradient(135deg,rgba(255,255,255,.09),rgba(255,255,255,0) 45%,rgba(10,22,48,.35)),linear-gradient(var(--ruleDark) 2px,transparent 2px),linear-gradient(90deg,var(--ruleDark) 2px,transparent 2px)`, backgroundSize: `${s}px ${s}px,${s}px ${s}px,${s}px ${s}px` }}>
      <Head web={web} light style={{ fontSize: web ? "104px" : "38px", textShadow: GLOW }}>
        billboard of the <span style={{ fontFamily: FONT.serif, fontWeight: "400", whiteSpace: "nowrap" }}>SZN</span>
      </Head>
      <Sparkle s={web ? 56 : 26} style={{ right: web ? "70px" : "14px", top: web ? "66px" : "20px" }} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: web ? "62px" : "26px 22px", marginTop: web ? "40px" : "24px" }}>
        {BILLBOARD.map((item) => <Banner key={item.title} web={web} item={item} />)}
      </div>
    </section>
  );
}

function Cooked({ web }) {
  const box = useRef(null);
  useReveal(box);
  return (
    <section id="cooked" ref={box} aria-label="Cooked up" style={{ ...gap(web), position: "relative", padding: web ? "66px 0 30px" : "44px 0 20px" }}>
      <Head web={web}>cooked up</Head>
      <div style={{ display: "flex", flexDirection: web ? "row" : "column", alignItems: "center", justifyContent: "center", gap: web ? "56px" : "30px", marginTop: web ? "38px" : "24px" }}>
        {COOKED.map((c, i) => (
          <article key={c.title} className="winter-item" style={{ width: web ? "340px" : "300px", boxSizing: "border-box", padding: "14px", background: "var(--card)", border: "2px solid var(--ink)", boxShadow: "7px 7px 0 var(--string)", rotate: `${[-1.5, 1, -0.5][i % 3]}deg` }}>
            <ImageSlot src={c.photo && withBase(c.photo)} alt={c.title} box={{ height: web ? "210px" : "180px" }} />
            <h3 style={{ margin: "12px 0 0", fontFamily: FONT.head, fontWeight: "400", fontSize: "20px", textTransform: "uppercase" }}>{c.title}</h3>
            <p style={{ margin: "4px 0 0", fontFamily: FONT.hand, fontSize: "21px", lineHeight: "1.1", color: "var(--hand)" }}>{c.line}</p>
          </article>
        ))}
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
    <Slice from={312} h={end - 342} clip>
      <div id="articles" aria-hidden="true" style={{ position: "absolute", left: "0", top: "312px", width: "1px", height: "1px", scrollMarginTop: "124px" }} />
      <div ref={hangers} style={{ position: "absolute", left: "0", top: "0", width: "390px", height: `${end - 90}px`, pointerEvents: "none" }}><PhoneHangingArticles /></div>
    </Slice>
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
      <Billboard web={web} />
      <Cooked web={web} />

      <Head web={web} style={{ padding: web ? "60px 0 24px" : "38px 0 16px" }}>articles and adda</Head>
      {edition.articles.length > 0 && (web ? <Slice from={420} h={660} clip><WebArticleLine /></Slice> : <PhoneLine articles={edition.articles} />)}
      <Slice from={web ? 1090 : 1190} h={web ? 760 : 600}><PhotoWallSection web={web} onOpen={setPhoto} /></Slice>

      <Slice from={web ? 2570 : 2470} h={teamHeight(edition, web ? 'web' : 'phone')} style={{ marginTop: web ? "64px" : "40px" }}><TeamSection web={web} /></Slice>

      <div id="workout" style={gap(web)}><Head web={web} style={{ padding: web ? "40px 0 26px" : "28px 0 8px" }}>mind workout</Head></div>
      <Slice from={web ? 1910 : 1830} h={web ? 560 : 650}><WordsGameSection web={web} /></Slice>
      <section aria-label="Games" style={{ display: "flex", flexDirection: web ? "row" : "column", alignItems: web ? "stretch" : "center", justifyContent: "center", gap: web ? "44px" : "36px", padding: web ? "20px 0 80px" : "24px 0 56px" }}>
        <GameCard web={web} />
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
