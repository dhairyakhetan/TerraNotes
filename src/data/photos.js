// The photo wall's pool, shared by every edition: whatever is in public/gallery/. Each session hangs SHOW of them, picked
// at random (lib/photoPick.js). To add a photo, drop it in that folder; the build lists it (tools/list-photos.mjs).
// A caption is optional: add a line here under the file's name (without .jpg / .webp). With none, a plainly named file
// ("pink-sky.jpg") is captioned from its name, and a camera's name ("IMG_2041.jpg") reads "A moment".
import { FILES } from './photoFiles.js';

export const SHOW = 5;

const CAPTIONS = {
  'rooftop-moon': 'Moon in a soft haze',
  'fog-lamps': 'Headlights off into the fog',
  'last-tram': 'Every handle free tonight',
  'fairy-lights': 'Little lights, quiet evening',
  'river-night': 'The city that stays up',
  'city-dusk': 'The city switching on',
  'sea-sunset': 'One ship, one pink sky',
  'misty-hills': 'Hills playing hide and seek',
  'setu-sunset': 'The sun, caught in cables',
  'kindness': 'One cup, warmly shared',
  'window-seat': 'Littlest traveller, best seat',
  'sun-through-leaves': 'Morning sneaking through',
  'full-moon': 'Just the moon tonight',
  'beach-clouds': 'Moonlight riding the waves',
  'howrah-bridge': 'Howrah dressed in blue',
  'sky-on-fire': 'Traffic stops, sky doesn’t',
  'afternoon-clouds': 'A lazy, cloudy commute',
  'blue-skyline': 'Everything turned blue',
  'palms-at-sunset': 'Palms against the embers',
  'silver-lining': 'Found the silver lining',
  'wall-of-notes': 'So many little voices',
  'night-flight': 'Boarding after dark',
  'maa-kali': 'Maa, in gold and marigold',
  'festive-lights': 'Driving under the stars',
  'pink-sky': 'The city, dipped in orange',
  'sunset-steps': 'one last light on the steps',
  'flyover-storm': 'rain about to win',
};

const fromName = (n) => (/\d/.test(n) ? 'A moment' : n.charAt(0).toUpperCase() + n.slice(1).replace(/[-_]+/g, ' '));

export const PHOTOS = FILES.map((file) => {
  const name = file.replace(/\.\w+$/, '');
  return { photo: `/gallery/${encodeURIComponent(file)}`, caption: CAPTIONS[name] || fromName(name), place: '', tint: 'var(--muted)' };
});
