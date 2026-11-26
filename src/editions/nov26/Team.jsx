// November's "Meet the team" (FallHome.jsx), from the design: "Quick, Before Fall Leaves!", then "Meet the … Team!"
// round four maple leaves, each cut out of an autumn photo with the team's name in gold script. Tap a leaf and that
// team's polaroids drop in underneath; tap a polaroid (or a Head) for their profile in a themed pop-up (photo, team,
// what they made, bio, Instagram).
// LEAVES: the four teams (key: the team in team.js), each leaf's photo, tilt and spot (WEB / PHONE: x, y, size in px).
// LEADS: who leads which team (a tape on their polaroid and profile).
import { useEffect, useId, useRef, useState } from 'react';
import { calm } from '../../lib/motion.js';
import SketchTape from './SketchTape.jsx';
import { C, F, img, file, Slot, Tape, Modal, CloseButton } from './kit.jsx';
import { teamsOf, instagramUrl } from '../../lib/format.js';
import { Crown, Badge } from '../../shared/TeamSection.jsx';

export const LEADS = { 'Diya Choudhury': 'Head of Design', 'Dhairya Khetan': 'Head of Tech', 'Dhwani Sethia': 'Head of Instagram' };
// each team's polaroids arrive their own way (fall.css .fall-reveal-<key>), one after another
const LEAVES = [
  { key: 'design', name: 'Design', src: file('/editions/oct26/photos/sun-through-leaves.webp'), tint: "sepia(.85) saturate(2.4) hue-rotate(-18deg) contrast(1.15) brightness(.72)", r: 12, tr: -18 },
  { key: 'tech', name: 'Tech', src: img('leaf-pile.jpg'), tint: "saturate(1.1)", r: -20, tr: 32 },
  { key: 'insta', name: 'Instagram', src: file('/editions/oct26/photos/misty-hills.webp'), tint: "sepia(1) saturate(2.6) hue-rotate(-14deg) contrast(1.35) brightness(.55)", r: -8, tr: 40 },
  { key: 'writing', name: 'Writing', src: file('/editions/oct26/photos/sky-on-fire.webp'), tint: "sepia(.4) saturate(1.5) hue-rotate(-8deg) contrast(1.1) brightness(.85)", r: 10, tr: -62 },
];
const WEB = { w: 1100, h: 860, meet: [40, 40, 110], team: [720, 700, 130], at: [[560, -10, 400], [30, 230, 360], [270, 470, 360], [700, 370, 350]], name: 50 };
const PHONE = { w: 354, h: 600, meet: [4, 10, 50], team: [178, 520, 64], at: [[150, 20, 210], [-10, 160, 200], [10, 360, 200], [170, 290, 190]], name: 30 };
// crown: true in team.js → the site's crown on their photo, top right (a lead's tape has the top left), mirrored to tilt in
const CrownOn = ({ small }) => <span aria-hidden="true" style={{ position: "absolute", top: small ? "4px" : "6px", right: small ? "30px" : "34px", zIndex: "7", transform: `scaleX(-1)${small ? ' scale(.8)' : ''}` }}><Crown /></span>;
const TILTS = [-4, 3, -2, 5, -5, 2, -3];
const TAPES = ['kraft', 'cream', 'amber', 'kraft'];
const FLOATS = ['fall-float', 'fall-float-b', 'fall-float-c'];

// a maple leaf (100 × 100) pointing up, its stem curling down to the right: one side's points, mirrored
const HALF = [[50, 2], [53, 10], [57, 7], [57, 17], [62, 13], [60, 25], [64, 23], [61, 35], [67, 30], [69, 23], [74, 28], [80, 19], [82, 27], [91, 23], [86, 33], [96, 36], [87, 43], [93, 48], [79, 51], [70, 54], [77, 58], [86, 62], [76, 65], [78, 73], [68, 69], [62, 76], [58, 67], [52, 70]];
const LEAF = `M${[...HALF, ...HALF.slice(1).reverse().map(([x, y]) => [100 - x, y])].map(([x, y]) => `${x} ${y}`).join(' L')} Z`;
const STEM = 'M49 66 Q54 82 64 97 L68 95.5 Q58 81 53 66 Z';

