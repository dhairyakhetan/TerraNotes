// The words and pictures of December 2026's own home page (WinterHome.jsx), from the design team's mockup. The design's
// wording is kept as written. The essentials' pictures are cut from the mockup and tinted icy
// (public/editions/dec26/winter/): the team's originals can replace them file for file.

// "now trending" in the hero: [section id on the page, its line]
export const TRENDING = [
  ['essentials', 'winter essentials'],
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
  { file: 'scarf', alt: 'a paisley scarf', web: [129, 48, 327], phone: [8, 226, 172], tilt: -1 },
  { file: 'bangles', alt: 'a stack of bangles', web: [605, 100, 214], phone: [220, 244, 144], tilt: 2 },
  { file: 'book', alt: 'A Little Life by Hanya Yanagihara', web: [930, 84, 372], phone: [192, 424, 186], tilt: 1 },
  { file: 'coffee', alt: 'a cup of black coffee', web: [188, 424, 278], phone: [16, 432, 160], tilt: -2 },
  { file: 'boots', alt: 'a pair of sheepskin boots', web: [596, 552, 248], phone: [12, 632, 176], tilt: 1 },
  { file: 'gloves', alt: 'a pair of leather gloves', web: [944, 434, 300], phone: [202, 612, 172], tilt: -1.5 },
];
