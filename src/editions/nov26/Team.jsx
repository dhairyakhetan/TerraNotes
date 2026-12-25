// November's "Meet the team" (FallHome.jsx), from the design: "Quick, Before Fall Leaves!", then "Meet the … Team!"
// round four maple leaves, each cut out of an autumn photo with the team's name in gold script. Tap a leaf and that
// team's polaroids drop in underneath; tap a polaroid (or a Head) for their profile in a themed pop-up (photo, team,
// what they made, bio, Instagram).
// LEAVES: the four teams (key: the team in team.js), each leaf's photo, tilt and spot (WEB / PHONE: x, y, size in px),
// sized so the whole section fits one screen.
// LEADS: who leads which team (a tape on their polaroid and profile).
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { portalRoot, flag } from '../../lib/dom.js';
import { calm } from '../../lib/motion.js';
import { C, F, img, Slot, Tape, Modal, CloseButton } from './kit.jsx';
import { teamsOf, initials, instagramUrl } from '../../lib/format.js';
import { Crown, Badge } from '../../shared/TeamSection.jsx';

// LEADS: name → { team: their label in that team }
export const LEADS = { 'Diya Choudhury': { design: 'Head of Design' }, 'Divya Rathi': { writing: 'Head of Writing' }, 'Dhairya Khetan': { tech: 'Head of Tech' }, 'Dhwani Sethia': { insta: 'Head of Instagram' } };
const leadIn = (name, team) => LEADS[name]?.[team]; // their label in this team's box
const leadAll = (name) => Object.values(LEADS[name] || {}).join(' · '); // every label, for their profile
// each team's polaroids arrive their own way (fall.css .fall-reveal-<key>), one after another
// alternating: tilted left, right, left, right, and stepping high, low, high, low across the section (two columns on phones)
const LEAVES = [
  { key: 'design', name: 'Design', src: img('leaves-1.webp'), r: -12 },
  { key: 'tech', name: 'Tech', src: img('leaves-2.webp'), r: 12 },
  { key: 'insta', name: 'Instagram', src: img('leaves-3.webp'), r: -12 },
  { key: 'writing', name: 'Writing', src: img('leaves-4.webp'), r: 12 },
  { key: 'heads', name: 'Heads', src: img('leaves-5.webp'), r: -12 },
];
const WEB = { w: 1060, h: 700, meet: [40, 10, 92], team: [744, 584, 96], at: [[8, 170, 216], [220, 300, 216], [432, 170, 216], [644, 300, 216], [856, 170, 216]] };
const PHONE = { w: 354, h: 668, meet: [4, 6, 44], team: [188, 580, 56], at: [[8, 72, 164], [182, 152, 164], [8, 264, 164], [182, 344, 164], [8, 456, 164]] };
// crown: true in team.js → the site's crown on their photo in the profile card only (top right: a lead's tape has the top
// left), mirrored to tilt in; their badge, too, shows only in the profile card
const CrownOn = () => <span aria-hidden="true" style={{ position: "absolute", top: "6px", right: "34px", zIndex: "7", transform: "scaleX(-1)" }}><Crown /></span>;
const TILTS = [-4, 3, -2, 5, -5, 2, -3];
const TAPES = ['kraft', 'cream', 'amber', 'kraft'];
const FLOATS = ['fall-float', 'fall-float-b', 'fall-float-c'];

// a maple leaf (100 × 100) pointing up, its stem curling down to the right: one side's points, mirrored
const HALF = [[50, 2], [53, 10], [57, 7], [57, 17], [62, 13], [60, 25], [64, 23], [61, 35], [67, 30], [69, 23], [74, 28], [80, 19], [82, 27], [91, 23], [86, 33], [96, 36], [87, 43], [93, 48], [79, 51], [70, 54], [77, 58], [86, 62], [76, 65], [78, 73], [68, 69], [62, 76], [58, 67], [52, 70]];
const LEAF = `M${[...HALF, ...HALF.slice(1).reverse().map(([x, y]) => [100 - x, y])].map(([x, y]) => `${x} ${y}`).join(' L')} Z`;
const STEM = 'M49 66 Q54 82 64 97 L68 95.5 Q58 81 53 66 Z';