function MapleLeaf({ leaf, at, size, pressed, onPick }) {
  const id = useId().replace(/:/g, '');
  return (
    <button type="button" className="fall-leafbtn" onClick={onPick} aria-pressed={pressed} aria-label={`Show the ${leaf.name} team`} style={{ all: "unset", cursor: "pointer", position: "absolute", left: `${at[0]}px`, top: `${at[1]}px`, width: `${at[2]}px`, height: `${at[2]}px`, rotate: `${leaf.r}deg`, zIndex: "2" }}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" aria-hidden="true" style={{ display: "block", overflow: "visible" }}>
        <defs><clipPath id={`${id}m`}><path d={LEAF} /><path d={STEM} /></clipPath></defs>
        <g clipPath={`url(#${id}m)`}>
          <rect width="100" height="100" style={{ fill: C.brown }} />
          <image href={leaf.src} width="100" height="100" preserveAspectRatio="xMidYMid slice" style={{ filter: leaf.tint }} />
        </g>
      </svg>
      <span style={{ position: "absolute", left: "0", right: "0", top: "38%", textAlign: "center", fontFamily: F.script, fontSize: `${size}px`, color: C.gold, rotate: `${leaf.tr - leaf.r}deg`, textShadow: "0 2px 6px rgba(20,10,4,.7)", pointerEvents: "none" }}>{leaf.name}</span>
    </button>
  );
}

