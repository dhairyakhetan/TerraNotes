// December 2026's "Meet the team" (id="members"; drawn by WinterHome.jsx, in place of shared/TeamSection.jsx),
// both layouts, one screen tall. Web: every team hangs on a silver garland, each member a gift tag on it (photo, name, a
// hard shadow in the team's colour); a team's label sits on the garland where its tags start; small teams share a
// garland, a team too long for one goes on to the next. Phone: everyone at once, a small photo each, four to a string in
// the teams' order, framed in their team's colour, with the colours' key under the heading.
// Tapping one grows it into their profile: the page dims and the tag grows, in one motion, into a big gift tag with
// their photo (crown, photo that turns over), title, bio, what their team made, their articles and Instagram. Closing
// shrinks it back. Reduced motion and low-end devices (LITE): the profile just drops in (card-drop). Transform / opacity only.
// PHONE and WEB hold each layout's positions and sizes; the section grows with the number of members (teamHeight).
// The tags sway on their loops (.sway, styles/loops.css: still with reduced motion, on low-end devices, off screen).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from '../../router.jsx';
import { CloseIcon, PhotoIcon } from '../../shared/Icons.jsx';
import { Crown, Badge, FlipPhoto, NUMBER_WORDS, photoFill, preloadBadges } from '../../shared/memberBits.jsx';
import { articlesBy, byLink } from '../../lib/byWriter.js';
import { useEdition } from '../../lib/edition.js';
import { firstName, instagramUrl, teamsOf } from '../../lib/format.js';
import { pageZoom } from '../../lib/layoutMode.js';
import { usePauseOffscreen } from '../../lib/pauseOffscreen.js';
import { calm, LITE } from '../../lib/motion.js';
import { useDialogA11y } from '../../lib/useDialogA11y.js';
import { colorOf } from '../../lib/teamLayout.js';
import { FONT } from '../../styles/fonts.js';
import Snowman from './festive/Snowman.jsx';

// tag: a gift tag's size (w × h), its cut top corners, the loop from the garland (drop), photo, name size (most, least);
// row*: the garlands (rowTop = the first one's ends, rowH = from one to the next, sag = how far each dips in the middle)
const WEB = {
  width: 1440, top: 2570, header: 80,
  tag: { w: 104, h: 164, cut: 15, drop: 20, photo: 76, name: [12.5, 9], shadow: 5, gap: 14 },
  x0: 60, x1: 1380, ends: [28, 1412], groupGap: 50, rowTop: 176, rowH: 228, sag: 14, labelUp: 28, label: "11px", bottom: 14,
  title: { top: "8px", fontSize: "72px", letterSpacing: "-0.8px" },
  count: { left: "0", right: "0", top: "84px", fontSize: "11px", letterSpacing: "1.8px" },
  blurb: { left: "60px", top: "22px", width: "440px", fontSize: "15px", lineHeight: "1.45" },
  note: { left: "470px", top: "106px", width: "500px", fontSize: "25px", textAlign: "center" },
  snowman: { left: "1196px", top: "8px", width: "140px" },
  card: { width: 400, padding: "24px", cut: 22, shadow: 9, photo: 112, name: [32, 20], role: "24px", bio: "15px", credit: "14px" },
  dim: "rgba(17,17,17,.35)",
};
// photo: w wide, hung `drop` under its string; a string's row is as tall as the screen allows, within rowH (least, most)
const PHONE = {
  width: 390, top: 2470, header: 64,
  tag: { w: 78, drop: 3, name: [11.5, 8] }, per: 4, x0: 16, gap: 15, ends: [-6, 396], rowTop: 88, rowH: [84, 138], sag: 5,
  title: { top: "8px", fontSize: "42px", letterSpacing: "-0.3px" },
  card: { width: 334, padding: "20px", cut: 18, shadow: 8, photo: 88, name: [26, 17], role: "20px", bio: "14px", credit: "13px" },
  dim: "rgba(17,17,17,.55)",
};

// a gift tag's outline (its two top corners cut), as a CSS clip-path; `inset` = the same shape that many px inside
const tagShape = (cut, inset = 0) => {
  const c = Math.max(0, cut - inset * 0.83);
  return `polygon(${c}px 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, 0 100%, 0 ${c}px)`;
};

