import { useState } from 'react';
import { calm } from '../lib/motion.js';

// Small pieces of a member's profile card, shared by the "Meet the team" sections (shared/TeamSection.jsx and an
// edition's own, src/editions/pages.js TEAM_SECTION): the crown, the corner badge, the photo that turns over, the
// number words ("twenty of us") and the badge preloading.

export const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const photoFill = { width: "100%", height: "100%", objectFit: "cover", display: "block" };

// crown: true in team.js → a crown on their photo in the profile card
export const Crown = () => (
  <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden="true" style={{ position: "absolute", left: "-12px", top: "-18px", transform: "rotate(-22deg)", zIndex: "1" }}>
    <path d="M4 28 L2 8 L13 17 L22 3 L31 17 L42 8 L40 28 Z" strokeWidth="2.4" strokeLinejoin="round" style={{ fill: "var(--yellow)", stroke: "var(--ink)" }} />
    <path d="M4 28 H40" strokeWidth="2.4" style={{ stroke: "var(--ink)" }} />
    <circle cx="22" cy="21" r="2.6" strokeWidth="1.4" style={{ fill: "var(--red)", stroke: "var(--ink)" }} /><circle cx="12" cy="23" r="1.8" strokeWidth="1.2" style={{ fill: "var(--blue)", stroke: "var(--ink)" }} /><circle cx="32" cy="23" r="1.8" strokeWidth="1.2" style={{ fill: "var(--blue)", stroke: "var(--ink)" }} />
  </svg>
);

// badge: { img, text } in team.js → a small picture in the card's corner; its text slides out on hover / tap
// (styles/motion.css .card-badge). The pictures are fetched and decoded once, early, so they're there when a card opens.
export const Badge = ({ b }) => (
  <button type="button" className="card-badge" aria-label={b.text}>
    <span>{b.text}</span>
    <img src={b.img} alt="" width="24" height="24" decoding="sync" />
  </button>
);
// flip: a picture in team.js → their photo in the profile card turns over to it when tapped, and back on the next tap
// (their face in the section keeps the usual photo). Turning shows the back face mirrored, so its shadow is mirrored too.
export const FlipPhoto = ({ front, back, name, size, color }) => {
  const [over, setOver] = useState(false);
  const face = (flip) => ({ position: "absolute", inset: "0", borderRadius: "50%", border: "2px solid var(--ink)", background: "var(--blank)", overflow: "hidden", boxShadow: `${flip ? -6 : 6}px 5px 0 ${color}`, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: flip ? "rotateY(180deg)" : undefined });
  return (
    <div style={{ width: size, height: size, perspective: "600px" }}>
      <button type="button" onClick={() => setOver((o) => !o)} aria-pressed={over ? 'true' : 'false'} aria-label={`Turn ${name}'s photo over`} style={{ position: "relative", display: "block", width: "100%", height: "100%", padding: "0", border: "0", background: "transparent", cursor: "pointer", transformStyle: "preserve-3d", transform: `rotateY(${over ? 180 : 0}deg)`, transition: calm() ? "none" : "transform 0.6s cubic-bezier(0.3, 1.3, 0.5, 1)" }}>
        <span style={face(false)}><img src={front} alt={name} style={photoFill} /></span>
        <span style={face(true)}><img src={back} alt="" style={photoFill} /></span>
      </button>
    </div>
  );
};
const badges = new Map(); // picture → its preloaded Image
export const preloadBadges = (members) => members.filter((m) => m.badge && !badges.has(m.badge.img)).forEach((m) => { const i = new Image(); i.src = m.badge.img; i.decode?.().catch(() => {}); badges.set(m.badge.img, i); });
