// Writes src/data/photoFiles.js: the names of the pictures in public/gallery/ (the photo wall's pool). The build runs it,
// so a photo dropped into that folder shows up with nothing else to edit.
import { readdirSync, writeFileSync } from 'node:fs';

const files = readdirSync(new URL('../public/gallery/', import.meta.url)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort();
writeFileSync(new URL('../src/data/photoFiles.js', import.meta.url), `// Written by tools/list-photos.mjs from public/gallery/: don't edit by hand.\nexport const FILES = ${JSON.stringify(files, null, 2)};\n`);
