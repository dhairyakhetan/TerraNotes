// December 2026's "Meet the team" (id="members"; src/editions/pages.js TEAM_SECTION, in place of shared/TeamSection.jsx),
// both layouts: every team hangs on a gold garland, each member a gift tag on it (photo, name, role, a hard shadow in the
// team's colour). A team's label sits on the garland where its tags start, so the garlands are the legend. Small teams
// share a garland; a team too long for one goes on to the next. Tapping a tag morphs it into their profile, like a
// card being opened: in one motion the page dims, the tag's front swings open on its hinge and the card inside grows out
// of the tag into the profile, a bigger gift tag with their photo (crown, photo that turns over), title, bio, what their
// team made, their articles and Instagram. Closing runs it backwards, into the tag. Reduced motion: the profile just
// drops in (card-drop). Transform / opacity only.
// PHONE and WEB hold each layout's positions and sizes; the section grows with the number of members (teamHeight).
// The tags sway on their loops (.sway, styles/loops.css: still with reduced motion, on low-end devices, off screen).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from '../../router.jsx';
import { CloseIcon, PhotoIcon } from '../../shared/Icons.jsx';
import { Crown, Badge, FlipPhoto, NUMBER_WORDS, photoFill, preloadBadges } from '../../shared/memberBits.jsx';
import { articlesBy, byLink } from '../../lib/byWriter.js';
import { useEdition } from '../../lib/edition.js';
import { firstName, instagramUrl, teamsOf } from '../../lib/format.js';
import { pageZoom } from '../../lib/layoutMode.js';
import { usePauseOffscreen } from '../../lib/pauseOffscreen.js';
import { calm } from '../../lib/motion.js';
import { useDialogA11y } from '../../lib/useDialogA11y.js';
import { colorOf, profileTop } from '../../lib/teamLayout.js';
import { useReveal } from '../../lib/reveal.js';
import { FONT } from '../../styles/fonts.js';
import Snowman from './festive/Snowman.jsx';

// tag: a gift tag's size (w × h), its cut top corners, the loop from the garland (drop), photo, name size (most, least);
// row*: the garlands (rowTop = the first one's ends, rowH = from one to the next, sag = how far each dips in the middle)
const WEB = {
  width: 1440, top: 2570, header: 80, rule: { left: "80px", width: "1280px" },
  tag: { w: 140, h: 200, cut: 18, drop: 26, photo: 88, name: [15, 11], role: "10px", roleSpacing: "0.8px", shadow: 6, gap: 20 },
  x0: 80, x1: 1360, ends: [44, 1396], groupGap: 64, rowTop: 360, rowH: 304, sag: 16, labelUp: 30, label: "11px", bottom: 56,
  title: { left: "78px", top: "36px", fontSize: "72px", lineHeight: "0.9", letterSpacing: "-1.5px" },
  count: { left: "640px", top: "44px", fontSize: "11px", letterSpacing: "1.8px" },
  blurb: { left: "640px", top: "76px", width: "460px", fontSize: "17px", lineHeight: "1.55" },
  note: { left: "642px", top: "232px", width: "420px", fontSize: "27px" },
  snowman: { left: "1130px", top: "0px" },
  card: { width: 400, padding: "24px", cut: 22, shadow: 9, photo: 112, name: [32, 20], role: "24px", bio: "15px", credit: "14px" },
  dim: "rgba(17,17,17,.35)",
};
const PHONE = {
  width: 390, top: 2470, header: 64, rule: { left: "20px", width: "350px" },
  tag: { w: 100, h: 158, cut: 14, drop: 20, photo: 62, name: [12, 9], role: "9.5px", roleSpacing: "0.5px", shadow: 5, gap: 12 },
  x0: 20, x1: 370, ends: [12, 378], groupGap: 28, rowTop: 444, rowH: 234, sag: 10, labelUp: 26, label: "10px", bottom: 40,
  title: { left: "18px", top: "22px", fontSize: "46px", lineHeight: "0.92", letterSpacing: "-1px" },
  count: { right: "20px", top: "30px", fontSize: "10.5px", letterSpacing: "1.4px", lineHeight: "1.6" },
  blurb: { left: "20px", top: "136px", width: "340px", fontSize: "15px", lineHeight: "1.5" },
  note: { left: "22px", top: "280px", width: "196px", fontSize: "21px" },
  snowman: { left: "222px", top: "264px" },
  card: { width: 334, padding: "20px", cut: 18, shadow: 8, photo: 88, name: [26, 17], role: "20px", bio: "14px", credit: "13px" },
  dim: "rgba(17,17,17,.55)",
};

