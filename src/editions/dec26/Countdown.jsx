// December's countdown to the new year, on the home page (WinterHome.jsx's hero): a paper tag hung from a silver thread, like a gift
// tag, counting the days, hours, minutes and seconds to 1 January 2027, 00:00 India time (the time every launch on this
// site uses), ticking once a second. Once it's past, the tag says "Happy 2027!". Web: the four numbers in a row; phone: a
// narrow tag with them two by two. string: the thread's length.
import { useEffect, useState } from 'react';
import { FONT } from '../../styles/fonts.js';

export const NEW_YEAR = Date.parse('2027-01-01T00:00:00+05:30');
const left = () => Math.max(0, NEW_YEAR - Date.now());
const pad = (n) => String(n).padStart(2, '0');

export function useCountdown() {
  const [ms, setMs] = useState(left);
  const done = ms === 0;
  useEffect(() => {
    if (done) return undefined;
    const t = setInterval(() => setMs(left()), 1000);
    return () => clearInterval(t);
  }, [done]);
  const s = Math.floor(ms / 1000);
  return { done, parts: [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hrs'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'sec']] };
}

export default function CountdownTag({ web, string = 44, style }) {
  const { done, parts } = useCountdown();
  const w = web ? 208 : 98;
  return (
    <div className="dz dec-tag" style={{ position: "absolute", width: `${w}px`, ...style }}>
      <div style={{ width: "1.4px", height: `${string}px`, margin: "0 auto", background: "var(--string)" }} />
      <div style={{ position: "relative", boxSizing: "border-box", padding: web ? "18px 14px 14px" : "12px 8px 9px", background: "var(--card)", border: "2px solid var(--ink)", boxShadow: web ? "6px 6px 0 var(--red)" : "4px 4px 0 var(--red)", transform: "rotate(-2deg)", textAlign: "center", color: "var(--ink)" }}>
        <div style={{ position: "absolute", left: "50%", top: web ? "6px" : "4px", width: "10px", height: "10px", marginLeft: "-5px", borderRadius: "50%", border: "2px solid var(--ink)", background: "var(--page)" }} />
        {done ? (
          <div style={{ fontFamily: FONT.hand, fontSize: web ? "38px" : "24px", lineHeight: "1", color: "var(--hand)", padding: "8px 0" }}>Happy 2027!</div>
        ) : (
          <>
            <div style={{ fontFamily: FONT.mono, fontWeight: "700", fontSize: web ? "11px" : "8px", letterSpacing: web ? "1.6px" : "1px", textTransform: "uppercase", marginTop: web ? "4px" : "7px" }}>{web ? "Countdown to 2027" : "2027 in"}</div>
            <div style={{ display: "grid", gridTemplateColumns: web ? "repeat(4, 1fr)" : "1fr 1fr", gap: web ? "2px" : "4px 2px", marginTop: web ? "10px" : "6px" }}>
              {parts.map(([n, u], i) => (
                <div key={u} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                  <span style={{ fontFamily: FONT.head, fontSize: web ? "27px" : "19px", lineHeight: "1", fontVariantNumeric: "tabular-nums", color: i === 3 ? "var(--red)" : "var(--ink)" }}>{pad(n)}</span>
                  <span style={{ fontFamily: FONT.mono, fontSize: web ? "9px" : "7px", letterSpacing: "0.5px", textTransform: "uppercase", color: "var(--muted)" }}>{u}</span>
                </div>
              ))}
            </div>
            <div style={{ fontFamily: FONT.hand, fontSize: web ? "22px" : "15px", lineHeight: "1.1", color: "var(--hand)", marginTop: web ? "10px" : "5px" }}>{web ? "see you next year!" : "see you soon!"}</div>
          </>
        )}
      </div>
    </div>
  );
}
