// November's Articles section (FallHome.jsx), sized to fit one screen. Web: the featured piece as a big card on the left
// (cover, title, dek, the opening lines, "Read the article") and the rest as compact cards in a 2 × 2 grid beside it
// (cover thumbnail, tag and time, title, dek, byline). Phone: every piece as a compact row, the featured one first,
// edged in amber. Each card is a link to the article's own page; it lifts on hover (fall.css .fall-artcard).
import { Link } from '../../router.jsx';
import { articleLink } from '../../data/editions.js';
import { cardCover } from '../../shared/ArticleCard.jsx';
import SketchTape from './SketchTape.jsx';
import FallingLeaves from './Leaves.jsx';
import { C, F, Slot } from './kit.jsx';

const GLOW = 'radial-gradient(ellipse 70% 55% at 30% 20%, rgba(242,165,22,.13), rgba(242,165,22,0) 70%)';
const META = { fontFamily: F.ui, fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: C.brown };
const clamp = (lines) => ({ display: "-webkit-box", WebkitLineClamp: String(lines), WebkitBoxOrient: "vertical", overflow: "hidden" });
const label = (a) => `${a.title}${a.author ? `, by ${a.author}` : ''}: read the article`;
const cover = (a) => (a.cover ? cardCover(a.cover) : '');
const by = (a) => (a.author ? `By ${a.author}` : a.date);

// the featured piece, big (web)
function Feature({ a }) {
  const first = a.body.find((b) => typeof b === 'string') || '';
  return (
    <Link to={articleLink(a)} className="fall-artcard" aria-label={label(a)} style={{ gridRow: "span 2", display: "flex", flexDirection: "column", gap: "10px", background: C.cream, padding: "18px 18px 14px", boxSizing: "border-box", boxShadow: "0 18px 40px rgba(40,16,4,.35), 8px 8px 0 #f2a516", rotate: "-0.6deg", color: C.ink, textDecoration: "none", minWidth: "0" }}>
      <span style={{ display: "block", position: "relative" }}>
        <Slot src={cover(a)} label={a.cover ? a.alt : 'cover coming soon'} fill={C.sand} textColor={C.ink} style={{ aspectRatio: "4 / 3", boxShadow: "0 6px 14px rgba(61,48,47,.25)" }} />
        <SketchTape w={110} h={30} rot={-5} tone="kraft" style={{ top: "-16px", left: "50%", marginLeft: "-55px" }} />
      </span>
      <span style={{ ...META, display: "flex", justifyContent: "space-between", gap: "10px" }}><span>{a.tag}{a.featured ? ' · ★ featured' : ''}</span><span>{a.readTime ? `${a.readTime} min` : ''}</span></span>
      <span style={{ fontFamily: F.play, fontSize: "30px", fontWeight: "700", lineHeight: "1.1" }}>{a.title}</span>
      {a.dek && <span style={{ fontFamily: F.hand, fontSize: "21px", lineHeight: "1.15", color: C.rust }}>{a.dek}</span>}
      <span style={{ fontSize: "15px", lineHeight: "1.55", whiteSpace: "pre-line", ...clamp(3) }}>{first}</span>
      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto", minHeight: "40px" }}>
        <span style={{ ...META }}>{by(a)}</span>
        <span className="fall-artcard-go" style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: F.ui, fontWeight: "600", fontSize: "14px", color: C.brown }}>Read the article <span aria-hidden="true">→</span></span>
      </span>
    </Link>
  );
}

// a compact card: cover thumbnail beside the words (web grid, and every card on phones)
function Compact({ a, i, web }) {
  const thumb = web ? 104 : 84;
  return (
    <Link to={articleLink(a)} className="fall-artcard" aria-label={label(a)} style={{ display: "grid", gridTemplateColumns: `${thumb}px minmax(0, 1fr)`, gap: web ? "16px" : "14px", alignItems: "center", background: C.cream, padding: web ? "14px 16px 14px 14px" : "12px 14px 12px 12px", boxSizing: "border-box", boxShadow: a.featured ? "0 12px 26px rgba(40,16,4,.32), 6px 6px 0 #f2a516" : "0 12px 26px rgba(40,16,4,.32)", rotate: `${i % 2 ? 0.5 : -0.5}deg`, color: C.ink, textDecoration: "none", minWidth: "0" }}>
      <span style={{ display: "block", position: "relative" }}>
        <Slot src={cover(a)} label={a.cover ? a.alt : 'cover soon'} fill={C.sand} textColor={C.ink} style={{ aspectRatio: "3 / 4", boxShadow: "0 4px 10px rgba(61,48,47,.25)" }} />
        <SketchTape w={web ? 60 : 50} h={web ? 18 : 16} rot={i % 2 ? 6 : -6} tone={i % 2 ? 'cream' : 'kraft'} curl={i % 2 ? 'left' : 'right'} style={{ top: "-9px", left: "50%", marginLeft: web ? "-30px" : "-25px" }} />
      </span>
      <span style={{ display: "flex", flexDirection: "column", gap: web ? "6px" : "4px", minWidth: "0" }}>
        <span style={{ ...META, fontSize: web ? "11px" : "10px" }}>{a.tag}{a.featured ? ' · ★' : ''}{a.readTime ? ` · ${a.readTime} min` : ''}</span>
        <span style={{ fontFamily: F.play, fontSize: web ? "21px" : "18px", fontWeight: "700", lineHeight: "1.15", ...clamp(2) }}>{a.title}</span>
        {a.dek && <span style={{ fontFamily: F.hand, fontSize: web ? "18px" : "16px", lineHeight: "1.15", color: C.rust, ...clamp(web ? 2 : 1) }}>{a.dek}</span>}
        <span style={{ ...META, fontSize: web ? "11px" : "10px" }}>{by(a)} <span aria-hidden="true" className="fall-artcard-go"><span>→</span></span></span>
      </span>
    </Link>
  );
}

export default function Articles({ web, articles }) {
  const feature = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a !== feature);
  return (
    <section id="articles" style={{ scrollMarginTop: "var(--nav-h, 0px)", position: "relative", background: C.brown, backgroundImage: GLOW, padding: web ? "44px 18px 56px" : "24px 14px 40px", overflow: "hidden" }}>
      <FallingLeaves count={web ? 14 : 8} size={web ? 18 : 14} opacity={0.8} />
      <div style={{ position: "relative", maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: web ? "26px" : "14px" }}>
        <h2 style={{ margin: "0", textAlign: "center", fontFamily: F.play, fontWeight: "500", fontSize: web ? "72px" : "44px", lineHeight: "1", color: "#1b1410", letterSpacing: "0.02em", textTransform: "none" }}>ARTICLES</h2>
        {web ? (
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1fr) minmax(0, 1fr)", gridAutoRows: "minmax(0, auto)", gap: "24px" }}>
            <Feature a={feature} />
            {rest.map((a, i) => <Compact key={a.slug} a={a} i={i} web />)}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[feature, ...rest].map((a, i) => <Compact key={a.slug} a={a} i={i} />)}
          </div>
        )}
      </div>
    </section>
  );
}