// a gift tag's outline (its two top corners cut), as a CSS clip-path; `inset` = the same shape that many px inside
const tagShape = (cut, inset = 0) => {
  const c = Math.max(0, cut - inset * 0.83);
  return `polygon(${c}px 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% 100%, 0 100%, 0 ${c}px)`;
};

// Where everything goes, for an edition's team on one layout: each team's tags in a run (a "segment"), the runs packed
// onto garlands left to right (a team's first run joins an earlier garland if it fits; a long team goes on over more).
const layoutOf = (L, { members, teams }) => {
  const T = L.tag, room = L.x1 - L.x0, per = Math.max(1, Math.floor((room + T.gap) / (T.w + T.gap)));
  const segW = (n) => n * T.w + (n - 1) * T.gap;
  const rows = []; // [{ segs: [{ team, idx: [member index], first }], used }]
  for (const team of Object.keys(teams)) {
    const idx = members.map((m, i) => i).filter((i) => teamsOf(members[i])[0] === team);
    for (let k = 0; k < idx.length; k += per) {
      const seg = { team, idx: idx.slice(k, k + per), first: k === 0 }, w = segW(seg.idx.length);
      const fit = k === 0 && idx.length <= per && rows.find((r) => r.used + L.groupGap + w <= room);
      if (fit) { fit.segs.push(seg); fit.used += L.groupGap + w; } else rows.push({ segs: [seg], used: w });
    }
  }
  const [e0, e1] = L.ends, yAt = (row, x) => { const t = (x - e0) / (e1 - e0); return L.rowTop + row * L.rowH + 4 * L.sag * t * (1 - t); };
  const tags = [], labels = [];
  rows.forEach((r, row) => {
    let x = L.x0;
    for (const s of r.segs) {
      if (s.first) labels.push({ team: s.team, x, y: yAt(row, x) - L.labelUp, count: members.filter((m) => teamsOf(m)[0] === s.team).length });
      s.idx.forEach((i, k) => {
        const left = x + k * (T.w + T.gap), cx = left + T.w / 2, hang = yAt(row, cx);
        tags.push({ i, left, hang, cx, cy: hang + T.drop + T.h / 2, tilt: [-2, 1.5, -1, 2.5, -1.5, 1][i % 6], swing: 1 + (i % 4) * 0.2, beat: 4.6 + (i % 5) * 0.4 });
      });
      x += segW(s.idx.length) + L.groupGap;
    }
  });
  const height = Math.round(L.rowTop + (rows.length - 1) * L.rowH + L.sag + T.drop + T.h + T.shadow + L.bottom);
  const garlands = rows.map((r, row) => { const y = L.rowTop + row * L.rowH; return `M${e0} ${y} Q${(e0 + e1) / 2} ${y + 2 * L.sag} ${e1} ${y}`; });
  return { ...L, tags: tags.sort((a, b) => a.i - b.i), labels, garlands, height };
};
const LAYOUTS = new WeakMap();
const layoutFor = (edition) => {
  if (!LAYOUTS.has(edition.members)) LAYOUTS.set(edition.members, { phone: layoutOf(PHONE, edition), web: layoutOf(WEB, edition) });
  return LAYOUTS.get(edition.members);
};
// the section's height ('phone' / 'web'): the home pages grow with it (shared/TeamSection.jsx teamHeight)
export const teamHeight = (edition, layout) => layoutFor(edition)[layout].height;

// shrinks a one-line-per-word heading (px, from `max` down to `min`) until no word runs past its box: long names
// ("Priyadarshini") on a small tag. Measured on the device, again once the fonts have loaded.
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

