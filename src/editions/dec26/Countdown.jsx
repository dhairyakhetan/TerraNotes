// December's countdown to the new year (NightHome.jsx): days, hours, minutes and seconds until 1 January 2027, 00:00
// India time (the time every launch on this site uses), ticking once a second. `big` for the midnight section, small
// for the hero. Once it's past, `after` shows instead (the year rolling over). Screen readers get the time left once,
// in its label, not a read-out every second.
import { useEffect, useState } from 'react';
import { F, MONO, display } from './kit.jsx';

export const NEW_YEAR = Date.parse('2027-01-01T00:00:00+05:30');
const left = () => Math.max(0, NEW_YEAR - Date.now());
const pad = (n) => String(n).padStart(2, '0');

export function useCountdown() {
  const [ms, setMs] = useState(left);
  useEffect(() => {
    if (!ms) return undefined;
    const t = setInterval(() => setMs(left()), 1000);
    return () => clearInterval(t);
  }, [!ms]);
  const s = Math.floor(ms / 1000);
  return { done: ms === 0, parts: [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'sec']] };
}

export default function Countdown({ web, big = false, after = null }) {
  const { done, parts } = useCountdown();
  if (done) return after;
  const label = `${parts[0][0]} days, ${parts[1][0]} hours and ${parts[2][0]} minutes until 2027`;
  if (!big) {
    return (
      <div role="timer" aria-label={label} style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
        <span style={{ ...MONO, color: "var(--muted)" }}>Until 2027</span>
        <span aria-hidden="true" style={{ ...MONO, fontSize: web ? "18px" : "16px", color: "var(--ink)" }}>
          {parts.map(([n, u], i) => <span key={u}>{i ? ' ' : ''}{pad(n)}<span style={{ color: "var(--muted)", fontSize: "0.7em" }}>{u[0]}</span></span>)}
        </span>
      </div>
    );
  }
  return (
    <div role="timer" aria-label={label} style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: web ? "24px" : "8px", maxWidth: web ? "920px" : "none" }}>
      {parts.map(([n, u], i) => (
        <div key={u} aria-hidden="true" style={{ display: "flex", flexDirection: "column", gap: "8px", borderTop: `1px solid ${i === 3 ? 'var(--yellow)' : 'color-mix(in srgb, var(--ink) 14%, transparent)'}`, paddingTop: web ? "16px" : "10px" }}>
          <span style={{ ...display(web ? 160 : 60), fontVariantNumeric: "lining-nums tabular-nums", color: i === 3 ? "var(--yellow)" : "var(--ink)" }}>{pad(n)}</span>
          <span style={{ fontFamily: F.mono, fontSize: web ? "13px" : "11px", color: "var(--muted)" }}>{u}</span>
        </div>
      ))}
    </div>
  );
}
