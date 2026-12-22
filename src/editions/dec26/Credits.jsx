// December's team (NightHome.jsx, id="members"): "Credits", like the end of a film. Each team (team.js TEAMS, in
// order) gets a small mono label in its colour and its people under it, a face and a name each; someone in two teams
// shows in both. A name opens their profile in a pop-up: photo, what they do, what their team made, bio, Instagram.
import { useState } from 'react';
import { useEdition } from '../../lib/edition.js';
import { instagramUrl, teamsOf } from '../../lib/format.js';
import { Badge, Crown } from '../../shared/TeamSection.jsx';
import { F, MONO, Heading, Modal, display } from './kit.jsx';

const Face = ({ m, size }) => (
  <span style={{ position: "relative", flex: "none", width: `${size}px`, height: `${size}px`, borderRadius: "50%", overflow: "hidden", background: "var(--blank)" }}>
    {m.photo && <img src={m.photo} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />}
  </span>
);

function Profile({ m, teams, onClose }) {
  const mine = teamsOf(m).map((t) => teams[t]).filter(Boolean);
  return (
    <Modal label={`${m.name}'s profile`} onClose={onClose}>
      <div style={{ padding: "40px 32px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
        <span style={{ position: "relative" }}>
          {m.crown && <span style={{ position: "absolute", left: "8px", top: "4px", zIndex: "1" }}><Crown /></span>}
          <Face m={m} size={144} />
        </span>
        <h3 style={display(40)}>{m.name}</h3>
        <span style={{ ...MONO, color: "var(--yellow)" }}>{m.role}</span>
        {mine.map((t) => <span key={t.label} style={{ fontFamily: F.hand, fontSize: "20px", lineHeight: "1.3", color: "var(--hand)" }}>{m.credit && t === mine[0] ? m.credit : t.credit}</span>)}
        {m.bio && <p style={{ margin: "0", fontFamily: F.body, fontSize: "16px", lineHeight: "1.5", color: "var(--bioText)", maxWidth: "26rem" }}>{m.bio}</p>}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {m.instagram && <a href={instagramUrl(m.instagram)} target="_blank" rel="noreferrer" style={{ ...MONO, color: "var(--ink)", minHeight: "44px", display: "inline-flex", alignItems: "center" }}>@{m.instagram} ↗</a>}
          {m.badge && <span style={{ position: "relative" }}><Badge b={m.badge} /></span>}
        </div>
      </div>
    </Modal>
  );
}

export default function Credits({ web }) {
  const { members, teams } = useEdition();
  const [who, setWho] = useState(null);
  return (
    <section id="members" aria-labelledby="members-title" style={{ scrollMarginTop: "var(--nav-h, 0px)", padding: web ? "96px 120px" : "48px 24px" }}>
      <Heading id="members" time="23:30" title="Credits" note="The people who made this issue, by team. Tap a name to meet them." web={web} />
      <div style={{ columns: web ? "3" : "1", columnGap: "64px" }}>
        {Object.entries(teams).map(([key, t]) => {
          const people = members.filter((m) => teamsOf(m).includes(key));
          if (!people.length) return null;
          return (
            <div key={key} style={{ breakInside: "avoid", marginBottom: web ? "48px" : "32px" }}>
              <h3 style={{ ...MONO, margin: "0 0 8px", display: "flex", alignItems: "center", gap: "8px", color: "var(--muted)", fontWeight: "500" }}>
                <span aria-hidden="true" style={{ width: "8px", height: "8px", borderRadius: "50%", background: t.color }} />{t.label}
              </h3>
              <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
                {people.map((m) => (
                  <li key={m.name}>
                    <button type="button" onClick={() => setWho(m)} aria-haspopup="dialog" className="night-row" style={{ all: "unset", boxSizing: "border-box", cursor: "pointer", width: "100%", minHeight: "56px", padding: "6px 12px", margin: "0 -12px", borderRadius: "12px", display: "flex", alignItems: "center", gap: "16px" }}>
                      <Face m={m} size={40} />
                      <span style={{ display: "flex", flexDirection: "column", minWidth: "0" }}>
                        <span style={{ ...display(web ? 28 : 24), whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.name}</span>
                        {/^Head/.test(m.role) && <span style={{ ...MONO, fontSize: "11px", color: "var(--yellow)" }}>{m.role}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      {who && <Profile m={who} teams={teams} onClose={() => setWho(null)} />}
    </section>
  );
}
