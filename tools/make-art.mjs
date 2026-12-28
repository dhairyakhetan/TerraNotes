// Draws the editions' pictures: article covers (cover.jpg) and photo-wall pictures (.webp), from the drawing lists in
// tools/art/<edition id>.mjs (each a list of { out, w, h, svg }, built with tools/art/kit.mjs). Most are illustrations
// made in code; a team's own artwork goes in tools/art/<edition id>/ and its entry frames it (kit.mjs print()), so
// both kinds share one cover style. A real photo can also simply replace a picture at its path (then delete its entry). Renders each SVG in Chromium (with the site's own fonts from public/fonts) and saves it with
// sharp. Then run tools/make-card-covers.mjs for the covers' WebP copies.
//   node tools/make-art.mjs            every edition's list
//   node tools/make-art.mjs oct26      one edition's
import { readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { chromium } from 'playwright';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const only = process.argv[2];
const lists = readdirSync(join(ROOT, 'tools/art')).filter((f) => f !== 'kit.mjs' && f.endsWith('.mjs') && (!only || f === `${only}.mjs`));
const fontsCss = (await import('node:fs')).readFileSync(join(ROOT, 'src/styles/fontfaces.css'), 'utf8').replaceAll('url(/fonts/', `url(${pathToFileURL(join(ROOT, 'public/fonts')).href}/`);

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage();
let n = 0;
for (const file of lists) {
  const { default: items } = await import(pathToFileURL(join(ROOT, 'tools/art', file)).href);
  for (const { out, w, h, svg, clear } of items) { // clear: a see-through background, its alpha's quality (.webp only)
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<!doctype html><html><head><style>${fontsCss} html,body{margin:0;background:${clear ? 'transparent' : '#000'}}</style></head><body>${svg}</body></html>`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(80);
    const png = await page.screenshot({ clip: { x: 0, y: 0, width: w, height: h }, omitBackground: !!clear });
    const dest = join(ROOT, out);
    mkdirSync(dirname(dest), { recursive: true });
    const img = sharp(png);
    if (out.endsWith('.webp')) await img.webp({ quality: 82, ...(clear && { alphaQuality: clear }) }).toFile(dest); else await img.jpeg({ quality: 84, mozjpeg: true }).toFile(dest);
    console.log(`${out} ${w}x${h}`);
    n++;
  }
}
await browser.close();
console.log(`${n} pictures`);
