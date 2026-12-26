// December 2026's decorations on the home pages (src/editions/pages.js DECOR; the page draws them first, so its cards
// sit on top), for Christmas and the new year: fairy lights strung across the top, a gift-tag countdown to 2027
// (Countdown.jsx), a "Merry Christmas!" tag, twinkling gold stars and a few snowflakes falling, and on phones baubles
// hanging in the gaps between the cards (on web they hang from the article wire: pages.js HANGERS). The rest of the
// festive touches live in the sections they dress (festive/, registered in pages.js). Positions are on the home artboard
// (web 1440, phone 390), clear of Buddy's corner. Decoration only (shared/EditionDecor.jsx hides it from screen readers).
import { FONT } from '../../styles/fonts.js';
import CountdownTag from './Countdown.jsx';
import { Bauble, FairyLights, Flake, Star } from './festive/Ornaments.jsx';

function Tag({ left, top, w, size, deg }) {
  return (
    <div className="dz dec-tag" style={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${w}px`, boxSizing: "border-box", padding: `${Math.round(w * 0.1)}px`, background: "var(--green)", border: "2px solid var(--ink)", boxShadow: "3px 3px 0 var(--yellow)", transform: `rotate(${deg}deg)`, fontFamily: FONT.hand, fontSize: `${size}px`, lineHeight: "1", color: "var(--card)", textAlign: "center" }}>
      <div style={{ width: "10px", height: "10px", margin: "0 auto 6px", borderRadius: "50%", border: "2px solid var(--ink)", background: "var(--card)" }} />
      Merry Christmas!
    </div>
  );
}

export default function Dec26Decor({ web }) {
  return (
    <div style={{ position: "absolute", left: "0", top: "0", width: "0", height: "0", pointerEvents: "none" }}>
      {web ? (
        <>
          <FairyLights width={1440} top={80} swags={4} sag={24} gap={32} />
          <CountdownTag web style={{ left: "1188px", top: "118px" }} />
          <Tag left={1278} top={470} w={122} size={20} deg={5} />
          {[[1130, 420, 24, 0], [880, 470, 18, 0.9], [1300, 770, 22, 0.4], [1010, 880, 18, 1.3]].map(([x, y, s, d]) => <Star key={x} left={x} top={y} s={s} delay={d} />)}
          {[[640, 0, 18], [700, 4.4, 14], [1110, 1.8, 16], [1240, 6.2, 20], [1380, 3.1, 14], [980, 8.3, 16]].map(([x, d, s]) => <Flake key={x} left={x} top={130} s={s} delay={d} />)}
        </>
      ) : (
        <>
          <FairyLights width={390} top={64} swags={2} sag={12} gap={28} />
          <Bauble v={0} string={30} s={30} style={{ left: "92px", top: "1078px" }} />
          <Bauble v={3} string={64} s={28} delay={-1.6} style={{ left: "352px", top: "92px" }} />
          <CountdownTag style={{ left: "284px", top: "184px" }} />
          {[[300, 640, 20, 0], [262, 712, 15, 0.9], [338, 752, 18, 1.7]].map(([x, y, s, d]) => <Star key={x} left={x} top={y} s={s} delay={d} />)}
          {[[40, 0, 14], [200, 3.6, 12], [330, 7.2, 14]].map(([x, d, s]) => <Flake key={x} left={x} top={110} s={s} delay={d} />)}
        </>
      )}
    </div>
  );
}