// one member's gift tag, hanging from the garland at its top centre by a loop of thread. `state`: 'morph' while it
// turns into the profile or back (its front is the `cover` Team swings open on its hinge, over the growing card),
// 'gone' while it is the profile (only its thread stays on the garland).
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
function Tag({ m, t, T, color, web, onOpen, state, cover }) {
  const name = useFitWidth(m.name, T.name[0], T.name[1]);
  const eye = Math.round(T.cut * 0.72), ring = web ? 12 : 10, morph = state === 'morph';
  const face = { position: "absolute", inset: "0", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };
  return (
    <div className="sway" style={{ position: "absolute", left: `${t.left}px`, top: `${t.hang}px`, width: `${T.w}px`, height: `${T.drop + T.h}px`, rotate: `${t.tilt}deg`, transformOrigin: "50% 0", "--a": `${t.swing}deg`, "--d": `${t.beat}s`, pointerEvents: "none", zIndex: morph ? "5" : undefined }}>
      {/* the loop: two threads from the garland down to the eyelet */}
      <svg aria-hidden="true" width={T.w} height={T.drop + eye + ring / 2} style={{ position: "absolute", left: "0", top: "0", overflow: "visible", opacity: state ? "0" : undefined }} fill="none" strokeWidth="1.4" strokeLinecap="round">
        <path d={`M${T.w / 2} 0 L${T.w / 2 - 4} ${T.drop + eye + ring / 2} M${T.w / 2} 0 L${T.w / 2 + 4} ${T.drop + eye + ring / 2}`} style={{ stroke: "var(--string)" }} />
      </svg>
      <button type="button" className="dtag" onClick={onOpen} aria-label={`${m.name}, ${m.role}: open profile`} style={{ position: "absolute", left: "0", top: `${T.drop}px`, width: `${T.w}px`, height: `${T.h}px`, padding: "0", border: "0", background: "transparent", cursor: "pointer", pointerEvents: "auto", opacity: state === 'gone' ? "0" : undefined }}>
        {/* the fade sits outside the swing: opacity on the swinging element would flatten it, showing its front mirrored */}
        <span style={{ position: "absolute", inset: "0", perspective: morph ? `${T.w * 6}px` : undefined }}>
        <span ref={morph ? cover : undefined} style={{ position: "absolute", inset: "0", transformStyle: morph ? "preserve-3d" : undefined }}>
          <span style={morph ? face : { position: "absolute", inset: "0" }}>
            <span aria-hidden="true" style={{ position: "absolute", inset: "0", translate: `${T.shadow}px ${T.shadow}px`, clipPath: tagShape(T.cut), background: color }} />
            <span className="dtag-body" style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", boxSizing: "border-box", padding: `${eye + ring}px 8px 0` }}>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", clipPath: tagShape(T.cut), background: "var(--ink)" }} />
              <span aria-hidden="true" style={{ position: "absolute", inset: "2px", clipPath: tagShape(T.cut, 2), background: "var(--card)" }} />
              <Eyelet top={eye - ring / 2} size={ring} />
              <span style={{ position: "relative", marginTop: web ? "8px" : "6px" }}><Face m={m} size={T.photo} lazy /></span>
              <span ref={name} style={{ position: "relative", alignSelf: "stretch", marginTop: web ? "10px" : "8px", overflow: "hidden", fontFamily: FONT.head, lineHeight: "1.05", textTransform: "uppercase", textAlign: "center", color: "var(--ink)", overflowWrap: "normal" }}>{m.name}</span>
              <span style={{ position: "relative", marginTop: web ? "6px" : "4px", fontFamily: FONT.mono, fontSize: T.role, lineHeight: "1.3", letterSpacing: T.roleSpacing, textTransform: "uppercase", textAlign: "center", color: "var(--grey)" }}>{m.role}</span>
            </span>
          </span>
          {/* the inside of the front, seen as it swings open */}
          {morph && (
            <span aria-hidden="true" style={{ ...face, transform: "rotateY(180deg)" }}>
              <span style={{ position: "absolute", inset: "0", clipPath: tagShape(T.cut), background: "var(--ink)" }} />
              <span style={{ position: "absolute", inset: "2px", clipPath: tagShape(T.cut, 2), background: "var(--cream)" }} />
              <Eyelet top={eye - ring / 2} size={ring} />
            </span>
          )}
        </span>
        </span>
      </button>
    </div>
  );
}