// Where everything goes, for an edition's team on one layout: each team's tags in a run (a "segment"), the runs packed
// onto as few garlands as they fit, the longest first (a team too long for one goes on to the next); then back in the
// teams' own order, down the garlands and along each.
const webLayout = (L, { members, teams }) => {
  const T = L.tag, room = L.x1 - L.x0, per = Math.max(1, Math.floor((room + T.gap) / (T.w + T.gap)));
  const segW = (n) => n * T.w + (n - 1) * T.gap;
  const segs = Object.keys(teams).flatMap((team, order) => {
    const idx = members.map((m, i) => i).filter((i) => teamsOf(members[i])[0] === team);
    return Array.from({ length: Math.ceil(idx.length / per) }, (_, k) => ({ team, order, idx: idx.slice(k * per, (k + 1) * per), first: k === 0 }));
  });
  const rows = []; // [{ segs: [{ team, order, idx: [member index], first }], used }]
  for (const seg of [...segs].sort((a, b) => b.idx.length - a.idx.length)) {
    const w = segW(seg.idx.length), fit = rows.find((r) => r.used + L.groupGap + w <= room);
    if (fit) { fit.segs.push(seg); fit.used += L.groupGap + w; } else rows.push({ segs: [seg], used: w });
  }
  rows.forEach((r) => r.segs.sort((a, b) => a.order - b.order));
  rows.sort((a, b) => a.segs[0].order - b.segs[0].order);
  const [e0, e1] = L.ends, yAt = (row, x) => { const t = (x - e0) / (e1 - e0); return L.rowTop + row * L.rowH + 4 * L.sag * t * (1 - t); };
  const tags = [], labels = [];
  rows.forEach((r, row) => {
    let x = L.x0 + (room - r.used) / 2; // each garland's tags sit in its middle
    for (const s of r.segs) {
      if (s.first) labels.push({ team: s.team, x, y: yAt(row, x) - L.labelUp, count: members.filter((m) => teamsOf(m)[0] === s.team).length });
      s.idx.forEach((i, k) => {
        const left = x + k * (T.w + T.gap), cx = left + T.w / 2, hang = yAt(row, cx);
        tags.push({ i, left, hang, cx, cy: hang + T.drop + T.h / 2, tilt: [-1, 0.8, -0.6, 1.1, -0.8, 0.5][i % 6], swing: 0.6 + (i % 4) * 0.12, beat: 4.6 + (i % 5) * 0.4 });
      });
      x += segW(s.idx.length) + L.groupGap;
    }
  });
  const height = Math.round(L.rowTop + (rows.length - 1) * L.rowH + L.sag + T.drop + T.h + T.shadow + L.bottom);
  const garlands = rows.map((r, row) => { const y = L.rowTop + row * L.rowH; return `M${e0} ${y} Q${(e0 + e1) / 2} ${y + 2 * L.sag} ${e1} ${y}`; });
  return { ...L, tags: tags.sort((a, b) => a.i - b.i), labels, garlands, height };
};
// room: the screen's height under the nav
const phoneLayout = (L, { members, teams }, room) => {
  const byTeam = Object.keys(teams).flatMap((team) => members.map((m, i) => i).filter((i) => teamsOf(members[i])[0] === team));
  const rows = Math.ceil(byTeam.length / L.per), rowH = Math.max(L.rowH[0], Math.min(L.rowH[1], (room - L.rowTop) / rows));
  const T = { ...L.tag, h: Math.round(rowH - 20) }, step = T.w + L.gap, [e0, e1] = L.ends, y = (row) => Math.round(L.rowTop + row * rowH);
  const tags = byTeam.map((i, n) => {
    const row = Math.floor(n / L.per), last = Math.min(L.per, byTeam.length - row * L.per);
    const left = L.x0 + ((L.per - last) * step) / 2 + (n % L.per) * step, cx = left + T.w / 2, t = (cx - e0) / (e1 - e0); // a short last row hangs in the middle
    const hang = y(row) + 4 * L.sag * t * (1 - t);
    return { i, left, hang, cx, cy: hang + T.drop + T.h / 2, tilt: [-1.4, 1, -0.8, 1.3, 0.9, -1.1, 1.2][n % 7], swing: 0.5, beat: 4.6 + (n % 5) * 0.4 };
  });
  const garlands = Array.from({ length: rows }, (_, row) => `M${e0} ${y(row)} Q${(e0 + e1) / 2} ${y(row) + 2 * L.sag} ${e1} ${y(row)}`);
  return { ...L, tag: T, tags, labels: [], garlands, height: Math.round(L.rowTop + rows * rowH) };
};
const layoutFor = (edition, web, room) => (web ? webLayout(WEB, edition) : phoneLayout(PHONE, edition, room));
export const teamHeight = (edition, web, room) => layoutFor(edition, web, room).height;

