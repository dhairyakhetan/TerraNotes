// A 3D-looking sketch tape, November's: a strip of paper tape with torn ends, a pencil-sketched hatch and outline, a sheen,
// a thickness edge, a lifted (curled) end with its own shadow, and a soft cast shadow, all drawn as one SVG. It's an
// overlay: it sits on top of a photo from outside (position: absolute in the photo's frame, never inside the picture or
// its overflow clip), so the same tape goes on any photo, whatever the picture is. Decoration only (hidden from screen
// readers, lets taps through).
//   <SketchTape style={{ top: -12, left: '50%' }} w={110} rot={-4} tone="kraft" curl="right" />
//   w, h: size in px (the strip's length and width). rot: degrees. tone: 'kraft' | 'cream' | 'amber' | 'brown'.
//   curl: 'left' | 'right' | '' = which end lifts off the photo. style: where it sits (merged over position: absolute).
// The tones are the Fall design's own tape and paper colours (the page's palette in FallHome.jsx).
import { useId } from 'react';

const TONES = {
  kraft: { hi: '#f1dcbd', lo: '#d9b88a', edge: '#b48e5f', ink: '#5a3d2a' },
  cream: { hi: '#fffdf2', lo: '#eadfc6', edge: '#c9b894', ink: '#6a5a44' },
  amber: { hi: '#f8c25a', lo: '#e29a13', edge: '#a96b0a', ink: '#5a3606' },
  brown: { hi: '#b98a72', lo: '#8a5a44', edge: '#5e3a2a', ink: '#2e1c14' },
};
// the strip's outline (viewBox 120 × 36): torn zig-zag ends, slightly uneven long edges
const BODY = 'M6 4 L112 3 L108 8 L115 13 L109 18 L116 24 L110 29 L113 33 L8 34 L12 29 L5 24 L11 19 L4 13 L10 8 Z';

export default function SketchTape({ w = 104, h = 32, rot = 0, tone = 'kraft', curl = 'right', style }) {
  const id = useId().replace(/:/g, ''), t = TONES[tone] || TONES.kraft;
  const left = curl === 'left';
  return (
    <span aria-hidden="true" style={{ position: "absolute", display: "block", width: `${w}px`, height: `${h}px`, rotate: `${rot}deg`, pointerEvents: "none", zIndex: "5", filter: "drop-shadow(0 3px 2px rgba(40,24,12,.4)) drop-shadow(0 1px 0 rgba(40,24,12,.25))", ...style }}>
      <svg width="100%" height="100%" viewBox="0 0 120 36" preserveAspectRatio="none" style={{ display: "block", overflow: "visible" }}>
        <defs>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={t.hi} stopOpacity=".93" />
            <stop offset=".55" stopColor={t.lo} stopOpacity=".9" />
            <stop offset="1" stopColor={t.edge} stopOpacity=".95" />
          </linearGradient>
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".38" stopColor="#fff" stopOpacity=".5" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}c`} x1={left ? "0" : "1"} y1="0" x2={left ? "1" : "0"} y2="0">
            <stop offset="0" stopColor={t.edge} />
            <stop offset="1" stopColor={t.hi} stopOpacity=".9" />
          </linearGradient>
          <pattern id={`${id}h`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <line x1="0" y1="0" x2="0" y2="5" stroke={t.ink} strokeWidth=".7" opacity=".28" />
          </pattern>
          <clipPath id={`${id}k`}><path d={BODY} /></clipPath>
        </defs>
        {/* the paper: body colour, pencil hatch, sheen, and the thicker bottom edge */}
        <path d={BODY} fill={`url(#${id}b)`} />
        <g clipPath={`url(#${id}k)`}>
          <rect width="120" height="36" fill={`url(#${id}h)`} />
          <rect width="120" height="36" fill={`url(#${id}s)`} />
          <rect y="30" width="120" height="6" fill={t.edge} opacity=".45" />
          <rect y="3" width="120" height="1.6" fill="#fff" opacity=".45" />
        </g>
        {/* the lifted end: a folded flap, its shadow on the photo underneath */}
        <path d={left ? 'M6 4 L26 5 L14 34 L8 34 L12 29 L5 24 L11 19 L4 13 L10 8 Z' : 'M114 3 L94 5 L106 34 L112 33 L110 29 L116 24 L109 18 L115 13 L108 8 Z'} fill={`url(#${id}c)`} opacity=".75" clipPath={`url(#${id}k)`} />
        <path d={left ? 'M26 5 L14 34' : 'M94 5 L106 34'} stroke={t.edge} strokeWidth=".8" opacity=".7" fill="none" />
        {/* the pencil outline: drawn twice, a little off, like a sketch */}
        <path d={BODY} fill="none" stroke={t.ink} strokeWidth=".9" strokeLinejoin="round" opacity=".65" />
        <path d="M7 5 L111 4 M9 33 L110 32" fill="none" stroke={t.ink} strokeWidth=".6" strokeLinecap="round" opacity=".4" strokeDasharray="14 3 6 3" />
      </svg>
    </span>
  );
}
