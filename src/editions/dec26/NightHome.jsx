// December 2026's home page, Christmas and the new year (src/editions/pages.js OWN_PAGES: both layouts use this one page).
// The issue reads as one winter night, dusk to the first minute of 2027, each section stamped with its hour: the sky
// (Sky.jsx: stars, a moon you can throw, the rooftops, Christmas lights, a tree, snow) with the masthead, a countdown to
// 2027 (Countdown.jsx) and tonight's contents; 19:00 the articles
// (Articles.jsx); 21:00 the photo wall as frosted windows (Windows.jsx); 22:30 the words game (Words.jsx); 23:30 the
// team as credits (Credits.jsx); 00:00 midnight: the big countdown, then (once it's 2027) the year rolling over, with
// Buddy's games and the editions. Everything
// flows top to bottom inside the fixed artboard (web 1440, phone 390) like every page here; `web` picks the sizes.
// Colours and fonts are the look's (look.js) as CSS variables; type, headings, pills and the pop-up are in kit.jsx;
// loops and hover states in night.css (class "night"; loops also carry "dz").
import { useEffect, useRef } from 'react';
import WebHeader from '../../web/WebHeader.jsx';
import PhoneHeader from '../../phone/PhoneHeader.jsx';
import { WebBuddy, PhoneBuddy } from '../../shared/buddy/Buddy.jsx';
import GameCard from '../../shared/GameCard.jsx';
import { EditionsCard, EditionPills } from '../../shared/InsideAQ.jsx';
import { homeTitle, useEdition } from '../../lib/edition.js';
import { useIsWeb } from '../../lib/layoutMode.js';
import { byId } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { usePauseEach } from '../../lib/pauseOffscreen.js';
import { editionName } from '../../data/editions.js';
import Sky from './Sky.jsx';
import Articles from './Articles.jsx';
import Windows from './Windows.jsx';
import Words from './Words.jsx';
import Credits from './Credits.jsx';
import Countdown from './Countdown.jsx';
import { F, MONO, HAIR, Heading, display, pill } from './kit.jsx';

// tonight's contents: the hour each section is stamped with
const TONIGHT = [['19:00', 'articles', 'Reading after dark'], ['21:00', 'photos', 'Windows'], ['22:30', 'words', 'Words for the dark'], ['23:30', 'members', 'Credits'], ['00:00', 'games', 'Midnight']];
const go = (id) => (e) => { e.preventDefault(); byId(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };

// "2026" whose last digit rolls over to 7 the first time it scrolls into view (night.css .night-roll)
function Year({ web }) {
  const el = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.current?.classList.add('night-rolled'); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(el.current);
    return () => io.disconnect();
  }, []);
  return (
    <p ref={el} aria-label="2026 becomes 2027" style={{ ...display(web ? 240 : 112), display: "flex", fontVariantNumeric: "lining-nums tabular-nums" }}>
      <span aria-hidden="true">202</span>
      <span aria-hidden="true" className="night-roll" style={{ display: "inline-block", height: "0.95em", overflow: "hidden" }}><span style={{ display: "flex", flexDirection: "column" }}><span>6</span><span style={{ color: "var(--yellow)" }}>7</span></span></span>
    </p>
  );
}