// shrinks a one-line-per-word heading (px, from `max` down to `min`) until no word runs past its box: long names
// ("Priyadarshini") on a small tag. Measured on the device, again once the fonts have loaded: one jump to the
// size that should fit, then half-pixel steps (each a layout), so opening a profile stays quick on phones.
function useFitWidth(text, max, min) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let live = true;
    const fit = () => {
      if (!live) return;
      let s = max;
      el.style.fontSize = `${s}px`;
      if (el.scrollWidth > el.clientWidth + 0.5) { s = Math.max(min, Math.floor(max * (el.clientWidth / el.scrollWidth) * 2) / 2); el.style.fontSize = `${s}px`; }
      while (s > min && el.scrollWidth > el.clientWidth + 0.5) { s -= 0.5; el.style.fontSize = `${s}px`; }
    };
    fit();
    document.fonts?.ready.then(fit);
    return () => { live = false; };
  }, [text, max, min]);
  return ref;
}

// a face: their photo in a circle, or a dashed empty one with their first name (no photo yet)
const Face = ({ m, size, alt = '', lazy }) => (
  <span style={{ width: `${size}px`, height: `${size}px`, flexShrink: "0", boxSizing: "border-box", borderRadius: "50%", border: m.photo ? "2px solid var(--ink)" : "2px dashed var(--slotLine)", background: "var(--blank)", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2px", color: "var(--slotInk)", fontSize: "11px" }}>
    {m.photo ? <img src={m.photo} alt={alt} loading={lazy ? "lazy" : undefined} decoding="async" width="400" height="400" style={photoFill} /> : <><PhotoIcon size={size > 80 ? 22 : 18} /><span>{firstName(m.name).toLowerCase()}</span></>}
  </span>
);

// the eyelet a tag hangs by: a ring punched near its top
const Eyelet = ({ top, size }) => (
  <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: `${top}px`, width: `${size}px`, height: `${size}px`, marginLeft: `-${size / 2}px`, boxSizing: "border-box", borderRadius: "50%", border: "2px solid var(--ink)", background: "var(--page)", zIndex: "1" }} />
);

