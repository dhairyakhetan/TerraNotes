// December 2026's pictures (tools/make-art.mjs), PLACEHOLDERS until the team's own artwork and readers' photos arrive:
// the six covers in one night-poster style (the blue winter night, an Instrument Serif title with its last line in
// ice blue; the picture in the top half, which is what the cards show) and six night scenes for the photo wall. Flat vector shapes, same seed every run.
import { readFileSync } from 'node:fs';
import { circle, glow, grad, howrah, lights, path, rect, rng, skyline, stars, svg, tram, water } from './kit.mjs';

const C = { sky: '#1B3A70', sky2: '#4F82C6', deep: '#0A1A3C', ivory: '#EEE8DC', moon: '#F4EEDF', amber: '#9FD4FA', frost: '#DCE6F4', blue: '#7FA7E6', rose: '#B9C6F0', red: '#2F6BD0', sage: '#8FD3E8', lilac: '#A9B8F0', mute: '#8D96B0' };
// the title font goes in the picture itself: the tool's page can't load a font file from disk
const FACE = `<style>@font-face{font-family:'Instrument Serif';src:url(data:font/woff2;base64,${readFileSync(new URL('../../public/fonts/g-instrument-serif-5884f5d07398.woff2', import.meta.url)).toString('base64')})}</style>`;
const serif = "'Instrument Serif', Georgia, serif", mono = "'JetBrains Mono', monospace";
const D = '/editions/dec26';
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// the night sky, top to a little lighter at the horizon
const sky = (w, h, id = 's') => grad(id, [[0, C.deep], [0.7, C.sky], [1, C.sky2]]);
// a crescent: the moon, with a disc of sky laid over one side
const moon = (x, y, r, bg = C.sky) => `${glow(x, y, r * 3.2, C.moon, 0.12, `m${x}`)}${circle(x, y, r, C.moon)}${circle(x + r * 0.42, y - r * 0.18, r * 0.9, bg)}`;

// the cover's words: the title at the bottom, the last line in ice blue
function words(h, lines, size = 124) {
  const last = h - 84;
  return `${FACE}${lines.map((t, i) => `<text x="64" y="${last - (lines.length - 1 - i) * size * 0.92}" font-family="${serif}" font-size="${size}" letter-spacing="-2" fill="${i === lines.length - 1 ? C.amber : C.ivory}">${esc(t)}</text>`).join('\n')}`;
}