export default function NightHome() {
  const web = useIsWeb();
  const edition = useEdition();
  const page = useRef(null);
  useEffect(() => { document.title = homeTitle(edition); }, [edition]);
  usePauseEach(page, '.dz'); // the twinkling stars hold still once scrolled away

  const W = web ? 1440 : 390, HERO = web ? 860 : 1000;
  const body = (
    <div id="top" ref={page} className="night" style={{ position: "relative", width: `${W}px`, margin: "0 auto", overflow: "clip", background: "var(--page)", color: "var(--ink)", fontFamily: F.body }}>
      {web ? <WebHeader /> : <PhoneHeader current="home" />}
      {web ? <WebBuddy /> : <PhoneBuddy at={{ left: 330, top: 138 }} />}
      <EditionPills web={web} />

      {/* ---- dusk: the sky, the masthead, tonight's contents ---- */}
      <section aria-label={`${editionName(edition.number)}, ${edition.month}`} style={{ position: "relative", height: `${HERO}px` }}>
        <Sky web={web} w={W} h={HERO} />
        <div style={{ position: "absolute", left: web ? "120px" : "24px", right: web ? "auto" : "24px", top: web ? "176px" : "196px", width: web ? "760px" : "auto", display: "flex", flexDirection: "column", gap: web ? "24px" : "16px", pointerEvents: "none" }}>
          <span style={{ ...MONO, fontSize: web ? "13px" : "12px", color: "var(--yellow)" }}>{editionName(edition.number)} · {edition.month}</span>
          <h1 style={display(web ? 184 : 80)}>TerraNotes</h1>
          <span style={{ fontFamily: F.hand, fontSize: web ? "40px" : "26px", lineHeight: "1.1", color: "var(--hand)" }}>merry Christmas, and see you in 2027</span>
          <p style={{ margin: "0", fontSize: web ? "19px" : "16px", lineHeight: "1.55", color: "var(--dek)", maxWidth: "34rem" }}>{edition.intro}</p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", pointerEvents: "auto" }}>
            <a href="#articles" onClick={go('articles')} className="night-tap" style={pill(true, web)}>Start reading</a>
            <a href="#words" onClick={go('words')} className="night-tap" style={pill(false, web)}>Play a word game</a>
          </div>
          <a href="#games" onClick={go('games')} style={{ pointerEvents: "auto", color: "inherit", textDecoration: "none", marginTop: web ? "8px" : "4px" }}><Countdown web={web} /></a>
        </div>
        <nav aria-label="Tonight" style={{ position: "absolute", right: web ? "120px" : "24px", left: web ? "auto" : "24px", top: web ? "auto" : "620px", bottom: web ? "200px" : "auto", width: web ? "360px" : "auto", background: web ? "color-mix(in srgb, var(--page) 70%, transparent)" : "transparent", backdropFilter: web ? "blur(12px)" : undefined, borderRadius: "16px", padding: web ? "16px 20px" : "0" }}>
          <span style={{ ...MONO, color: "var(--muted)", display: "block", paddingBottom: "8px" }}>Tonight</span>
          <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
            {TONIGHT.map(([t, id, label]) => (
              <li key={id} style={{ borderTop: HAIR }}>
                <a href={`#${id}`} onClick={go(id)} className="night-row" style={{ display: "grid", gridTemplateColumns: "56px minmax(0, 1fr) 16px", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 8px", margin: "0 -8px", borderRadius: "8px", color: "var(--ink)", textDecoration: "none" }}>
                  <span style={{ ...MONO, color: "var(--yellow)" }}>{t}</span>
                  <span style={{ fontFamily: F.serif, fontWeight: "500", fontSize: "22px" }}>{label}</span>
                  <span className="night-go" aria-hidden="true" style={{ color: "var(--muted)" }}>→</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      <Articles web={web} articles={edition.articles} tags={edition.tags} />
      <Windows web={web} />
      <Words web={web} />
      <Credits web={web} />

      {/* ---- midnight: the year rolls over; Buddy's games and (inside AQ's website) the editions ---- */}
      <section id="games" aria-labelledby="games-title" style={{ scrollMarginTop: "var(--nav-h, 0px)", padding: web ? "96px 120px 120px" : "48px 24px 72px" }}>
        <Heading id="games" time="00:00" title="Midnight" note="The countdown to 2027, India time. Happy new year from all of us; Buddy’s games are open all night." web={web} />
        <Countdown web={web} big after={<Year web={web} />} />
        <div className="night-shared" style={{ display: "flex", flexDirection: web ? "row" : "column", alignItems: web ? "stretch" : "center", gap: web ? "48px" : "36px", marginTop: web ? "56px" : "36px" }}>
          <GameCard web={web} />
          <EditionsCard web={web} />
        </div>
      </section>

      {/* ---- first light ---- */}
      <footer style={{ position: "relative", padding: web ? "120px 120px 40px" : "72px 24px 32px", background: "linear-gradient(to bottom, var(--page), color-mix(in srgb, var(--yellow) 14%, var(--page)))", display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap", ...MONO, color: "var(--muted)" }}>
        <span>TerraNotes · Aquaterra</span>
        <span>{editionName(edition.number)} · {edition.month} · first light</span>
      </footer>
    </div>
  );
  return web ? <div className="web">{body}</div> : body;
}