// one member's gift tag, hanging from the garland at its top centre by a loop of thread. `gone`: it is the profile
// right now (growing into it, open, or shrinking back), so it isn't drawn here.
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
function Tag({ m, t, T, color, onOpen, gone }) {
  const name = useFitWidth(m.name, T.name[0], T.name[1]);
  const eye = Math.round(T.cut * 0.72), ring = 12;
  return (
    <div className="sway" style={{ position: "absolute", left: `${t.left}px`, top: `${t.hang}px`, width: `${T.w}px`, height: `${T.drop + T.h}px`, rotate: `${t.tilt}deg`, transformOrigin: "50% 0", "--a": `${t.swing}deg`, "--d": `${t.beat}s`, pointerEvents: "none", opacity: gone ? "0" : undefined }}>
      {/* the loop: two threads from the garland down to the eyelet */}
      <svg aria-hidden="true" width={T.w} height={T.drop + eye + ring / 2} style={{ position: "absolute", left: "0", top: "0", overflow: "visible" }} fill="none" strokeWidth="1.4" strokeLinecap="round">
        <path d={`M${T.w / 2} 0 L${T.w / 2 - 4} ${T.drop + eye + ring / 2} M${T.w / 2} 0 L${T.w / 2 + 4} ${T.drop + eye + ring / 2}`} style={{ stroke: "var(--string)" }} />
      </svg>
      <button type="button" className="dtag" onClick={onOpen} aria-label={`${m.name}, ${m.role}: open profile`} style={{ position: "absolute", left: "0", top: `${T.drop}px`, width: `${T.w}px`, height: `${T.h}px`, padding: "0", border: "0", background: "transparent", cursor: "pointer", pointerEvents: "auto" }}>
        <span aria-hidden="true" style={{ position: "absolute", inset: "0", translate: `${T.shadow}px ${T.shadow}px`, clipPath: tagShape(T.cut), background: color }} />
        <span className="dtag-body" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", boxSizing: "border-box", padding: `${eye + ring}px 8px 0` }}>
          <span aria-hidden="true" style={{ position: "absolute", inset: "0", clipPath: tagShape(T.cut), background: "var(--ink)" }} />
          <span aria-hidden="true" style={{ position: "absolute", inset: "2px", clipPath: tagShape(T.cut, 2), background: "var(--card)" }} />
          <Eyelet top={eye - ring / 2} size={ring} />
          <span style={{ position: "relative", marginTop: "8px" }}><Face m={m} size={T.photo} lazy /></span>
          <span ref={name} style={{ position: "relative", alignSelf: "stretch", marginTop: "10px", overflow: "hidden", fontFamily: FONT.head, lineHeight: "1.05", textTransform: "uppercase", textAlign: "center", color: "var(--ink)", overflowWrap: "normal" }}>{m.name}</span>
        </span>
      </button>
    </div>
  );
}

// phone: one member's photo, pegged on its string: first name under it, framed in their team's colour
function Snap({ m, t, T, color, onOpen, gone }) {
  const name = useFitWidth(m.name, T.name[0], T.name[1]);
  return (
    <div className="sway" style={{ position: "absolute", left: `${t.left}px`, top: `${t.hang}px`, width: `${T.w}px`, height: `${T.drop + T.h}px`, rotate: `${t.tilt}deg`, transformOrigin: "50% 0", "--a": `${t.swing}deg`, "--d": `${t.beat}s`, opacity: gone ? "0" : undefined }}>
      <button type="button" className="press" onClick={onOpen} aria-label={`${m.name}, ${m.role}: open profile`} style={{ "--c": "var(--ink)", position: "absolute", left: "0", top: `${T.drop}px`, width: `${T.w}px`, height: `${T.h}px`, boxSizing: "border-box", display: "flex", flexDirection: "column", padding: "5px", border: "1.5px solid var(--ink)", background: color, boxShadow: "3px 3px 0 var(--ink)", cursor: "pointer" }}>
        <span style={{ flex: "1", minHeight: "0", width: "100%", overflow: "hidden", background: "var(--blank)" }}>{m.photo && <img src={m.photo} alt="" loading="lazy" decoding="async" width="400" height="400" style={{ ...photoFill, objectPosition: "50% 35%" }} />}</span>
        <span ref={name} style={{ width: "100%", height: "17px", overflow: "hidden", background: "var(--card)", color: "var(--ink)", fontFamily: FONT.body, fontWeight: "700", lineHeight: "17px", textAlign: "center", whiteSpace: "nowrap" }}>{firstName(m.name)}</span>
      </button>
      <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-4px", width: "10px", height: "12px", marginLeft: "-5px", background: "var(--ink)" }} />
    </div>
  );
}

