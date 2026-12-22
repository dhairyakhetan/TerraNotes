// December 2026's pictures (tools/make-art.mjs), PLACEHOLDERS until the team's own artwork and readers' photos arrive:
// the six covers in one night-poster style (the night sky, a thin ivory frame, a mono kicker, a Cormorant title with its
// last line in lamplight amber) and six night scenes for the photo wall. Flat vector shapes, same seed every run.
import { circle, glow, grad, howrah, lights, path, rect, rng, skyline, stars, svg, tram, water } from './kit.mjs';

const C = { sky: '#0B1020', sky2: '#141A2E', deep: '#070A15', ivory: '#EEE8DC', moon: '#F4EEDF', amber: '#F2B655', frost: '#DCE6F4', blue: '#7FA7E6', rose: '#E89AB8', red: '#E0675B', sage: '#7CC4A0', lilac: '#A895E8', mute: '#8D96B0' };
const serif = "'Cormorant Garamond', Georgia, serif", mono = "'JetBrains Mono', monospace";
const D = '/editions/dec26';
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// the night sky, top to a little lighter at the horizon
const sky = (w, h, id = 's') => grad(id, [[0, C.deep], [0.7, C.sky], [1, C.sky2]]);
// a crescent: the moon, with a disc of sky laid over one side
const moon = (x, y, r, bg = C.sky) => `${glow(x, y, r * 3.2, C.moon, 0.12, `m${x}`)}${circle(x, y, r, C.moon)}${circle(x + r * 0.42, y - r * 0.18, r * 0.9, bg)}`;

// the cover's words: kicker up top, the title at the bottom, the last line in amber, inside a thin frame
function words(w, h, kicker, lines, size = 108) {
  const last = h - 120;
  return `<rect x="40" y="40" width="${w - 80}" height="${h - 80}" fill="none" stroke="${C.ivory}" stroke-opacity=".5" stroke-width="2"/>
<text x="80" y="112" font-family="${mono}" font-size="24" letter-spacing="1" fill="${C.ivory}" opacity=".8">${esc(kicker)}</text>
${lines.map((t, i) => `<text x="76" y="${last - (lines.length - 1 - i) * size * 0.98}" font-family="${serif}" font-weight="500" font-size="${size}" letter-spacing="-2" fill="${i === lines.length - 1 ? C.amber : C.ivory}">${esc(t)}</text>`).join('\n')}`;
}

