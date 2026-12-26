import { hardRefresh } from './introNotebook.js';

// The photo wall hangs `show` photos from the pool (data/photos.js), picked at random. The pick holds for the session
// (this tab), and is drawn again on a hard refresh. The build (no window) gets every photo; automated browsers (tests)
// the first `show`, so screenshots stay the same.
export function pickPhotos(photos, show) {
  if (photos.length <= show || typeof window === 'undefined') return photos;
  if (navigator.webdriver) return photos.slice(0, show);
  const draw = () => [...photos].map((p) => [Math.random(), p]).sort((a, b) => a[0] - b[0]).slice(0, show).map(([, p]) => p);
  try {
    const saved = JSON.parse(sessionStorage.getItem('tn-photos') || 'null');
    const kept = saved && !hardRefresh() && saved.map((src) => photos.find((p) => p.photo === src));
    if (kept && kept.length === show && kept.every(Boolean)) return kept;
    const pick = draw();
    sessionStorage.setItem('tn-photos', JSON.stringify(pick.map((p) => p.photo)));
    return pick;
  } catch {
    return draw(); // no storage (some private modes): a new pick each visit
  }
}