// the profile: a big gift tag, level with the tag that opened it
function Profile({ sel, at, L, color, edition, web, anim, leaving, hidden, cardRef, faceRef, close, turnKey }) {
  const C = L.card, teams = edition.teams, mine = teamsOf(sel);
  const name = useFitWidth(sel.name, C.name[0], C.name[1]);
  const eye = Math.round(C.cut * 0.75), ring = web ? 14 : 12;
  const role = sel.title || sel.role; // title: shown here only, the tag keeps their role ("Head of Tech" / "Tech team")
  // the team as its own chip, unless their role already says it ("Writing team")
  const chips = mine.filter((t) => teams[t].label.toLowerCase() !== role.toLowerCase());
  const btn = web ? 'btn' : 'press';
  const btnText = { fontFamily: FONT.mono, fontWeight: "700", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", textDecoration: "none" };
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
      {sel.badge && <Badge b={sel.badge} />}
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
        <p style={{ margin: "0", fontSize: C.bio, lineHeight: "1.55", color: "var(--bioText)" }}>{sel.bio || '[Two lines about them: where they work from, what they write or shoot, what they care about.]'}</p>
        {/* what their team made (their own `credit` line instead, if they have one); the team's name only when they're in two */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {mine.map((t) => {
            const credit = sel.credit || teams[t].credit;
            return <p key={t} style={{ margin: "0", paddingLeft: "12px", borderLeft: `3px solid ${teams[t].color}`, fontSize: C.credit, lineHeight: "1.45", color: "var(--text)" }}>{mine.length > 1 && <strong style={{ fontWeight: "600" }}>{`${teams[t].label}: `}</strong>}{`${credit}.`}</p>;
          })}
        </div>
        {(articlesBy(sel.name, edition.articles).length > 0 || sel.instagram) && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingRight: sel.badge ? "40px" : "0" }}>
            {articlesBy(sel.name, edition.articles).length > 0 && <Link className={btn} to={byLink(sel.name, edition.number)} onClick={web ? close : undefined} style={{ "--c": "var(--yellow)", minHeight: "44px", padding: "0 18px", display: "flex", alignItems: "center", background: "var(--ink)", color: "var(--card)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--yellow)", ...btnText }}>Their articles</Link>}
            {sel.instagram && <a className={btn} href={instagramUrl(sel.instagram)} target="_blank" rel="noreferrer" style={{ "--c": "var(--ink)", minHeight: "44px", padding: "0 14px", display: "flex", alignItems: "center", background: "var(--card)", color: "var(--ink)", border: "2px solid var(--ink)", boxShadow: "4px 4px 0 var(--ink)", ...btnText, textTransform: "none" }}><span style={{ fontFamily: FONT.body, fontSize: "13px", letterSpacing: "0", marginRight: "1px" }}>@</span>{`${sel.instagram} ↗`}</a>}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}

export default function Team({ web }) {
  const edition = useEdition(), { members: MEMBERS, teams: TEAMS } = edition;
  const L = layoutFor(edition)[web ? 'web' : 'phone'], T = L.tag, H = L.height;
  useEffect(() => preloadBadges(MEMBERS), [MEMBERS]);
  const self = useRef(null);
  useReveal(self);
  usePauseOffscreen(self);
  const [open, setOpen] = useState(null); // index of the member whose profile is open
  const [leaving, setLeaving] = useState(false); // reduced motion: the card lifting away (card-lift)
  const [morph, setMorph] = useState(null); // { i, dir: 'open' | 'close' }: that tag turning into the profile, or back
  const anim = !calm();
  const busy = useRef(false), openNow = useRef(null), grown = useRef(null), atNow = useRef(null);
  openNow.current = open; // refs, so Esc (useDialogA11y keeps the first close it was given) sees the current state
  const card = useRef(null), face = useRef(null), dim = useRef(null), cover = useRef(null);
  const spotOf = (i) => L.tags.find((t) => t.i === i);
  // the card's spot, measured before it's painted: level with the tag, as central on screen as it can be; on web
  // beside the tag, on the side nearer the page's middle when it fits
  const [cardAt, setCardAt] = useState(null);
  atNow.current = cardAt;
  useLayoutEffect(() => {
    if (open == null || !card.current) return;
    const s = spotOf(open), top = profileTop({ section: self.current, header: L.header, cy: s.cy, height: card.current.offsetHeight, zoom: pageZoom() });
    if (!web) { setCardAt({ i: open, left: Math.round((L.width - L.card.width) / 2), top }); return; }
    const W = L.card.width, gap = T.w / 2 + 32, sides = [s.cx + gap, s.cx - gap - W], fits = sides.filter((x) => x >= 40 && x + W <= 1400);
    setCardAt({ i: open, left: Math.round((fits.length ? fits : sides).sort((a, b) => Math.abs(a + W / 2 - 720) - Math.abs(b + W / 2 - 720))[0]), top });
  }, [open]);
  // the card's transform when it sits exactly on the tag (it grows out of it, and shrinks back into it)
  const onTag = (i) => {
    const s = spotOf(i), W = L.card.width, h = card.current.offsetHeight, c = atNow.current;
    const dx = s.left + T.w / 2 - (c.left + W / 2), dy = s.hang + T.drop + T.h / 2 - (c.top + h / 2);
    return `translate(${dx}px, ${dy}px) scale(${T.w / W}, ${T.h / h}) rotate(${s.tilt}deg)`;
  };
  // the tag's front swings open on the hinge away from where the card goes, so it never covers the card; where that
  // side has no room for it (a tag by the page's edge), on the other
  // one timeline for both: opening, the front swings open while the card waits on the tag (its white inside showing),
  // then the opened card grows into its spot; closing, the card shrinks into the tag, then the front swings shut
  const OPEN = 760, SHUT = 560;
  const swing = (i, dir) => {
    const el = cover.current, s = spotOf(i), c = atNow.current;
    if (!el) return;
    const fade = el.parentElement;
    [el, fade].forEach((n) => n.getAnimations().forEach((x) => x.cancel())); // the last swing's end state
    const away = c.left + L.card.width / 2 > s.cx; // the card goes right: hinge on the left edge
    const left = away ? s.left - T.w >= 0 : !(s.left + 2 * T.w <= L.width);
    el.style.transformOrigin = left ? '0 50%' : '100% 50%';
    const deg = left ? -168 : 168;
    const r = (d) => `rotateY(${d}deg)`;
    const ms = { duration: dir === 'open' ? OPEN : SHUT, fill: 'forwards' };
    const [hold, gone] = left === away ? [0.3, 0.55] : [0.2, 0.36]; // swinging over the card: gone sooner
    if (dir === 'open') {
      el.animate([{ transform: r(0), easing: EASE }, { transform: r(deg * 0.75), offset: 0.3 }, { transform: r(deg), offset: 0.55 }, { transform: r(deg) }], ms);
      fade.animate([{ opacity: 1 }, { opacity: 1, offset: hold }, { opacity: 0, offset: gone }, { opacity: 0 }], ms);
    } else {
      el.animate([{ transform: r(deg) }, { transform: r(deg), offset: 0.5 }, { transform: r(deg * 0.75), offset: 0.62, easing: EASE }, { transform: r(0) }], ms);
      fade.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1, offset: 0.62 }, { opacity: 1 }], ms);
    }
  };
  // open: in one motion the page dims, the tag's front swings open and the card grows out of the tag into its spot
  useLayoutEffect(() => {
    if (!anim || open == null || !cardAt || cardAt.i !== open || grown.current === open || !card.current) return;
    grown.current = open;
    card.current.style.opacity = ''; // it waited hidden for its spot
    const free = () => { busy.current = false; setMorph(null); };
    const tagT = onTag(open);
    card.current.animate([{ transform: tagT }, { transform: tagT, offset: 0.28, easing: EASE }, { transform: 'rotate(-1deg)' }], { duration: OPEN }).finished.then(free, free);
    face.current?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], { duration: OPEN });
    dim.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360 });
    swing(open, 'open');
  }, [open, cardAt]);
  // close runs it backwards: the card shrinks into the tag as the tag's front swings shut over it
  useLayoutEffect(() => {
    if (morph?.dir === 'close') swing(morph.i, 'close');
  }, [morph]);
  const openProfile = (i) => {
    if (busy.current || openNow.current != null) return;
    if (anim) { busy.current = true; grown.current = null; setMorph({ i, dir: 'open' }); }
    setOpen(i);
  };
  const close = () => {
    const i = openNow.current;
    if (i == null || busy.current) return;
    busy.current = true;
    if (!anim || !card.current || !atNow.current) { setLeaving(true); setTimeout(() => { setOpen(null); setLeaving(false); busy.current = false; }, 170); return; }
    face.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
    dim.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: SHUT, fill: 'forwards' });
    const end = () => { [cover.current, cover.current?.parentElement].forEach((n) => n?.getAnimations().forEach((x) => x.cancel())); setOpen(null); setMorph(null); busy.current = false; };
    const tagT = onTag(i);
    card.current.animate([{ transform: 'rotate(-1deg)', easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }, { transform: tagT, offset: 0.5 }, { transform: tagT }], { duration: SHUT, fill: 'forwards' }).finished.then(end, end);
    setMorph({ i, dir: 'close' });
  };
  const count = NUMBER_WORDS[MEMBERS.length] || String(MEMBERS.length);
  const sel = open != null ? MEMBERS[open] : null, spot = sel && spotOf(open), color = sel ? colorOf(sel, TEAMS) : 'var(--ink)';
  const fallback = spot && { left: web ? Math.round(Math.min(Math.max(spot.cx + T.w / 2 + 32, 40), 1400 - L.card.width)) : Math.round((L.width - L.card.width) / 2), top: Math.max(20, Math.min(Math.round(spot.cy - 160), H - 560)) };
  const at = (cardAt && cardAt.i === open && cardAt) || fallback;
  useDialogA11y(sel != null, card, close, 'button[aria-label="Close profile"]');

  return (
    <section ref={self} id="members" style={{ position: "absolute", left: "0", top: `${L.top}px`, width: `${L.width}px`, height: `${H}px` }}>
      <div style={{ position: "absolute", top: "0", height: "2px", background: "var(--ink)", ...L.rule }} />
      <h2 style={{ position: "absolute", margin: "0", fontFamily: FONT.head, fontWeight: "400", textTransform: "uppercase", color: "var(--ink)", ...L.title }}>Meet<br />the team</h2>
      <div style={{ position: "absolute", textAlign: web ? "left" : "right", fontFamily: FONT.mono, color: "var(--ink)", ...L.count }}>{web ? `${count.toUpperCase()} OF US · CLICK A TAG` : <>{count.toUpperCase()} OF US<br />TAP A TAG</>}</div>
      <p style={{ position: "absolute", margin: "0", color: "var(--text)", ...L.blurb }}>one magazine, a meeting every Friday, {count} people who are all doing something else the rest of the week. writing writes the articles, design made this site's look and layout, tech built it, and the heads keep everyone on track.</p>
      <div style={{ position: "absolute", fontFamily: FONT.hand, lineHeight: "1.1", color: "var(--hand)", transform: "rotate(-2deg)", ...L.note }}>nobody here is a professional. that is the point.</div>
      <Snowman web={web} style={L.snowman} />
      {/* the garlands, with a knot where each tag hangs */}
      <svg aria-hidden="true" width={L.width} height={H} viewBox={`0 0 ${L.width} ${H}`} style={{ position: "absolute", left: "0", top: "0", pointerEvents: "none" }} fill="none">
        {L.garlands.map((d) => <path key={d} d={d} strokeWidth={web ? 1.8 : 1.5} strokeLinecap="round" style={{ stroke: "var(--string)" }} />)}
        {L.tags.map((t) => <circle key={t.i} cx={t.cx} cy={t.hang} r={web ? 3 : 2.5} style={{ fill: "var(--string)" }} />)}
      </svg>
      {/* each team's label where its tags start */}
      {L.labels.map((l) => (
        <div key={l.team} style={{ position: "absolute", left: `${l.x}px`, top: `${l.y}px`, display: "flex", alignItems: "center", gap: web ? "10px" : "8px", fontFamily: FONT.mono, fontWeight: "700", fontSize: L.label, letterSpacing: web ? "1.4px" : "1px", textTransform: "uppercase", color: "var(--ink)", whiteSpace: "nowrap" }}>
          <span style={{ width: web ? "14px" : "12px", height: web ? "14px" : "12px", boxSizing: "border-box", borderRadius: "50%", border: "1.5px solid var(--ink)", background: TEAMS[l.team].color }} />
          {TEAMS[l.team].label}<span style={{ color: "var(--grey)" }}>{l.count}</span>
        </div>
      ))}
      {L.tags.map((t) => <Tag key={MEMBERS[t.i].name} m={MEMBERS[t.i]} t={t} T={T} web={web} color={colorOf(MEMBERS[t.i], TEAMS)} onOpen={() => openProfile(t.i)} state={morph?.i === t.i ? 'morph' : open === t.i ? 'gone' : null} cover={cover} />)}
      {/* profile over a dimmed section */}
      {sel && (
        <>
          <button ref={dim} className={anim ? undefined : leaving ? 'fade-out' : 'fade-in'} onClick={close} aria-label="Close profile" style={{ position: "absolute", left: "0", top: "0", width: `${L.width}px`, height: `${H}px`, border: "0", padding: "0", background: L.dim, cursor: web ? "default" : undefined, zIndex: "4" }} />
          <Profile sel={sel} at={at} L={L} color={color} edition={edition} web={web} anim={anim} leaving={leaving} hidden={anim && grown.current !== open} cardRef={card} faceRef={face} close={close} turnKey={open} />
        </>
      )}
    </section>
  );
}