// the profile: a big gift tag, level with the tag that opened it
function Profile({ sel, at, L, color, edition, web, anim, leaving, hidden, cardRef, faceRef, close, turnKey }) {
  const C = L.card, teams = edition.teams, mine = teamsOf(sel);
  const name = useFitWidth(sel.name, C.name[0], C.name[1]);
  const eye = Math.round(C.cut * 0.75), ring = web ? 14 : 12;
  const role = sel.title || sel.role; // title: "Head of Tech", for a "Tech team" member
  // the team as its own chip, unless their role already says it ("Writing team")
  const chips = mine.filter((t) => teams[t].label.toLowerCase() !== role.toLowerCase());
  const credits = sel.credits ? Object.entries(sel.credits) : mine.map((t) => [t, sel.credit || teams[t].credit]);
  const writes = articlesBy(sel.name, edition.articles).length > 0, both = writes && sel.instagram; // both buttons: side by side, a little tighter
  const btn = web ? 'btn' : 'press';
  const btnText = { fontFamily: FONT.mono, fontWeight: "700", fontSize: "11px", letterSpacing: both ? ".4px" : "1px", textTransform: "uppercase", textDecoration: "none", whiteSpace: "nowrap" };
  const grow = both ? { flexGrow: "1", justifyContent: "center" } : {};
  return (
    <div ref={cardRef} className={anim ? undefined : leaving ? 'card-lift' : 'card-drop'} role="dialog" aria-modal="true" aria-label={`${sel.name}: profile`} style={{ position: "absolute", left: `${at.left}px`, top: `${at.top}px`, width: `${C.width}px`, transform: "rotate(-1deg)", zIndex: "4", opacity: hidden ? "0" : undefined }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", translate: `${C.shadow}px ${C.shadow}px`, clipPath: tagShape(C.cut), background: color }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", clipPath: tagShape(C.cut), background: "var(--ink)" }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: "2px", clipPath: tagShape(C.cut, 2), background: "var(--card)" }} />
      <div ref={faceRef}>
      {/* the loop it hangs by, out of the top */}
      <svg aria-hidden="true" width="40" height="34" style={{ position: "absolute", left: "50%", top: "-28px", marginLeft: "-20px", overflow: "visible" }} fill="none" strokeWidth="1.6" strokeLinecap="round">
        <path d={`M20 0 L15 ${28 + eye} M20 0 L25 ${28 + eye}`} style={{ stroke: "var(--string)" }} />
      </svg>
      <Eyelet top={eye - ring / 2} size={ring} />
      {sel.badge && (both ? <div style={{ position: "absolute", left: "0", right: "0", bottom: "60px" }}><Badge b={sel.badge} /></div> : <Badge b={sel.badge} />)}
      <div style={{ position: "relative", padding: C.padding, paddingTop: `${eye + ring + 14}px`, display: "flex", flexDirection: "column", gap: "16px" }}>
        <button className={btn} onClick={close} aria-label="Close profile" style={{ "--c": "var(--ink)", position: "absolute", right: web ? "16px" : "14px", top: `${C.cut + 6}px`, width: "44px", height: "44px", background: "var(--card)", border: "2px solid var(--ink)", boxShadow: "3px 3px 0 var(--ink)", padding: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CloseIcon size={16} />
        </button>
        {/* photo and name side by side */}
        <div style={{ display: "flex", alignItems: "center", gap: web ? "18px" : "14px", paddingRight: "52px" }}>
          <div style={{ position: "relative", flexShrink: "0" }}>
            {sel.crown && <Crown />}
            {sel.flip && sel.photo
              ? <FlipPhoto key={turnKey} front={sel.photo} back={sel.flip} name={sel.name} size={`${C.photo}px`} color={color} />
              : <span style={{ display: "block", borderRadius: "50%", boxShadow: `6px 5px 0 ${color}` }}><Face m={sel} size={C.photo} alt={sel.name} /></span>}
          </div>
          <div style={{ minWidth: "0", flexGrow: "1", display: "flex", flexDirection: "column", gap: "6px" }}>
            {chips.map((t) => (
              <span key={t} style={{ display: "flex", alignItems: "center", gap: "6px", fontFamily: FONT.mono, fontWeight: "700", fontSize: "10px", letterSpacing: "1.2px", textTransform: "uppercase", color: "var(--ink)" }}>
                <span style={{ width: "10px", height: "10px", flexShrink: "0", boxSizing: "border-box", borderRadius: "50%", border: "1.5px solid var(--ink)", background: teams[t].color }} />{teams[t].label}
              </span>
            ))}
            <div ref={name} style={{ overflow: "hidden", fontFamily: FONT.head, lineHeight: "calc(0.95 * var(--head-lead, 1))", textTransform: "uppercase", color: "var(--ink)", overflowWrap: "normal" }}>{sel.name}</div>
            <div style={{ fontFamily: FONT.hand, fontSize: C.role, lineHeight: "1.1", color: "var(--hand)" }}>{role}</div>
          </div>
        </div>
        <p style={{ margin: "0", fontSize: C.bio, lineHeight: "1.55", color: "var(--bioText)" }}>{sel.bio || '[Two lines about them: where they work from, what they write or shoot, what they care about.]'}
          {sel.site && <a href={`https://${sel.site}`} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", width: "fit-content", minHeight: "44px", margin: "-6px 0 -12px", color: "var(--hand)", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "3px" }}>{`${sel.site} ↗`}</a>}
        </p>
        {/* what their team made (their own `credit` line instead, if they have one); the team's name only when they're in two */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {credits.map(([t, credit]) => {
            return <p key={t} style={{ margin: "0", paddingLeft: "12px", borderLeft: `3px solid ${teams[t].color}`, fontSize: C.credit, lineHeight: "1.45", color: "var(--text)" }}>{!sel.credits && mine.length > 1 && <strong style={{ fontWeight: "600" }}>{`${teams[t].label}: `}</strong>}{`${credit}.`}</p>;
          })}
        </div>
        {(writes || sel.instagram) && (
          <div style={{ display: "flex", flexWrap: both ? "nowrap" : "wrap", gap: "12px", paddingRight: sel.badge && !both ? "40px" : "0" }}>
            {writes && <Link className={btn} to={byLink(sel.name, edition.number)} onClick={close} style={{ "--c": "var(--yellow)", minHeight: "44px", padding: both ? "0 10px" : "0 18px", ...grow, display: "flex", alignItems: "center", background: "var(--ink)", color: "var(--card)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--yellow)", ...btnText }}>Their articles</Link>}
            {sel.instagram && <a className={btn} href={instagramUrl(sel.instagram)} target="_blank" rel="noreferrer" style={{ "--c": "var(--ink)", minHeight: "44px", padding: both ? "0 10px" : "0 14px", ...grow, display: "flex", alignItems: "center", background: "var(--card)", color: "var(--ink)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--ink)", ...btnText, textTransform: "none" }}><span style={{ fontFamily: FONT.body, fontSize: "13px", letterSpacing: "0", marginRight: "1px" }}>@</span>{`${sel.instagram} ↗`}</a>}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

export default function Team({ web, room }) {
  const edition = useEdition(), { members: MEMBERS, teams: TEAMS } = edition;
  const L = useMemo(() => layoutFor(edition, web, room), [edition, web, room]), T = L.tag, H = L.height;
  useEffect(() => preloadBadges(MEMBERS), [MEMBERS]);
  const self = useRef(null);
  usePauseOffscreen(self);
  const [open, setOpen] = useState(null); // index of the member whose profile is open
  const [leaving, setLeaving] = useState(false); // reduced motion: the card lifting away (card-lift)
  const anim = !calm() && !LITE; // reduced motion and low-end phones: the plain drop-in instead of the grow
  const busy = useRef(false), openNow = useRef(null), grown = useRef(null), atNow = useRef(null);
  openNow.current = open; // refs, so Esc (useDialogA11y keeps the first close it was given) sees the current state
  const card = useRef(null), face = useRef(null), dim = useRef(null);
  const spotOf = (i) => L.tags.find((t) => t.i === i);
  // the card's spot: always the middle of the screen (below the sticky header), measured before it's painted and kept
  // there while the page scrolls under it
  const [cardAt, setCardAt] = useState(null);
  atNow.current = cardAt;
  const centre = () => {
    if (openNow.current == null || !card.current || !self.current) return;
    const box = self.current.getBoundingClientRect(), zoom = box.width / L.width, h = card.current.offsetHeight, pad = 16; // zoom: the page's, and the section's own (WinterHome Screen)
    const y0 = -box.top / zoom; // how far the screen's top is into the section
    const vTop = y0 + (L.header * pageZoom()) / zoom + pad, vBot = y0 + innerHeight / zoom - pad;
    const top = Math.round(vBot - vTop >= h ? (vTop + vBot - h) / 2 : vTop);
    // the dim: just the screen (and a little more), never the whole page: a page-tall translucent layer is a huge
    // texture for a phone's GPU to redraw on every frame of the fade
    const dimTop = Math.round(y0 - 160), dimH = Math.round(innerHeight / zoom + 320);
    setCardAt((c) => (c && c.i === openNow.current && c.top === top && c.dimTop === dimTop ? c : { i: openNow.current, left: Math.round((L.width - L.card.width) / 2), top, dimTop, dimH }));
  };
  useLayoutEffect(centre, [open]);
  useEffect(() => {
    if (open == null) return undefined;
    let raf = 0;
    const onMove = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; centre(); }); };
    addEventListener('scroll', onMove, { passive: true });
    addEventListener('resize', onMove);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onMove); removeEventListener('resize', onMove); };
  }, [open]);
  // the card's transform when it sits exactly on the tag (it grows out of it, and shrinks back into it)
  const onTag = (i) => {
    const s = spotOf(i), W = L.card.width, h = card.current.offsetHeight, c = atNow.current;
    const dx = s.left + T.w / 2 - (c.left + W / 2), dy = s.hang + T.drop + T.h / 2 - (c.top + h / 2);
    return `translate(${dx}px, ${dy}px) scale(${T.w / W}, ${T.h / h}) rotate(${s.tilt}deg)`;
  };
  // open: the page dims and the tag grows into the profile, in one motion
  const GROW = 480, SHRINK = 380;
  useLayoutEffect(() => {
    if (!anim || open == null || !cardAt || cardAt.i !== open || grown.current === open || !card.current) return;
    grown.current = open;
    card.current.style.opacity = ''; // it waited hidden for its spot
    const free = () => { busy.current = false; };
    card.current.animate([{ transform: onTag(open) }, { transform: 'rotate(-1deg)' }], { duration: GROW, easing: EASE }).finished.then(free, free);
    face.current?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: GROW });
    dim.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  }, [open, cardAt]);
  const openProfile = (i) => {
    if (busy.current || openNow.current != null) return;
    if (anim) { busy.current = true; grown.current = null; }
    setOpen(i);
  };
  const close = () => {
    const i = openNow.current;
    if (i == null || busy.current) return;
    busy.current = true;
    if (!anim || !card.current || !atNow.current) { setLeaving(true); setTimeout(() => { setOpen(null); setLeaving(false); busy.current = false; }, 170); return; }
    face.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
    dim.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SHRINK, fill: 'forwards' });
    const end = () => { setOpen(null); busy.current = false; };
    const tagT = onTag(i);
    card.current.animate([{ transform: 'rotate(-1deg)' }, { transform: tagT }], { duration: SHRINK, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }).finished.then(end, end);
  };
  const count = NUMBER_WORDS[MEMBERS.length] || String(MEMBERS.length);
  const sel = open != null ? MEMBERS[open] : null, spot = sel && spotOf(open), color = sel ? colorOf(sel, TEAMS) : 'var(--ink)';
  const fallback = spot && { left: Math.round((L.width - L.card.width) / 2), top: Math.max(20, Math.round(spot.cy - 160)), dimTop: 0, dimH: H };
  const at = (cardAt && cardAt.i === open && cardAt) || fallback;
  useDialogA11y(sel != null, card, close, 'button[aria-label="Close profile"]');

  return (
    <section ref={self} id="members" className={anim && open != null ? 'dteam-hold' : undefined} style={{ position: "absolute", left: "0", top: `${L.top}px`, width: `${L.width}px`, height: `${H}px` }}>
      <h2 className="winter-head" style={{ position: "absolute", margin: "0", left: "0", right: "0", textAlign: "center", fontFamily: FONT.serif, fontWeight: "400", lineHeight: "1", color: "var(--ink)", ...L.title }}>meet the <em>team</em></h2>
      {web ? (
        <>
          <div style={{ position: "absolute", textAlign: "center", fontFamily: FONT.mono, color: "var(--ink)", ...L.count }}>{`${count.toUpperCase()} OF US · CLICK A TAG`}</div>
          <p style={{ position: "absolute", margin: "0", color: "var(--text)", ...L.blurb }}>there are {count} of us. we meet every Friday and do something else the rest of the week. writing writes the articles, design made this site's look and layout, tech built it, and the heads keep everyone on track.</p>
          <div style={{ position: "absolute", fontFamily: FONT.hand, lineHeight: "1.1", color: "var(--hand)", transform: "rotate(-2deg)", ...L.note }}>nobody here is a professional, as you can probably tell.</div>
          <Snowman style={L.snowman} />
        </>
      ) : (
        <>
          <div style={{ position: "absolute", right: "14px", top: "20px", fontFamily: FONT.hand, fontSize: "18px", lineHeight: "1", color: "var(--hand)", rotate: "-6deg" }}>tap a face</div>
          {/* the key: which colour is which team */}
          <div style={{ position: "absolute", left: "0", right: "0", top: "57px", display: "flex", justifyContent: "center", gap: "12px", fontFamily: FONT.body, fontWeight: "700", fontSize: "13px", lineHeight: "16px" }}>
            {Object.keys(TEAMS).map((t) => <span key={t} style={{ display: "flex", alignItems: "center", gap: "5px" }}><span style={{ width: "14px", height: "14px", boxSizing: "border-box", border: "1.5px solid var(--ink)", background: TEAMS[t].color }} />{TEAMS[t].label.replace(' team', '').toLowerCase()}</span>)}
          </div>
        </>
      )}
      {/* the garlands, with a knot where each tag hangs */}
      <svg aria-hidden="true" width={L.width} height={H} viewBox={`0 0 ${L.width} ${H}`} style={{ position: "absolute", left: "0", top: "0", pointerEvents: "none" }} fill="none">
        {L.garlands.map((d) => <path key={d} d={d} strokeWidth={web ? 1.8 : 1.5} strokeLinecap="round" style={{ stroke: "var(--string)" }} />)}
        {web && L.tags.map((t) => <circle key={t.i} cx={t.cx} cy={t.hang} r="3" style={{ fill: "var(--string)" }} />)}
      </svg>
      {/* web: each team's label where its tags start */}
      {L.labels.map((l) => (
        <div key={l.team} style={{ position: "absolute", left: `${l.x}px`, top: `${l.y}px`, display: "flex", alignItems: "center", gap: "10px", fontFamily: FONT.mono, fontWeight: "700", fontSize: L.label, letterSpacing: "1.4px", textTransform: "uppercase", color: "var(--ink)", whiteSpace: "nowrap" }}>
          <span style={{ width: "14px", height: "14px", boxSizing: "border-box", borderRadius: "50%", border: "1.5px solid var(--ink)", background: TEAMS[l.team].color }} />
          {TEAMS[l.team].label}<span style={{ color: "var(--grey)" }}>{l.count}</span>
        </div>
      ))}
      {L.tags.map((t) => { const One = web ? Tag : Snap; return <One key={MEMBERS[t.i].name} m={MEMBERS[t.i]} t={t} T={T} color={colorOf(MEMBERS[t.i], TEAMS)} onOpen={() => openProfile(t.i)} gone={anim && open === t.i} />; })}
      {/* profile over the dimmed screen (the dim follows the screen, past the section if need be; the page clips it) */}
      {sel && (
        <>
          <button ref={dim} className={anim ? undefined : leaving ? 'fade-out' : 'fade-in'} onClick={close} aria-label="Close profile" style={{ position: "absolute", left: "-20%", top: `${at.dimTop}px`, width: "140%", height: `${at.dimH}px`, border: "0", padding: "0", background: L.dim, cursor: web ? "default" : undefined, zIndex: "4" }} />
          <Profile sel={sel} at={at} L={L} color={color} edition={edition} web={web} anim={anim} leaving={leaving} hidden={anim && grown.current !== open} cardRef={card} faceRef={face} close={close} turnKey={open} />
        </>
      )}
    </section>
  );
}
