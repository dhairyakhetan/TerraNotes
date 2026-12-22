// December's articles (NightHome.jsx, id="articles"): "Reading after dark". The featured piece first and big (its
// cover beside the title, dek, opening lines and a "Read" pill on web; cover on top on phones), then the rest as a
// numbered contents list: number, title, dek, tag · read time, and a small cover at the end of the row. Every row is a
// link to the article's own page; hovering lifts its surface a step and nudges the arrow (night.css .night-row).
import { Link } from '../../router.jsx';
import { articleLink } from '../../data/editions.js';
import { cardCover } from '../../shared/ArticleCard.jsx';
import { pad2 } from '../../lib/format.js';
import { F, MONO, HAIR, Heading, display, pill } from './kit.jsx';

const label = (a) => `${a.title}${a.author ? `, by ${a.author}` : ''}: read the article`;
const meta = (a, tags) => <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: tags[a.tag]?.color }} />{a.tag}{a.readTime ? ` · ${a.readTime} min` : ''}{a.author ? ` · ${a.author}` : ''}</span>;
const Cover = ({ a, style }) => (
  <span style={{ display: "block", overflow: "hidden", background: "var(--blank)", ...style }}>
    {a.cover && <img src={cardCover(a.cover)} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
  </span>
);

function Feature({ a, n, tags, web }) {
  const first = a.body.find((b) => typeof b === 'string') || '';
  return (
    <Link to={articleLink(a)} aria-label={label(a)} className="night-row" style={{ display: "grid", gridTemplateColumns: web ? "360px minmax(0, 1fr)" : "1fr", gap: web ? "48px" : "20px", alignItems: "center", padding: web ? "24px" : "16px", margin: web ? "0 -24px" : "0 -16px", borderRadius: "20px", color: "var(--ink)", textDecoration: "none" }}>
      <Cover a={a} style={{ aspectRatio: "3 / 4", borderRadius: "12px", width: web ? "360px" : "100%", maxHeight: web ? undefined : "420px" }} />
      <span style={{ display: "flex", flexDirection: "column", gap: web ? "20px" : "12px", minWidth: "0" }}>
        <span style={{ ...MONO, color: "var(--yellow)" }}>Tonight’s pick · {pad2(n)}</span>
        <span style={display(web ? 80 : 44)}>{a.title}</span>
        {a.dek && <span style={{ fontFamily: F.hand, fontSize: web ? "26px" : "20px", lineHeight: "1.25", color: "var(--hand)" }}>{a.dek}</span>}
        {web && <span style={{ fontFamily: F.read, fontSize: "18px", lineHeight: "1.6", color: "var(--text)", maxWidth: "36rem", display: "-webkit-box", WebkitLineClamp: "3", WebkitBoxOrient: "vertical", overflow: "hidden" }}>{first}</span>}
        <span style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
          <span style={pill(true, web)}>Read it <span className="night-go" aria-hidden="true">→</span></span>
          <span style={{ ...MONO, color: "var(--muted)" }}>{meta(a, tags)}</span>
        </span>
      </span>
    </Link>
  );
}

function Row({ a, n, tags, web }) {
  return (
    <li style={{ borderTop: HAIR }}>
      <Link to={articleLink(a)} aria-label={label(a)} className="night-row" style={{ display: "grid", gridTemplateColumns: web ? "72px minmax(0, 1fr) 240px 72px" : "36px minmax(0, 1fr) 56px", gap: web ? "24px" : "12px", alignItems: "center", padding: web ? "20px 24px" : "16px", margin: web ? "0 -24px" : "0 -16px", borderRadius: "12px", color: "var(--ink)", textDecoration: "none" }}>
        <span style={{ ...MONO, fontSize: web ? "13px" : "12px", color: "var(--muted)", alignSelf: web ? "center" : "start", paddingTop: web ? "0" : "6px" }}>{pad2(n)}</span>
        <span style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}>
          <span style={display(web ? 36 : 24)}>{a.title} {web && <span className="night-go" aria-hidden="true" style={{ fontFamily: F.body, fontSize: "20px", color: "var(--muted)" }}>→</span>}</span>
          {a.dek && <span style={{ fontFamily: F.hand, fontSize: web ? "20px" : "17px", lineHeight: "1.3", color: "var(--dek)" }}>{a.dek}</span>}
          {!web && <span style={{ ...MONO, fontSize: "11px", color: "var(--muted)", marginTop: "4px" }}>{meta(a, tags)}</span>}
        </span>
        {web && <span style={{ ...MONO, color: "var(--muted)" }}>{meta(a, tags)}</span>}
        <Cover a={a} style={{ aspectRatio: "3 / 4", borderRadius: "8px", width: "100%" }} />
      </Link>
    </li>
  );
}

export default function Articles({ web, articles, tags }) {
  const feature = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a !== feature);
  return (
    <section id="articles" aria-labelledby="articles-title" style={{ scrollMarginTop: "var(--nav-h, 0px)", padding: web ? "120px 120px 96px" : "64px 24px 48px" }}>
      <Heading id="articles" time="19:00" title="Reading after dark" note={`${articles.length} pieces for the year’s last month. Start anywhere.`} web={web} />
      <Feature a={feature} n={articles.indexOf(feature) + 1} tags={tags} web={web} />
      <ol style={{ listStyle: "none", margin: web ? "48px 0 0" : "32px 0 0", padding: "0", borderBottom: HAIR }}>
        {rest.map((a) => <Row key={a.slug} a={a} n={articles.indexOf(a) + 1} tags={tags} web={web} />)}
      </ol>
    </section>
  );
}
