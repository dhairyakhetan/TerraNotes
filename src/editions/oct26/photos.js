// October 2026's photo wall (its home page) and its "See every photo" viewer: readers' photos, SHOW of them at a time.
//   photo: put the picture in public/editions/<edition id>/photos/ and write its path, e.g. '/editions/oct26/photos/terrace.webp'
//   tint:  colour shown in its place until there is a photo
// Leave caption '' and the design's placeholder shows instead; with no place, the viewer just says "Highlight 01".
// The wall has 5 spots: SHOW of these hang there (and in the viewer), picked at random by lib/photoPick.js, kept for a
// few hours like the opening animation, and picked again on a hard refresh.

export const SHOW = 5;

export const PHOTOS = [
  { photo: '/editions/oct26/photos/city-dusk.webp', caption: 'The city switching on', place: '', tint: '#FFB400' },
  { photo: '/editions/oct26/photos/sea-sunset.webp', caption: 'One ship, one pink sky', place: '', tint: '#FF4F8B' },
  { photo: '/editions/oct26/photos/misty-hills.webp', caption: 'Hills playing hide and seek', place: '', tint: '#FF7A2F' },
  { photo: '/editions/oct26/photos/setu-sunset.webp', caption: 'The sun, caught in cables', place: '', tint: '#18C7B8' },
  { photo: '/editions/oct26/photos/kindness.webp', caption: 'One cup, warmly shared', place: '', tint: '#B6E04B' },
  { photo: '/editions/oct26/photos/window-seat.webp', caption: 'Littlest traveller, best seat', place: '', tint: '#FFB400' },
  { photo: '/editions/oct26/photos/sun-through-leaves.webp', caption: 'Morning sneaking through', place: '', tint: '#FF4F8B' },
  { photo: '/editions/oct26/photos/full-moon.webp', caption: 'Just the moon tonight', place: '', tint: '#FF7A2F' },
  { photo: '/editions/oct26/photos/beach-clouds.webp', caption: 'Moonlight riding the waves', place: '', tint: '#18C7B8' },
  { photo: '/editions/oct26/photos/howrah-bridge.webp', caption: 'Howrah dressed in blue', place: '', tint: '#B6E04B' },
  { photo: '/editions/oct26/photos/sky-on-fire.webp', caption: 'Traffic stops, sky doesn’t', place: '', tint: '#FFB400' },
  { photo: '/editions/oct26/photos/afternoon-clouds.webp', caption: 'A lazy, cloudy commute', place: '', tint: '#FF4F8B' },
  { photo: '/editions/oct26/photos/blue-skyline.webp', caption: 'Everything turned blue', place: '', tint: '#FF7A2F' },
  { photo: '/editions/oct26/photos/palms-at-sunset.webp', caption: 'Palms against the embers', place: '', tint: '#18C7B8' },
  { photo: '/editions/oct26/photos/silver-lining.webp', caption: 'Found the silver lining', place: '', tint: '#B6E04B' },
  { photo: '/editions/oct26/photos/wall-of-notes.webp', caption: 'So many little voices', place: '', tint: '#FFB400' },
  { photo: '/editions/oct26/photos/night-flight.webp', caption: 'Boarding after dark', place: '', tint: '#FF4F8B' },
  { photo: '/editions/oct26/photos/maa-kali.webp', caption: 'Maa, in gold and marigold', place: '', tint: '#FF7A2F' },
  { photo: '/editions/oct26/photos/festive-lights.webp', caption: 'Driving under the stars', place: '', tint: '#18C7B8' },
  { photo: '/editions/oct26/photos/pink-sky.webp', caption: 'The city, dipped in orange', place: '', tint: '#B6E04B' },
];