// the profile pop-up
export function Profile({ m, teams, onClose }) {
  const list = teamsOf(m).map((k) => teams[k]).filter(Boolean);
  const made = m.credit || list.find((t) => t.credit)?.credit;
  return (
    <Modal label={`${m.name}, ${m.role}`} onClose={onClose} width={660}>
      <div style={{ position: "relative", background: C.polaroid, padding: "16px", rotate: "-1.2deg", boxShadow: "0 30px 80px rgba(0,0,0,.6)", color: C.ink, display: "flex", flexWrap: "wrap", gap: "18px 22px" }}>
        <SketchTape w={120} h={34} rot={-6} tone="kraft" style={{ top: "-16px", left: "40px" }} />
        <SketchTape w={100} h={30} rot={-38} tone="amber" style={{ bottom: "6px", left: "-26px" }} />
        <div style={{ position: "relative", flex: "1 1 240px", maxWidth: "320px", margin: "0 auto" }}>
          <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
          {LEADS[m.name] && <Tape style={{ top: "-10px", left: "-10px", rotate: "-8deg", fontSize: "13px" }}>{LEADS[m.name]}</Tape>}
          {m.crown && <CrownOn />}
        </div>
        <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}>
          <div style={{ fontFamily: F.fell, fontSize: "34px", lineHeight: "1.05", color: C.brown }}>{m.name}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {list.map((t) => <span key={t.label} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "3px 10px", borderRadius: "999px", background: "#e7c9a4", fontFamily: F.ui, fontSize: "12px", fontWeight: "600", letterSpacing: ".04em", textTransform: "uppercase" }}><span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: t.color }} />{t.label}</span>)}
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
    <button type="button" className={`fall-card ${FLOATS[j % 3]} dz`} onClick={onOpen} aria-label={`${m.name}: open profile`} style={{ all: "unset", cursor: "pointer", display: "block", position: "relative", justifySelf: "center", width: "100%", maxWidth: "230px", background: C.polaroid, padding: "9px 9px 10px", boxSizing: "border-box", rotate: `${TILTS[j % TILTS.length]}deg`, boxShadow: "0 14px 28px rgba(0,0,0,.5)" }}>
      <SketchTape w={78} h={24} rot={j % 2 ? 6 : -5} tone={TAPES[j % 4]} curl={j % 2 ? 'left' : 'right'} style={{ top: "-12px", left: LEADS[m.name] ? "68%" : "50%", marginLeft: "-39px" }} />
      {LEADS[m.name] && <Tape style={{ top: "-12px", left: "-10px", rotate: "-10deg" }}>{LEADS[m.name]}</Tape>}
      <span style={{ display: "block", position: "relative" }}>
        <Slot src={m.photo} label={m.photo ? m.name : `photo: ${m.name}`} fill="#cfdde6" textColor="#4e5d66" style={{ aspectRatio: "1 / 1" }} />
        {m.crown && <CrownOn small />}
        {m.badge && <img src={m.badge.img} alt="" title={m.badge.text} width="24" height="24" style={{ position: "absolute", right: "6px", bottom: "6px", width: "24px", height: "auto", filter: "drop-shadow(0 2px 3px rgba(0,0,0,.4))" }} />}
      </span>
      <span style={{ display: "block", paddingTop: "9px", textAlign: "center", fontFamily: F.fell, fontSize: "16px", color: C.brown, lineHeight: "1.2" }}>{m.name}</span>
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
      <section id="members" style={{ scrollMarginTop: "var(--nav-h, 0px)", background: C.paper, padding: web ? "56px 0 40px" : "36px 18px 30px", overflow: "hidden" }}>
        <h2 style={{ margin: "0 0 10px", textAlign: "center", fontFamily: F.play, fontWeight: "400", fontSize: web ? "64px" : "32px", lineHeight: "1.1", color: "#2f2a28", textTransform: "none", letterSpacing: "0", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Quick, Before Fall Leaves!</h2>
        <div style={{ position: "relative", width: `${L.w}px`, height: `${L.h}px`, margin: "0 auto" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: `${L.meet[0]}px`, top: `${L.meet[1]}px`, fontFamily: F.play, fontSize: `${L.meet[2]}px`, lineHeight: "1", color: "#2f2a28", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Meet the</div>
          {LEAVES.map((l, i) => <MapleLeaf key={l.key} leaf={l} at={L.at[i]} size={L.name} pressed={team === i} onPick={() => setTeam(team === i ? -1 : i)} />)}
          <div aria-hidden="true" style={{ position: "absolute", left: `${L.team[0]}px`, top: `${L.team[1]}px`, fontFamily: F.play, fontSize: `${L.team[2]}px`, lineHeight: "1", color: "#2f2a28", textShadow: "0 2px 3px rgba(0,0,0,.12)" }}>Team!</div>
        </div>
        <p style={{ margin: "0", textAlign: "center", fontFamily: F.hand, fontSize: "22px", color: C.brown }}>tap a leaf to meet a team</p>
      </section>
      {cur && (
        <section key={cur.key} ref={panel} id="team-grid" aria-live="polite" aria-label={`${cur.name} team`} className="fall-in" style={{ scrollMarginTop: "var(--nav-h, 0px)", background: "#4a2a18", backgroundImage: "radial-gradient(ellipse 70% 60% at 50% 20%, rgba(242,165,22,.12), rgba(242,165,22,0) 70%)", padding: "36px 18px 50px" }}>
          <div style={{ maxWidth: "1040px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "26px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
              <h3 style={{ margin: "0", fontFamily: F.play, fontWeight: "500", fontSize: "44px", color: "#f2f1eb", textTransform: "none", letterSpacing: "0" }}>{cur.name}</h3>
              <button type="button" onClick={() => setTeam(-1)} style={{ all: "unset", cursor: "pointer", minHeight: "44px", padding: "0 16px", border: `1.5px solid ${C.sand}`, borderRadius: "999px", display: "flex", alignItems: "center", fontFamily: F.ui, fontSize: "13px", color: C.sand }}>Close</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "34px 24px", paddingTop: "10px" }}>
              {crew.map((m, j) => <Card key={m.name} m={m} j={j} team={cur.key} onOpen={() => onOpen(m)} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