// one leaf: the photo cut to its shape, and the team's name pressed into it: it lies across the leaf, tilts with it and
// bends a little with its surface (a text path), cream with a dark edge, over a slightly darker centre so it reads
function LeafArt({ leaf }) {
  const id = useId().replace(/:/g, '');
  const fs = Math.min(17, 66 / (leaf.name.length * 0.52)); // long names get smaller to stay inside the leaf
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <clipPath id={`${id}m`}><path d={LEAF} /><path d={STEM} /></clipPath>
        <radialGradient id={`${id}d`} cx="50%" cy="46%" r="40%"><stop offset="0" stopColor="#1a0e06" stopOpacity=".5" /><stop offset=".7" stopColor="#1a0e06" stopOpacity=".2" /><stop offset="1" stopColor="#1a0e06" stopOpacity="0" /></radialGradient>
        <path id={`${id}t`} d="M14 51 Q50 43 86 51" />
        <filter id={`${id}s`} x="-10%" y="-40%" width="120%" height="180%"><feDropShadow dx="0" dy=".6" stdDeviation=".7" floodColor="#1a0e06" floodOpacity=".8" /></filter>
      </defs>
      <g clipPath={`url(#${id}m)`}>
        <rect width="100" height="100" style={{ fill: C.brown }} />
        <image href={leaf.src} width="100" height="100" preserveAspectRatio="xMidYMid slice" />
        <rect width="100" height="100" style={{ fill: `url(#${id}d)` }} />
      </g>
      <path d={LEAF} style={{ fill: "none", stroke: "rgba(40,20,8,.55)", strokeWidth: ".8", strokeLinejoin: "round" }} />
      <text filter={`url(#${id}s)`} style={{ fontFamily: F.play, fontStyle: "italic", fontWeight: "600", fontSize: `${fs}px`, fill: "#fff6e6", stroke: "rgba(26,14,6,.7)", strokeWidth: ".5", paintOrder: "stroke", letterSpacing: ".2px" }}>
        <textPath href={`#${id}t`} startOffset="50%" textAnchor="middle">{leaf.name}</textPath>
      </text>
    </svg>
  );
}

function MapleLeaf({ leaf, at, pressed, onPick }) {
  return (
    <button type="button" className="fall-leafbtn" onClick={(e) => onPick(e.currentTarget)} aria-pressed={pressed} aria-haspopup="dialog" aria-label={`Show the ${leaf.name} team`} style={{ all: "unset", cursor: "pointer", position: "absolute", left: `${at[0]}px`, top: `${at[1]}px`, width: `${at[2]}px`, height: `${at[2]}px`, rotate: `${leaf.r}deg`, zIndex: "2", visibility: pressed ? "hidden" : "visible" }}>
      <LeafArt leaf={leaf} />
    </button>
  );
}

