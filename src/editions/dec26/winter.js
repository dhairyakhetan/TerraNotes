// The words and pictures of December 2026's own home page (WinterHome.jsx), from the design team's mockup. The design's
// wording is kept as written. The essentials' pictures are cut from the mockup and tinted icy
// (public/editions/dec26/winter/): the team's originals can replace them file for file.
// BILLBOARD and COOKED are PLACEHOLDERS: the mockup names them but has nothing in them yet. Give an entry a `photo`
// ('/editions/dec26/winter/<file>') and a title, and it takes the placeholder's place.

// "now trending" in the hero: [section id on the page, its line]
export const TRENDING = [
  ['essentials', 'winter essentials,'],
  ['billboard', 'billboard of the szn'],
  ['cooked', 'cooked up'],
  ['articles', 'articles and adda'],
  ['members', 'team meet'],
  ['workout', 'mind workout'],
];

// the magazine cover in the hero
export const COVER = {
  blurb: 'good morning calcutta. this winter, we have something to look forward to. so open aq and check it out and i assure you, you’ll like what you see.',
  signoff: ['YOU KNOW YOU LOVE ME.', 'XOXO, AQ'],
  line: ['WINTER', 'RENDEZVOUS IN'],
};

// "Just some winter essentials": each cut-out and where it sits, [left, top, width] in px of the section, per layout
export const ESSENTIALS = [
  { file: 'scarf', alt: 'a paisley scarf', web: [129, 42, 327], phone: [8, 214, 176], tilt: -1 },
  { file: 'bangles', alt: 'a stack of bangles', web: [585, 74, 222], phone: [216, 236, 148], tilt: 2 },
  { file: 'book', alt: 'A Little Life by Hanya Yanagihara', web: [918, 80, 372], phone: [192, 410, 190], tilt: 1 },
  { file: 'coffee', alt: 'a cup of black coffee', web: [188, 388, 278], phone: [14, 418, 164], tilt: -2 },
  { file: 'boots', alt: 'a pair of sheepskin boots', web: [590, 508, 248], phone: [12, 612, 184], tilt: 1 },
  { file: 'gloves', alt: 'a pair of leather gloves', web: [926, 404, 306], phone: [200, 590, 176], tilt: -1.5 },
];

export const BILLBOARD = [1, 2, 3, 4].map((n) => ({ photo: '', title: `[billboard ${n}]` }));

export const COOKED = [1, 2, 3].map((n) => ({ photo: '', title: `[recipe ${n}]`, line: '[what goes in it, and why it is a winter thing]' }));