const W = 900, H = 1200;
function longest() {
  const r = rng(11);
  return svg(W, H, `${rect(0, 0, W, H, 'url(#s)')}${stars(r, 160, W, 760, C.ivory)}${moon(610, 270, 120, '#122A56')}
${skyline(r, { x1: W, y: 800, hMin: 110, hMax: 280, fill: C.deep, lit: C.amber, litChance: 0.14 })}${rect(0, 798, W, 402, C.deep)}
${words(H, ['The Longest', 'Night'])}`, { defs: sky() });
}
function rooftop() {
  const r = rng(23);
  const tank = `${rect(580, 290, 200, 170, C.deep)}${rect(568, 278, 224, 18, C.deep)}${rect(600, 460, 14, 110, C.deep)}${rect(746, 460, 14, 110, C.deep)}`;
  const cloth = [[150, 130, C.rose], [280, 100, C.blue], [410, 146, C.ivory]].map(([x, hh, c]) => rect(x, 364, 96, hh, c)).join('');
  return svg(W, H, `${rect(0, 0, W, H, 'url(#s)')}${stars(r, 220, W, 820, C.ivory)}
${path('M80 352 Q330 378 580 350', 'none', `stroke="${C.ivory}" stroke-width="4"`)}${cloth}${tank}${rect(74, 330, 12, 240, C.deep)}${rect(0, 568, W, 632, C.deep)}
${words(H, ['Notes From', 'a Rooftop', 'at 2 a.m.'], 108)}`, { defs: sky() });
}
function kept() {
  const table = rect(0, 330, W, 870, C.deep);
  const ticket = `<g transform="rotate(-8 230 480)">${rect(120, 420, 230, 114, C.amber)}${rect(140, 446, 140, 9, C.sky, 'opacity=".6"')}${rect(140, 470, 96, 9, C.sky, 'opacity=".6"')}</g>`;
  const key = `<g transform="translate(-60 -150) scale(1.1)">${circle(440, 560, 30, 'none', `stroke="${C.ivory}" stroke-width="10"`)}${rect(468, 554, 110, 12, C.ivory)}${rect(550, 566, 10, 22, C.ivory)}${rect(572, 566, 10, 16, C.ivory)}</g>`;
  const shell = path('M660 500 Q720 350 790 500 Z', C.rose) + circle(724, 468, 10, C.sky);
  const flower = [0, 72, 144, 216, 288].map((a) => circle(560 + 32 * Math.cos(a * Math.PI / 180), 590 + 32 * Math.sin(a * Math.PI / 180), 22, C.ivory)).join('') + circle(560, 590, 15, C.blue);
  return svg(W, H, `${rect(0, 0, W, H, C.sky)}${glow(450, 330, 460, C.amber, 0.35, 'l')}${table}${ticket}${key}${shell}${flower}
${words(H, ['What the', 'Year Kept'])}`);
}
function fog() {
  const r = rng(37);
  let bands = '';
  for (let i = 0; i < 7; i++) bands += rect(-40, 330 + i * 40, W + 80, 26, C.frost, `opacity="${(0.14 + r() * 0.16).toFixed(2)}" rx="13"`);
  return svg(W, H, `${rect(0, 0, W, H, 'url(#s)')}${howrah(40, 860, 570, { ink: '#BFD8F5', lw: 9 })}${bands}
${water(r, { y: 568, w: W, h: H, fill: C.deep, ripple: '#4F82C6', n: 60 })}
${words(H, ['Fog Over', 'the River'])}`, { defs: sky() });
}
function drawer() {
  const papers = [[230, 420, -6, C.ivory], [330, 410, 4, C.frost], [420, 430, -2, C.amber]].map(([x, y, t, c]) => `<g transform="rotate(${t} ${x + 60} ${y + 40})">${rect(x, y, 120, 90, c, 'opacity=".9"')}</g>`).join('');
  return svg(W, H, `${rect(0, 0, W, H, C.sky)}${glow(640, 300, 420, C.amber, 0.2, 'l')}
${path('M640 140 L700 260 L580 260 Z', C.amber, 'opacity=".9"')}${rect(635, 260, 10, 230, C.ivory)}${papers}${rect(590, 488, 100, 14, C.ivory, 'rx="7"')}
${rect(150, 500, 600, 28, '#4F82C6')}${rect(170, 528, 560, 140, C.deep)}${rect(200, 552, 500, 92, '#142B57')}${rect(405, 590, 90, 14, C.ivory, 'rx="7"')}${rect(170, 668, 26, 532, C.deep)}${rect(704, 668, 26, 532, C.deep)}
${words(H, ['Twelve', 'Months in', 'One Drawer'], 108)}`);
}
function resolutions() {
  return svg(W, H, `${rect(0, 0, W, H, C.sky)}<g transform="rotate(-3 450 450)">${rect(240, 200, 420, 470, C.ivory)}${rect(240, 200, 420, 90, C.red)}
<text x="450" y="262" text-anchor="middle" font-family="${mono}" font-size="34" letter-spacing="2" fill="${C.ivory}">DECEMBER</text>
<text x="450" y="560" text-anchor="middle" font-family="${serif}" font-weight="500" font-size="250" fill="${C.sky}">31</text>
${path('M300 430 Q450 360 600 440 Q640 560 520 610 Q380 640 300 560 Q270 480 330 420', 'none', `stroke="${C.red}" stroke-width="7" stroke-linecap="round"`)}</g>
${words(H, ['Resolutions', 'We Won’t Keep'], 108)}`);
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
// the home page's hero (WinterHome.jsx, Scene) and the link previews: the Howrah Bridge at night, drawn from its elevation
// (commons.wikimedia.org/wiki/File:Howrah-elevation.svg): anchor arms of 99.1 m, 457.5 m between the towers, a straight
// lower chord, the top one swooping from tower to tower, K-shaped bracing, and the road hung under it all. Its height is
// stretched (`v`) so it holds a screen. Only the bridge and the far bank, on nothing: the sky, moon, stars and water are
// layers of their own. TOPS: the top chord's panel points from the west end to the middle, [x, y] on that drawing, where
// the towers stand at 277 and 1206, the lower chord at 145, the road at 165 and the river at 181.
const TOPS = [[73, 118], [125, 90], [175, 62], [225, 34], [277, 5], [331, 26], [383, 43], [436, 60], [480, 71], [524, 81], [567, 88], [611, 93], [655, 95], [698, 96], [741.5, 96]];
function bridge({ x0, x1, water: wy, v, lw }) {
  const u = (x1 - x0) / 929, X = (x) => (x0 + (x - 277) * u).toFixed(1), Y = (y) => (wy + (y - 181) * u * v).toFixed(1);
  const line = (a, b, c, d) => `M${X(a)} ${Y(b)}L${X(c)} ${Y(d)}`;
  let chords = '', web = '', road = '';
  for (const m of [(x) => x, (x) => 1483 - x]) { // the west half, then its mirror
    TOPS.forEach(([x, y], i) => {
      if (i) chords += line(m(TOPS[i - 1][0]), TOPS[i - 1][1], m(x), y);
      if (i !== 4) web += line(m(x), y, m(x), 145);
      if (i > 4) road += line(m(x), 145, m(x), 165);
      const near = TOPS[i < 4 ? i + 1 : i - 1]; // the panel point one nearer the tower
      if (i === 4) return;
      const mid = (y + 145) / 2, half = (x + near[0]) / 2;
      web += line(m(near[0]), near[1], m(x), mid) + line(m(x), mid, m(near[0]), 145) + line(m(half), (mid + 145) / 2, m(half), 145);
      if (i > 4) road += line(m(half), 145, m(half), 165);
    });
  }
  chords += line(73, 145, 1410, 145);
  const g = (d, w, c, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${(w * lw).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
  const truss = (c) => g(web, 0.62, c) + g(chords, 1.15, c);
  const tower = [277, 1206].map((x) => `<path d="M${X(x - 4)} ${Y(1)}H${X(x + 4)}L${X(x + 6)} ${Y(172)}H${X(x - 6)}Z" fill="#DCE6F4"/><path d="M${X(x - 20)} ${Y(174)}L${X(x - 10)} ${Y(168)}H${X(x + 10)}L${X(x + 20)} ${Y(174)}V${Y(181)}H${X(x - 20)}Z" fill="${C.sky2}"/>`).join('');
  const ends = [73, 1410].map((x) => `<path d="M${X(x - 14)} ${Y(156)}L${X(x)} ${Y(147)}L${X(x + 14)} ${Y(156)}V${Y(181)}H${X(x - 14)}Z" fill="${C.sky2}"/>`).join('');
  const lamps = Array.from({ length: 53 }, (_, i) => `<circle cx="${X(277 + i * 929 / 52)}" cy="${Y(162)}" r="${(lw * 0.6).toFixed(2)}"/>`).join('');
  const all = `<g transform="translate(${(11 * u).toFixed(1)} ${(-3 * u * v).toFixed(1)})" opacity=".45">${truss(C.sky2)}</g>
${ends}${truss('url(#lit)')}${g(road, 0.55, C.blue)}${g(line(-400, 165, 1883, 165), 1.7, '#BFD8F5')}${tower}<g fill="${C.moon}">${lamps}</g>`;
  return { top: Number(Y(5)), all };
}
// w × h: the drawing's size in the page's px; k: how many picture px to one of those
function hooghly({ w, h, river, k, towers, v, lw, tall }) {
  const r = rng(61), wy = h - river, b = bridge({ x0: towers[0], x1: towers[1], water: wy, v, lw });
  const bank = `${skyline(r, { x1: w, y: wy, hMin: tall * 0.35, hMax: tall, fill: '#16305F', lit: C.amber, litChance: 0.12, step: [tall * 0.28, tall * 0.8] })}
${skyline(r, { x1: w, y: wy, hMin: tall * 0.08, hMax: tall * 0.24, fill: C.deep, lit: C.frost, litChance: 0.1, step: [tall * 0.2, tall * 0.7] })}`;
  const defs = `<linearGradient id="lit" gradientUnits="userSpaceOnUse" x1="0" y1="${b.top}" x2="0" y2="${wy}"><stop offset="0" stop-color="${C.blue}"/><stop offset="1" stop-color="#DCE6F4"/></linearGradient>
<linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17356B"/><stop offset="1" stop-color="${C.deep}"/></linearGradient>
<linearGradient id="fade" gradientUnits="userSpaceOnUse" x1="0" y1="${wy}" x2="0" y2="${wy + river * 0.8}"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<mask id="under"><rect y="${wy}" width="${w}" height="${river}" fill="url(#fade)"/></mask>
<filter id="wet" x="-5%" width="110%"><feGaussianBlur stdDeviation="${lw * 0.9} ${lw * 0.35}"/></filter><filter id="halo"><feGaussianBlur stdDeviation="${lw * 3}"/></filter>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * k}" height="${h * k}" viewBox="0 0 ${w} ${h}" style="display:block"><defs>${defs}</defs>
${bank}<g filter="url(#halo)" opacity=".4">${b.all}</g>${b.all}
${rect(0, wy, w, river, 'url(#deep)')}<g mask="url(#under)"><g transform="translate(0 ${wy * 1.72}) scale(1 -.72)" filter="url(#wet)">${b.all}</g></g></svg>`;
}
// the full moon over it: its seas as soft patches, lit a little from the left
function fullMoon() {
  const sea = (x, y, rx, ry, a, o = 0.5) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" opacity="${(o * 0.8).toFixed(2)}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600" style="display:block"><defs>
<radialGradient id="air"><stop offset=".48" stop-color="${C.moon}" stop-opacity=".34"/><stop offset=".7" stop-color="${C.amber}" stop-opacity=".1"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
<radialGradient id="ball" cx=".38" cy=".36" r=".72"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="${C.moon}"/><stop offset="1" stop-color="${C.frost}"/></radialGradient>
<clipPath id="disc"><circle cx="300" cy="300" r="150"/></clipPath><filter id="soft"><feGaussianBlur stdDeviation="7"/></filter></defs>
<circle cx="300" cy="300" r="300" fill="url(#air)"/><circle cx="300" cy="300" r="150" fill="url(#ball)"/>
<g clip-path="url(#disc)"><g fill="${C.mute}" filter="url(#soft)">${sea(244, 236, 44, 34, -20)}${sea(312, 226, 27, 23, 10)}${sea(348, 262, 32, 25, 30)}${sea(392, 238, 15, 20, 0, 0.45)}${sea(376, 304, 25, 18, 50, 0.4)}${sea(214, 312, 42, 58, 12, 0.42)}${sea(272, 356, 32, 21, 0, 0.34)}</g>
<g fill="#FFFFFF" opacity=".85" filter="url(#soft)"><circle cx="292" cy="414" r="10"/><circle cx="236" cy="290" r="7"/></g></g></svg>`;
}

// the magazine cover in the hero (WinterHome.jsx): the last tram coming up a foggy street, the Victoria Memorial and a
// full moon behind it. The masthead and the cover line are set over it by the page.
function coverScene() {
  const r = rng(23), w = 680, h = 720, back = '#24508F', mid = '#122A56';
  const side = (x1, flip) => `<g${flip ? ` transform="translate(${w} 0) scale(-1 1)"` : ''}>${rect(0, 250, x1, 350, mid)}${rect(0, 300, x1 - 62, 300, C.deep)}
${[0, 1, 2, 3, 4].map((i) => [0, 1].map((k) => (r() < 0.62 ? rect(18 + k * 44, 326 + i * 46, 20, 28, C.amber, `opacity="${(0.45 + r() * 0.5).toFixed(2)}"`) : '')).join('')).join('')}${rect(x1 - 46, 280, 14, 20, C.amber, 'opacity=".5"')}${rect(x1 - 46, 366, 14, 20, C.amber, 'opacity=".35"')}</g>`;
  const lamp = (x) => `${glow(x, 402, 80, C.moon, 0.5, `p${x}`)}${rect(x - 3, 410, 6, 184, C.deep)}${circle(x, 402, 12, C.moon)}`;
  const memorial = `<g fill="${back}">${rect(168, 420, 344, 180, back)}${rect(258, 372, 164, 60, back)}${rect(290, 330, 100, 50, back)}${path('M282 332 Q282 226 340 214 Q398 226 398 332 Z', back)}${rect(336, 184, 8, 34, back)}${circle(340, 182, 7, back)}
${[186, 494].map((x) => `${rect(x - 22, 386, 44, 40, back)}${path(`M${x - 24} 388 Q${x - 22} 346 ${x} 342 Q${x + 22} 346 ${x + 24} 388 Z`, back)}`).join('')}</g>`;
  const fogs = [[452, 0.16], [496, 0.22], [540, 0.18]].map(([y, o]) => rect(-20, y, w + 40, 30, C.frost, `rx="15" opacity="${o}"`)).join('');
  const tram = `${glow(340, 552, 210, C.moon, 0.5, 'hl')}<line x1="340" y1="376" x2="340" y2="130" stroke="${C.deep}" stroke-width="4"/>
${rect(238, 374, 204, 222, C.red, `rx="26" stroke="${C.deep}" stroke-width="6"`)}${rect(228, 366, 224, 24, C.deep, 'rx="12"')}
${rect(276, 398, 128, 28, C.deep, 'rx="4"')}<text x="340" y="419" text-anchor="middle" font-family="${mono}" font-size="19" font-weight="700" letter-spacing="2" fill="${C.amber}">CALCUTTA</text>
${[256, 316, 376].map((x) => rect(x, 436, 48, 66, C.moon, `rx="5" stroke="${C.deep}" stroke-width="4"`)).join('')}
${rect(241, 516, 198, 14, C.ivory)}${circle(340, 554, 19, C.deep)}${circle(340, 554, 14, '#FFFFFF')}${circle(268, 556, 7, C.amber)}${circle(412, 556, 7, C.amber)}${rect(250, 590, 180, 14, C.deep, 'rx="5"')}`;
  return svg(w, h, `${rect(0, 0, w, h, 'url(#s)')}${stars(r, 70, w, 330, C.ivory)}${glow(340, 278, 330, C.moon, 0.35, 'mn')}${circle(340, 278, 146, C.moon)}
${memorial}${fogs}${side(146)}${side(146, true)}${rect(0, 594, w, 126, C.deep)}${path('M286 598 L150 720 L166 720 L298 598 Z M394 598 L530 720 L514 720 L382 598 Z', '#24508F')}
${lamp(172)}${lamp(508)}${tram}`, { defs: sky() });
}

export default [
  { out: `public${D}/winter/skyline.webp`, w: 2400, h: 800, clear: 60, svg: hooghly({ w: 1440, h: 480, river: 150, k: 5 / 3, towers: [350, 1090], v: 1.6, lw: 3.6, tall: 130 }) },
  { out: `public${D}/winter/skyline-phone.webp`, w: 1170, h: 1080, clear: 60, svg: hooghly({ w: 390, h: 360, river: 206, k: 3, towers: [40, 350], v: 2, lw: 1.7, tall: 62 }) },
  { out: `public${D}/winter/moon.webp`, w: 600, h: 600, clear: 100, svg: fullMoon() },
  { out: `public${D}/winter/cover-art.webp`, w: 680, h: 720, svg: coverScene() },
  { out: `public${D}/articles/the-longest-night/cover.jpg`, w: W, h: H, svg: longest() },
  { out: `public${D}/articles/notes-from-a-rooftop/cover.jpg`, w: W, h: H, svg: rooftop() },
  { out: `public${D}/articles/what-the-year-kept/cover.jpg`, w: W, h: H, svg: kept() },
  { out: `public${D}/articles/fog-over-the-river/cover.jpg`, w: W, h: H, svg: fog() },
  { out: `public${D}/articles/twelve-months-in-one-drawer/cover.jpg`, w: W, h: H, svg: drawer() },
  { out: `public${D}/articles/resolutions-we-wont-keep/cover.jpg`, w: W, h: H, svg: resolutions() },
];