// a team, opened from its leaf: the leaf itself turns into the box. One element starts clipped to the leaf's outline, at
// the leaf's spot and tilt, showing the leaf's photo; in one motion its outline stretches out to the box's edges (every
// point of the leaf slides out to the box's edge, a clip-path morph), it straightens and moves to the middle of the window,
// the photo darkens, and the team's polaroids come in. Closing runs it back into the leaf. Esc, the ✕ or a click outside
// closes it (not while a member's profile is open over it). Reduced motion: it simply opens and closes.
const EASE = 'cubic-bezier(.22,1,.36,1)';
// the box, sized to each team (this edition's teams don't change): web [columns, width]; phones: two columns, full width
const SIZE = { writing: [5, 1000], design: [5, 1000], tech: [2, 480], insta: [2, 480], heads: [2, 480] };
const PTS = [...HALF, ...HALF.slice(1).reverse().map(([x, y]) => [100 - x, y])]; // the leaf's outline (0-100), clockwise from its tip
// the two clip-path polygons (px in the box): the leaf (size s, centred on the box) and the box's own edge, point for point,
// with the box's corners added as extra points (in the leaf they sit on top of a neighbour, so they don't show)
function shapes(W, H, s) {
  const cx = W / 2, cy = H / 2, ang = ([x, y]) => Math.atan2(y - 50, x - 50);
  const pts = PTS.map((p) => ({ leaf: [cx + ((p[0] - 50) * s) / 100, cy + ((p[1] - 50) * s) / 100], a: ang(p) }));
  const edge = (a) => { const dx = Math.cos(a), dy = Math.sin(a), t = Math.min(cx / Math.abs(dx || 1e-9), cy / Math.abs(dy || 1e-9)); return [cx + dx * t, cy + dy * t]; };
  pts.forEach((p) => { p.box = edge(p.a); });
  for (const [x, y] of [[W, 0], [W, H], [0, H], [0, 0]]) { // corners: after the outline point just before their angle
    const a = Math.atan2(y - cy, x - cx), norm = (v) => (v - pts[0].a + 4 * Math.PI) % (2 * Math.PI);
    let i = 0; while (i + 1 < pts.length && norm(pts[i + 1].a) <= norm(a)) i++;
    pts.splice(i + 1, 0, { leaf: pts[i].leaf, box: [x, y], a });
  }
  const poly = (k) => `polygon(${pts.map((p) => `${p[k][0].toFixed(1)}px ${p[k][1].toFixed(1)}px`).join(', ')})`;
  return [poly('leaf'), poly('box')];
}
function TeamBox({ leaf, crew, from, web, profileOpen, onOpen, onClose }) {
  const box = useRef(null), photo = useRef(null), shade = useRef(null), back = useRef(null), inner = useRef(null), shut = useRef(null), closing = useRef(false);
  const [cols, width] = web ? SIZE[leaf.key] || [4, 840] : [2, null];
  // where the leaf is, relative to the box (its tilt undone: the box turns as it goes)
  const start = () => {
    const r = from.getBoundingClientRect(), e = box.current.getBoundingClientRect(), t = (Math.abs(leaf.r) * Math.PI) / 180;
    const s = r.width / (Math.cos(t) + Math.sin(t));
    const [leafShape, boxShape] = shapes(e.width, e.height, s);
    start.last = { sw: s };
    return { move: `translate(${r.left + r.width / 2 - (e.left + e.width / 2)}px, ${r.top + r.height / 2 - (e.top + e.height / 2)}px) rotate(${leaf.r}deg)`, leafShape, boxShape };
  };
  const run = (forward, done) => {
    const { move, leafShape, boxShape } = start(), ease = forward ? 'cubic-bezier(.16,1,.3,1)' : 'cubic-bezier(.55,0,.8,.3)', ms = forward ? 440 : 300;
    const k = (a, b) => (forward ? [a, b] : [b, a]);
    box.current.animate(k({ transform: move, clipPath: leafShape }, { transform: 'none', clipPath: boxShape }), { duration: ms, easing: ease, fill: 'forwards' }).onfinish = done;
    // the photo keeps the leaf's scale at the start (the leaf showed it at its own size), so its texture grows with the box
    const { sw } = start.last, e = box.current.getBoundingClientRect(), z = Math.max(0.05, sw / Math.max(e.width, e.height));
    photo.current.animate(k({ opacity: 1, transform: `scale(${z})` }, { opacity: 0.35, transform: 'scale(1)' }), { duration: ms, easing: ease, fill: 'forwards' });
    shade.current.animate(k({ opacity: 0 }, { opacity: 1 }), { duration: ms, easing: ease, fill: 'forwards' });
    back.current.animate(k({ opacity: 0 }, { opacity: 1 }), { duration: forward ? 360 : ms, easing: 'ease-out', fill: 'forwards' });
    inner.current.animate(forward ? [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0, offset: 0.25 }, { opacity: 0 }], { duration: ms, fill: 'forwards' });
    box.current.style.boxShadow = 'none'; // shadow back once it has landed (open), gone while it shrinks (close)
  };
  useEffect(() => { flag('tnTeambox', '1'); return () => flag('tnTeambox', null); }, []); // the window's leaves rest while it's open
  useLayoutEffect(() => {
    shut.current?.focus({ preventScroll: true });
    if (!calm()) run(true, () => { box.current.getAnimations().forEach((a) => { a.commitStyles?.(); a.cancel(); }); box.current.style.clipPath = 'none'; box.current.style.boxShadow = '0 30px 80px rgba(0,0,0,.6)'; });
  }, []);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (calm()) { onClose(); return; }
    box.current.style.clipPath = '';
    run(false, onClose);
  };
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape' && !profileOpen) { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', key, true);
    return () => document.removeEventListener('keydown', key, true);
  }, [profileOpen]);
  return createPortal(
    <div className="fall" role="dialog" aria-modal="true" aria-label={`The ${leaf.name} team`} style={{ position: "fixed", inset: "0", zIndex: "250", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 16px", boxSizing: "border-box" }}>
      <div ref={back} onClick={close} style={{ position: "absolute", inset: "0", background: "rgba(20,12,6,.8)", cursor: "zoom-out" }} />
      <div ref={box} style={{ position: "relative", width: width ? `min(${width}px, 100%)` : "100%", maxHeight: "calc(100dvh - 48px)", display: "flex", flexDirection: "column", borderRadius: "16px", overflow: "hidden", background: "#2a1a10", boxShadow: "0 30px 80px rgba(0,0,0,.6)", transformOrigin: "50% 50%", willChange: "transform, clip-path" }}>
        <img ref={photo} src={leaf.src} alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", opacity: ".35", transformOrigin: "50% 50%" }} />
        <div ref={shade} style={{ position: "absolute", inset: "0", background: "linear-gradient(rgba(30,16,8,.55), rgba(30,16,8,.85))" }} />
        <div ref={inner} style={{ position: "relative", display: "flex", flexDirection: "column", gap: "24px", padding: "24px 24px 32px", overflowY: "auto", overscrollBehavior: "contain" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            <h3 style={{ margin: "0", fontFamily: F.play, fontStyle: "italic", fontWeight: "600", fontSize: web ? "40px" : "32px", lineHeight: "1.1", color: "#fff6e6", textTransform: "none", letterSpacing: "0" }}>{leaf.name}</h3>
            <button ref={shut} type="button" onClick={close} aria-label="Close the team" style={{ all: "unset", cursor: "pointer", flex: "none", width: "44px", height: "44px", borderRadius: "50%", background: C.orange, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: web ? "28px 24px" : "24px 16px", padding: "8px 4px 4px" }}>
            {crew.map((m, j) => <Card key={m.name} m={m} j={j} team={leaf.key} onOpen={() => onOpen(m)} />)}
          </div>
        </div>
      </div>
    </div>,
    portalRoot(),
  );
}

// a member's square photo; someone who has left shows their initials instead
function Face({ m }) {
  if (!m.left) return <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />;
  return <div style={{ aspectRatio: "1 / 1", background: "#cfdde6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F.fell, fontSize: "64px", lineHeight: "1", color: "#4e5d66" }}>{initials(m.name)}</div>;
}

// the profile pop-up
export function Profile({ m, teams, onClose }) {
  const list = teamsOf(m).map((k) => teams[k]).filter(Boolean);
  const made = m.credit || list.find((t) => t.credit)?.credit;
  return (
    <Modal label={`${m.name}, ${m.role}`} onClose={onClose} width={660}>
      <div style={{ position: "relative", background: C.polaroid, padding: "16px", rotate: "-1.2deg", boxShadow: "0 30px 80px rgba(0,0,0,.6)", color: C.ink, display: "flex", flexWrap: "wrap", gap: "16px 24px" }}>
        <div style={{ position: "relative", flex: "1 1 240px", maxWidth: "320px", margin: "0 auto" }}>
          <Face m={m} />
          {LEADS[m.name] && <Tape style={{ top: "-10px", left: "-10px", rotate: "-8deg", fontSize: "13px" }}>{leadAll(m.name)}</Tape>}
          {m.crown && <CrownOn />}
        </div>
        <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
          <div style={{ fontFamily: F.fell, fontSize: "34px", lineHeight: "1.05", color: C.brown }}>{m.name}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {list.map((t) => <span key={t.label} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "3px 8px", borderRadius: "999px", background: "#e7c9a4", fontFamily: F.ui, fontSize: "12px", fontWeight: "600", letterSpacing: ".04em", textTransform: "uppercase" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: t.color }} />{t.label}</span>)}
          </div>
          {made && <div style={{ fontFamily: F.hand, fontSize: "22px", lineHeight: "1.15", color: C.rust }}>{made}</div>}
          <p style={{ margin: "0", fontFamily: F.lora, fontStyle: "italic", fontSize: "16px", lineHeight: "1.55" }}>{m.bio || '[a few words about them]'}</p>
          {m.instagram && <a href={instagramUrl(m.instagram)} target="_blank" rel="noreferrer" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontFamily: F.ui, fontWeight: "600", fontSize: "14px", color: C.brown, textDecoration: "underline", textUnderlineOffset: "4px" }}>@{m.instagram} ↗</a>}
        </div>
        {m.badge && <Badge b={m.badge} />}
        <CloseButton onClose={onClose} style={{ top: "-14px", right: "-12px" }} />
      </div>
    </Modal>
  );
}

// a member's polaroid: a button that opens their profile
function Card({ m, j, team, onOpen }) {
  return (
    <span className={`fall-reveal fall-reveal-${team}`} style={{ display: "block", justifySelf: "center", width: "100%", maxWidth: "230px", animationDelay: `${180 + j * 45}ms` }}>
    <button type="button" className={`fall-card ${FLOATS[j % 3]} dz`} onClick={onOpen} aria-label={`${m.name}: open profile`} style={{ all: "unset", cursor: "pointer", display: "block", position: "relative", justifySelf: "center", width: "100%", maxWidth: "230px", background: C.polaroid, padding: "8px 8px 8px", boxSizing: "border-box", rotate: `${TILTS[j % TILTS.length]}deg`, boxShadow: "0 14px 28px rgba(0,0,0,.5)" }}>
      {leadIn(m.name, team) && <Tape style={{ top: "-12px", left: "-10px", rotate: "-10deg" }}>{leadIn(m.name, team)}</Tape>}
      <span style={{ display: "block", position: "relative" }}>
        <Face m={m} />
      </span>
      <span style={{ display: "block", paddingTop: "8px", textAlign: "center", fontFamily: F.fell, fontSize: "16px", color: C.brown, lineHeight: "1.2" }}>{m.name}</span>
    </button>
    </span>
  );
}

export default function Team({ web, members, teams, onOpen, profileOpen }) {
  const [open, setOpen] = useState(null); // { i, from: the leaf's button }
  const section = useRef(null);
  useEffect(() => { // fetch the team's photos once the section is near, so a box never opens on blank polaroids
    const el = section.current; if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); members.forEach((m) => { if (m.photo) { const i = new Image(); i.src = m.photo; } }); }, { rootMargin: '800px 0px' });
    io.observe(el); return () => io.disconnect();
  }, [members]);
  const L = web ? WEB : PHONE;
  const cur = open ? LEAVES[open.i] : null;
  const crew = cur ? members.filter((m) => teamsOf(m).includes(cur.key)).sort((a, b) => (leadIn(b.name, cur.key) ? 1 : 0) - (leadIn(a.name, cur.key) ? 1 : 0)) : [];
  return (
    <>
      <section id="members" ref={section} style={{ scrollMarginTop: "var(--nav-h, 0px)", background: C.paper, padding: web ? "36px 0 24px" : "24px 16px 20px", overflow: "hidden" }}>
        <h2 style={{ margin: "0 0 8px", textAlign: "center", fontFamily: F.play, fontWeight: "400", fontSize: web ? "52px" : "28px", lineHeight: "1.1", color: "#2f2a28", textTransform: "none", letterSpacing: "0", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Quick, Before Fall Leaves!</h2>
        <div style={{ position: "relative", width: `${L.w}px`, height: `${L.h}px`, margin: "0 auto" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: `${L.meet[0]}px`, top: `${L.meet[1]}px`, fontFamily: F.play, fontSize: `${L.meet[2]}px`, lineHeight: "1", color: "#2f2a28", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Meet the</div>
          {LEAVES.map((l, i) => <MapleLeaf key={l.key} leaf={l} at={L.at[i]} pressed={open?.i === i} onPick={(from) => setOpen({ i, from })} />)}
          <div aria-hidden="true" style={{ position: "absolute", left: `${L.team[0]}px`, top: `${L.team[1]}px`, fontFamily: F.play, fontSize: `${L.team[2]}px`, lineHeight: "1", color: "#2f2a28", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Team!</div>
        </div>
        <p style={{ margin: "0", textAlign: "center", fontFamily: F.hand, fontSize: "22px", color: C.brown }}>tap a leaf to meet a team</p>
      </section>
      {cur && <TeamBox key={cur.key} leaf={cur} crew={crew} from={open.from} web={web} profileOpen={profileOpen} onOpen={onOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
