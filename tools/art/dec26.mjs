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
// the home page's hero (WinterHome.jsx): Calcutta at night, the Howrah bridge over the river, in icy light. Only what holds
// still: the twinkling stars and the flowing water are drawn over it by River.jsx
function hero() {
  const r = rng(61), w = 1600, h = 800;
  return svg(w, h, `${rect(0, 0, w, h, 'url(#s)')}${stars(r, 60, w, 300, C.ivory)}
${skyline(r, { x1: w, y: 640, hMin: 80, hMax: 240, fill: '#16305F', lit: C.amber, litChance: 0.14 })}
<g transform="translate(0 168.5) scale(1 .75)">${howrah(130, 1470, 674, { ink: '#7FA7E6', lw: 7 })}</g>
${skyline(r, { x1: w, y: 674, hMin: 24, hMax: 96, fill: C.deep, lit: C.frost, litChance: 0.16 })}
${water(r, { y: 672, w, h, fill: '#0D2149', ripple: '#9FD4FA66', n: 0 })}`, { defs: sky() });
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
  { out: `public${D}/winter/skyline.webp`, w: 1600, h: 800, svg: hero() },
  { out: `public${D}/winter/cover-art.webp`, w: 680, h: 720, svg: coverScene() },
  { out: `public${D}/articles/the-longest-night/cover.jpg`, w: W, h: H, svg: longest() },
  { out: `public${D}/articles/notes-from-a-rooftop/cover.jpg`, w: W, h: H, svg: rooftop() },
  { out: `public${D}/articles/what-the-year-kept/cover.jpg`, w: W, h: H, svg: kept() },
  { out: `public${D}/articles/fog-over-the-river/cover.jpg`, w: W, h: H, svg: fog() },
  { out: `public${D}/articles/twelve-months-in-one-drawer/cover.jpg`, w: W, h: H, svg: drawer() },
  { out: `public${D}/articles/resolutions-we-wont-keep/cover.jpg`, w: W, h: H, svg: resolutions() },
];