const W = 900, H = 1200;
function longest() {
  const r = rng(11);
  return svg(W, H, `${rect(0, 0, W, H, 'url(#s)')}${stars(r, 160, W, 760, C.ivory)}${moon(620, 330, 120)}
${skyline(r, { x1: W, y: 900, hMin: 90, hMax: 260, fill: C.deep, lit: C.amber, litChance: 0.04 })}${rect(0, 898, W, 302, C.deep)}
${words(W, H, 'Essay · December 2026', ['The Longest', 'Night'])}`, { defs: sky() });
}
function rooftop() {
  const r = rng(23);
  const tank = `${rect(560, 560, 200, 170, C.deep)}${rect(548, 548, 224, 18, C.deep)}${rect(580, 730, 14, 110, C.deep)}${rect(726, 730, 14, 110, C.deep)}`;
  const cloth = [[170, 70, C.rose], [270, 56, C.blue], [360, 80, C.ivory]].map(([x, hh, c]) => rect(x, 642, 60, hh, c, 'opacity=".75"')).join('');
  return svg(W, H, `${rect(0, 0, W, H, 'url(#s)')}${stars(r, 220, W, 820, C.ivory)}
${path('M80 640 Q300 660 520 636', 'none', `stroke="${C.mute}" stroke-width="3"`)}${cloth}${tank}${rect(0, 840, W, 360, C.deep)}
${words(W, H, 'Field notes · December 2026', ['Notes From', 'a Rooftop', 'at 2 a.m.'], 96)}`, { defs: sky() });
}
function kept() {
  const table = rect(0, 640, W, 560, '#121828');
  const ticket = `<g transform="rotate(-8 230 560)">${rect(150, 520, 170, 84, C.amber)}${rect(160, 536, 100, 6, C.sky, 'opacity=".5"')}${rect(160, 552, 70, 6, C.sky, 'opacity=".5"')}</g>`;
  const key = `${circle(440, 560, 30, 'none', `stroke="${C.ivory}" stroke-width="10"`)}${rect(468, 554, 110, 12, C.ivory)}${rect(550, 566, 10, 22, C.ivory)}${rect(572, 566, 10, 16, C.ivory)}`;
  const shell = path('M650 600 Q690 500 740 600 Z', C.rose) + circle(696, 578, 7, C.sky);
  const flower = [0, 72, 144, 216, 288].map((a) => circle(310 + 22 * Math.cos(a * Math.PI / 180), 440 + 22 * Math.sin(a * Math.PI / 180), 15, C.ivory)).join('') + circle(310, 440, 10, '#E8873A');
  return svg(W, H, `${rect(0, 0, W, H, C.sky)}${glow(450, 520, 460, C.amber, 0.16, 'l')}${table}${ticket}${key}${shell}${flower}
${words(W, H, 'Reportage · December 2026', ['What the', 'Year Kept'])}`);
}
function fog() {
  const r = rng(37);
  let bands = '';
  for (let i = 0; i < 7; i++) bands += rect(-40, 470 + i * 46, W + 80, 30, C.frost, `opacity="${(0.08 + r() * 0.1).toFixed(2)}" rx="15"`);
  return svg(W, H, `${rect(0, 0, W, H, 'url(#s)')}${howrah(60, 840, 700, { ink: '#2A3352', lw: 7 })}${bands}
${water(r, { y: 700, w: W, h: H, fill: C.deep, ripple: '#3A4566', n: 50 })}
${words(W, H, 'Poetry · December 2026', ['Fog Over', 'the River'])}`, { defs: sky() });
}
function drawer() {
  const papers = [[300, 520, -6, C.ivory], [390, 510, 4, C.frost], [470, 530, -2, C.amber], [560, 515, 7, C.ivory]].map(([x, y, t, c]) => `<g transform="rotate(${t} ${x + 60} ${y + 40})">${rect(x, y, 120, 90, c, 'opacity=".9"')}</g>`).join('');
  return svg(W, H, `${rect(0, 0, W, H, C.sky)}${glow(640, 300, 420, C.amber, 0.2, 'l')}
${path('M640 140 L700 260 L580 260 Z', C.amber, 'opacity=".9"')}${rect(636, 260, 8, 180, C.mute)}
${rect(200, 600, 500, 160, '#1D2440')}${papers}${rect(180, 620, 540, 26, '#2A3352')}${rect(200, 646, 500, 120, '#1D2440')}${rect(420, 690, 60, 12, C.mute, 'rx="6"')}
${words(W, H, 'Prose · December 2026', ['Twelve', 'Months in', 'One Drawer'], 96)}`);
}
function resolutions() {
  return svg(W, H, `${rect(0, 0, W, H, C.sky)}<g transform="rotate(-3 450 450)">${rect(240, 200, 420, 470, C.ivory)}${rect(240, 200, 420, 90, C.red)}
<text x="450" y="262" text-anchor="middle" font-family="${mono}" font-size="34" letter-spacing="2" fill="${C.ivory}">DECEMBER</text>
<text x="450" y="560" text-anchor="middle" font-family="${serif}" font-weight="500" font-size="250" fill="${C.sky}">31</text>
${path('M300 430 Q450 360 600 440 Q640 560 520 610 Q380 640 300 560 Q270 480 330 420', 'none', `stroke="${C.red}" stroke-width="7" stroke-linecap="round"`)}</g>
${words(W, H, 'Dispatch · December 2026', ['Resolutions', 'We Won’t Keep'], 96)}`);
}

