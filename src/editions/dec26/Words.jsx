// December's words game (NightHome.jsx, id="words"): "Words for the dark", the site's game (lib/useWordsGame.js: 5
// words a game from words.js, three meanings each) drawn the night's way. The word set large in the serif, how to say
// it in mono, the three meanings as full-width rows (1, 2, 3), and the game's progress as five moons along the top:
// a full moon for a right answer, a thin crescent for a miss, an empty ring for what's left.
import { useEffect, useRef, useState } from 'react';
import { useWordsGame } from '../../lib/useWordsGame.js';
import { useEdition } from '../../lib/edition.js';
import { F, MONO, HAIR, Heading, display, pill } from './kit.jsx';

const Phase = ({ state }) => (
  <svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true">
    {state === 'right' ? <circle r="8" style={{ fill: "var(--yellow)" }} />
      : state === 'miss' ? <><circle r="8" style={{ fill: "none", stroke: "var(--muted)", strokeWidth: "1" }} /><path d="M0 -8 A8 8 0 0 1 0 8 A5 8 0 0 0 0 -8Z" style={{ fill: "var(--muted)" }} /></>
        : <circle r="7.5" style={{ fill: "none", stroke: "var(--muted)", strokeWidth: "1" }} />}
  </svg>
);

export default function Words({ web }) {
  const { words } = useEdition();
  const box = useRef(null);
  const g = useWordsGame(box, words);
  const [res, setRes] = useState([]);
  useEffect(() => { if (g.locked) setRes((r) => (r.length < +g.n ? [...r, g.verdict === 'Yes!' ? 'right' : 'miss'] : r)); }, [g.locked, g.n]);
  const restart = () => { setRes([]); g.restart(); };
  const total = +g.total;
  return (
    <section ref={box} id="words" aria-labelledby="words-title" style={{ scrollMarginTop: "var(--nav-h, 0px)", padding: web ? "96px 120px" : "48px 24px" }}>
      <Heading id="words" time="22:30" title="Words for the dark" note="Old words for winter, evenings and staying up late. Pick what each one means." web={web} />
      <div style={{ background: "var(--card)", borderRadius: "20px", border: HAIR, padding: web ? "48px 56px" : "24px 20px", display: "grid", gridTemplateColumns: web ? "minmax(0, 1fr) minmax(0, 1fr)" : "1fr", gap: web ? "56px" : "28px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: web ? "20px" : "12px", minWidth: "0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }} role="img" aria-label={`${res.filter((r) => r === 'right').length} right so far, word ${g.n} of ${g.total}`}>
            {Array.from({ length: total }, (_, k) => <Phase key={k} state={res[k]} />)}
            <span style={{ ...MONO, color: "var(--muted)", marginLeft: "8px" }}>{g.done ? 'done' : `${g.n} / ${g.total}`}</span>
          </div>
          {g.done ? (
            <>
              <span style={display(web ? 120 : 72)}>{g.score}<span style={{ color: "var(--muted)" }}> / {g.total}</span></span>
              <p style={{ margin: "0", fontFamily: F.hand, fontSize: web ? "26px" : "20px", lineHeight: "1.3", color: "var(--hand)" }}>{g.message}</p>
            </>
          ) : (
            <>
              <span aria-live="polite" style={{ ...display(web ? (g.word.length > 10 ? 84 : 104) : (g.word.length > 10 ? 44 : 56)), overflowWrap: "anywhere" }}>{g.word}</span>
              <span style={{ ...MONO, fontSize: web ? "14px" : "12px", color: "var(--muted)" }}>/ {g.say} /</span>
              {g.showHint && <span className="night-in" style={{ fontFamily: F.hand, fontSize: web ? "22px" : "18px", color: "var(--hand)" }}>psst: {g.hint}</span>}
            </>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", minWidth: "0" }}>
          {g.done ? (
            <button type="button" onClick={restart} className="night-tap" style={{ ...pill(true, web), alignSelf: web ? "flex-start" : "stretch" }}>Play again</button>
          ) : (
            <>
              <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "8px" }}>
                {g.options.map((o, k) => {
                  const right = o.mood === 'w-right', wrong = o.mood === 'w-wrong';
                  return (
                    <li key={o.text}>
                      <button type="button" onClick={o.pick} disabled={g.locked} className="night-opt" aria-label={`${k + 1}: ${o.text}${right ? ', the right answer' : wrong ? ', not quite' : ''}`}
                        style={{ all: "unset", boxSizing: "border-box", cursor: g.locked ? "default" : "pointer", width: "100%", minHeight: web ? "60px" : "52px", padding: web ? "12px 20px" : "10px 16px", display: "grid", gridTemplateColumns: "24px minmax(0, 1fr)", gap: "12px", alignItems: "center", borderRadius: "12px", border: right ? "1px solid var(--yellow)" : wrong ? "1px solid var(--red)" : HAIR, background: right ? "color-mix(in srgb, var(--yellow) 16%, transparent)" : "transparent", opacity: o.op, fontFamily: F.body, fontSize: web ? "17px" : "15px", lineHeight: "1.35", color: "var(--ink)", transition: "background-color .16s cubic-bezier(.22,1,.36,1), border-color .16s, opacity .16s" }}>
                        <span style={{ ...MONO, color: right ? "var(--yellow)" : wrong ? "var(--red)" : "var(--muted)" }}>{right ? '✓' : wrong ? '✗' : k + 1}</span>
                        <span>{o.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <div aria-live="polite" style={{ minHeight: web ? "104px" : "0", display: "flex", flexDirection: "column", gap: "12px", paddingTop: web ? "8px" : "0" }}>
                {g.locked && <>
                  <p className="night-in" style={{ margin: "0", fontFamily: F.read, fontSize: web ? "16px" : "15px", lineHeight: "1.5", color: "var(--text)" }}>{g.def}</p>
                  <button type="button" onClick={g.next} className="night-tap" style={{ ...pill(true, web), alignSelf: "flex-start" }}>{g.nextLabel} <span aria-hidden="true">→</span></button>
                </>}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
