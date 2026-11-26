// November's "Meet the team" (FallHome.jsx), from the design: "Quick, Before Fall Leaves!", then "Meet the … Team!"
// round four maple leaves, each cut out of an autumn photo with the team's name in gold script. Tap a leaf and that
// team's polaroids drop in underneath; tap a polaroid (or a Head) for their profile in a themed pop-up (photo, team,
// what they made, bio, Instagram).
// LEAVES: the four teams (key: the team in team.js), each leaf's photo, tilt and spot (WEB / PHONE: x, y, size in px),
// sized so the whole section fits one screen.
// LEADS: who leads which team (a tape on their polaroid and profile).
import { useEffect, useId, useRef, useState } from 'react';
import { calm } from '../../lib/motion.js';
import { C, F, img, Slot, Tape, Modal, CloseButton } from './kit.jsx';
import { teamsOf, instagramUrl } from '../../lib/format.js';
import { Crown, Badge } from '../../shared/TeamSection.jsx';

export const LEADS = { 'Diya Choudhury': 'Head of Design', 'Dhairya Khetan': 'Head of Tech', 'Dhwani Sethia': 'Head of Instagram' };
// each team's polaroids arrive their own way (fall.css .fall-reveal-<key>), one after another
// alternating: tilted left, right, left, right, and stepping high, low, high, low across the section (two columns on phones)
const LEAVES = [
  { key: 'design', name: 'Design', src: img('leaves-1.webp'), r: -12 },
  { key: 'tech', name: 'Tech', src: img('leaves-2.webp'), r: 12 },
  { key: 'insta', name: 'Instagram', src: img('leaves-3.webp'), r: -12 },
  { key: 'writing', name: 'Writing', src: img('leaves-4.webp'), r: 12 },
];
const WEB = { w: 1060, h: 700, meet: [40, 10, 92], team: [744, 584, 96], at: [[40, 160, 250], [290, 300, 250], [540, 160, 250], [790, 300, 250]] };
const PHONE = { w: 354, h: 584, meet: [4, 6, 44], team: [188, 512, 56], at: [[8, 72, 164], [182, 152, 164], [8, 264, 164], [182, 344, 164]] };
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
function MapleLeaf({ leaf, at, pressed, onPick }) {
  const id = useId().replace(/:/g, '');
  const fs = Math.min(17, 66 / (leaf.name.length * 0.52)); // long names get smaller to stay inside the leaf
  return (
    <button type="button" className="fall-leafbtn" onClick={onPick} aria-pressed={pressed} aria-label={`Show the ${leaf.name} team`} style={{ all: "unset", cursor: "pointer", position: "absolute", left: `${at[0]}px`, top: `${at[1]}px`, width: `${at[2]}px`, height: `${at[2]}px`, rotate: `${leaf.r}deg`, zIndex: "2" }}>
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
    </button>
  );
}

// the profile pop-up
export function Profile({ m, teams, onClose }) {
  const list = teamsOf(m).map((k) => teams[k]).filter(Boolean);
  const made = m.credit || list.find((t) => t.credit)?.credit;
  return (
    <Modal label={`${m.name}, ${m.role}`} onClose={onClose} width={660}>
      <div style={{ position: "relative", background: C.polaroid, padding: "16px", rotate: "-1.2deg", boxShadow: "0 30px 80px rgba(0,0,0,.6)", color: C.ink, display: "flex", flexWrap: "wrap", gap: "16px 24px" }}>
        <div style={{ position: "relative", flex: "1 1 240px", maxWidth: "320px", margin: "0 auto" }}>
          <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
          {LEADS[m.name] && <Tape style={{ top: "-10px", left: "-10px", rotate: "-8deg", fontSize: "13px" }}>{LEADS[m.name]}</Tape>}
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
    <span className={`fall-reveal fall-reveal-${team}`} style={{ display: "block", justifySelf: "center", width: "100%", maxWidth: "230px", animationDelay: `${j * 90}ms` }}>
    <button type="button" className={`fall-card ${FLOATS[j % 3]} dz`} onClick={onOpen} aria-label={`${m.name}: open profile`} style={{ all: "unset", cursor: "pointer", display: "block", position: "relative", justifySelf: "center", width: "100%", maxWidth: "230px", background: C.polaroid, padding: "8px 8px 8px", boxSizing: "border-box", rotate: `${TILTS[j % TILTS.length]}deg`, boxShadow: "0 14px 28px rgba(0,0,0,.5)" }}>
      {LEADS[m.name] && <Tape style={{ top: "-12px", left: "-10px", rotate: "-10deg" }}>{LEADS[m.name]}</Tape>}
      <span style={{ display: "block", position: "relative" }}>
        <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
      </span>
      <span style={{ display: "block", paddingTop: "8px", textAlign: "center", fontFamily: F.fell, fontSize: "16px", color: C.brown, lineHeight: "1.2" }}>{m.name}</span>
    </button>
    </span>
  );
}