// --- the photo wall (1200 × 900)
const PW = 1200, PH = 900;
function rooftopMoon() {
  const r = rng(41);
  return svg(PW, PH, `${rect(0, 0, PW, PH, 'url(#s)')}${stars(r, 180, PW, 600, C.ivory)}${moon(860, 220, 90)}${skyline(r, { x1: PW, y: 900, hMin: 120, hMax: 360, fill: C.deep, lit: C.amber, litChance: 0.12 })}`, { defs: sky() });
}
function fogLamps() {
  const r = rng(43);
  let lamps = '';
  for (let i = 0; i < 6; i++) { const x = 140 + i * 190, s = 1 - i * 0.1, top = 360 + i * 22; lamps += `${glow(x, top, 140 * s, C.amber, 0.35, `f${i}`)}${rect(x - 4 * s, top, 8 * s, 900 - top, '#1D2440')}${circle(x, top, 12 * s, C.amber)}`; }
  return svg(PW, PH, `${rect(0, 0, PW, PH, C.sky)}${lamps}${rect(0, 0, PW, PH, C.frost, 'opacity=".1"')}${rect(0, 760, PW, 140, C.deep)}`);
}
function lastTram() {
  const r = rng(47);
  return svg(PW, PH, `${rect(0, 0, PW, PH, 'url(#s)')}${stars(r, 90, PW, 420, C.ivory)}${skyline(r, { x1: PW, y: 600, hMin: 80, hMax: 240, fill: '#121828', lit: C.amber, litChance: 0.1 })}
${rect(0, 600, PW, 300, C.deep)}${tram(330, 690, 540, { body: '#2F4E8C', band: C.ivory, ink: C.deep, windows: C.amber })}${rect(0, 712, PW, 6, C.mute)}`, { defs: sky() });
}
function fairy() {
  return svg(PW, PH, `${rect(0, 0, PW, PH, C.sky)}${lights({ x1: -20, y1: 180, x2: 1220, y2: 220, sag: 120, n: 22, bulb: '#FFD58A', wire: '#3A4566', r: 8, glowColor: '#FFD58A' })}
${lights({ x1: -20, y1: 420, x2: 1220, y2: 380, sag: 90, n: 20, bulb: C.rose, wire: '#3A4566', r: 7, glowColor: C.rose })}
${rect(0, 620, PW, 22, '#2A3352')}${Array.from({ length: 16 }, (_, i) => rect(30 + i * 76, 642, 10, 258, '#2A3352')).join('')}${rect(0, 880, PW, 20, '#2A3352')}`);
}
function riverNight() {
  const r = rng(53);
  let far = '';
  for (let i = 0; i < 40; i++) far += circle((r() * PW).toFixed(0), (470 + r() * 20).toFixed(0), (1.5 + r() * 2.5).toFixed(1), i % 4 ? C.amber : C.ivory, 'opacity=".8"');
  return svg(PW, PH, `${rect(0, 0, PW, PH, 'url(#s)')}${stars(r, 140, PW, 420, C.ivory)}${moon(260, 180, 60)}${rect(0, 470, PW, 30, '#121828')}${far}
${water(r, { y: 500, w: PW, h: PH, fill: C.deep, ripple: '#F2B65555', n: 70 })}`, { defs: sky() });
}
function windowTea() {
  const r = rng(59);
  const steam = [0, 1, 2].map((i) => path(`M${560 + i * 30} 560 q-20 -40 0 -80 q20 -40 0 -80`, 'none', `stroke="${C.frost}" stroke-width="5" stroke-linecap="round" opacity=".5"`)).join('');
  return svg(PW, PH, `${rect(0, 0, PW, PH, '#121828')}${rect(220, 90, 760, 560, C.sky)}${stars(r, 70, 760, 560, C.ivory).replace(/cx="([\d.]+)" cy="([\d.]+)"/g, (m, x, y) => `cx="${(+x + 220).toFixed(1)}" cy="${(+y + 90).toFixed(1)}"`)}${moon(800, 230, 50)}
${rect(590, 90, 20, 560, '#2A3352')}${rect(220, 360, 760, 20, '#2A3352')}${rect(200, 70, 800, 600, 'none', 'stroke="#2A3352" stroke-width="40"')}
${rect(0, 690, PW, 210, '#1D2440')}${glow(600, 640, 260, C.amber, 0.2, 'w')}${steam}${path('M520 580 L680 580 L660 700 L540 700 Z', C.ivory)}${path('M680 610 q50 10 30 50 q-10 20 -40 20', 'none', `stroke="${C.ivory}" stroke-width="12"`)}`);
}

export default [
  { out: `public${D}/articles/the-longest-night/cover.jpg`, w: W, h: H, svg: longest() },
  { out: `public${D}/articles/notes-from-a-rooftop/cover.jpg`, w: W, h: H, svg: rooftop() },
  { out: `public${D}/articles/what-the-year-kept/cover.jpg`, w: W, h: H, svg: kept() },
  { out: `public${D}/articles/fog-over-the-river/cover.jpg`, w: W, h: H, svg: fog() },
  { out: `public${D}/articles/twelve-months-in-one-drawer/cover.jpg`, w: W, h: H, svg: drawer() },
  { out: `public${D}/articles/resolutions-we-wont-keep/cover.jpg`, w: W, h: H, svg: resolutions() },
  { out: `public${D}/photos/rooftop-moon.webp`, w: PW, h: PH, svg: rooftopMoon() },
  { out: `public${D}/photos/fog-lamps.webp`, w: PW, h: PH, svg: fogLamps() },
  { out: `public${D}/photos/last-tram.webp`, w: PW, h: PH, svg: lastTram() },
  { out: `public${D}/photos/fairy-lights.webp`, w: PW, h: PH, svg: fairy() },
  { out: `public${D}/photos/river-night.webp`, w: PW, h: PH, svg: riverNight() },
  { out: `public${D}/photos/window-tea.webp`, w: PW, h: PH, svg: windowTea() },
];