export default function Team({ web, members, teams, onOpen }) {
  const [team, setTeam] = useState(-1);
  const panel = useRef(null);
  useEffect(() => { if (team >= 0) panel.current?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' }); }, [team]); // bring the team into view, its top under the nav
  const L = web ? WEB : PHONE;
  const cur = team >= 0 ? LEAVES[team] : null;
  const crew = cur ? members.filter((m) => teamsOf(m).includes(cur.key)).sort((a, b) => (LEADS[b.name] ? 1 : 0) - (LEADS[a.name] ? 1 : 0)) : [];
  return (
    <>
      <section id="members" style={{ scrollMarginTop: "var(--nav-h, 0px)", background: C.paper, padding: web ? "36px 0 24px" : "24px 16px 20px", overflow: "hidden" }}>
        <h2 style={{ margin: "0 0 8px", textAlign: "center", fontFamily: F.play, fontWeight: "400", fontSize: web ? "52px" : "28px", lineHeight: "1.1", color: "#2f2a28", textTransform: "none", letterSpacing: "0", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Quick, Before Fall Leaves!</h2>
        <div style={{ position: "relative", width: `${L.w}px`, height: `${L.h}px`, margin: "0 auto" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: `${L.meet[0]}px`, top: `${L.meet[1]}px`, fontFamily: F.play, fontSize: `${L.meet[2]}px`, lineHeight: "1", color: "#2f2a28", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Meet the</div>
          {LEAVES.map((l, i) => <MapleLeaf key={l.key} leaf={l} at={L.at[i]} pressed={team === i} onPick={() => setTeam(team === i ? -1 : i)} />)}
          <div aria-hidden="true" style={{ position: "absolute", left: `${L.team[0]}px`, top: `${L.team[1]}px`, fontFamily: F.play, fontSize: `${L.team[2]}px`, lineHeight: "1", color: "#2f2a28", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Team!</div>
        </div>
        <p style={{ margin: "0", textAlign: "center", fontFamily: F.hand, fontSize: "22px", color: C.brown }}>tap a leaf to meet a team</p>
      </section>
      {cur && (
        <section key={cur.key} ref={panel} id="team-grid" aria-live="polite" aria-label={`${cur.name} team`} className="fall-in" style={{ scrollMarginTop: "var(--nav-h, 0px)", background: "#4a2a18", backgroundImage: "radial-gradient(ellipse 70% 60% at 50% 20%, rgba(242,165,22,.12), rgba(242,165,22,0) 70%)", padding: "36px 16px 48px" }}>
          <div style={{ maxWidth: "1040px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <h3 style={{ margin: "0", fontFamily: F.play, fontWeight: "500", fontSize: "44px", color: "#f2f1eb", textTransform: "none", letterSpacing: "0" }}>{cur.name}</h3>
              <button type="button" onClick={() => setTeam(-1)} style={{ all: "unset", cursor: "pointer", minHeight: "44px", padding: "0 16px", border: `1.5px solid ${C.sand}`, borderRadius: "999px", display: "flex", alignItems: "center", fontFamily: F.ui, fontSize: "13px", color: C.sand }}>Close</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "32px 24px", paddingTop: "8px" }}>
              {crew.map((m, j) => <Card key={m.name} m={m} j={j} team={cur.key} onOpen={() => onOpen(m)} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
