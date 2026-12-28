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

// the contents page of the magazine as it opens (Opening.jsx): [section id on the page, its line, what's in it]
export const contents = ({ articles, words, members }) => [
  ['essentials', 'winter essentials', ESSENTIALS.map((e) => e.file).join(', ')],
  ...(articles.length ? [['articles', 'articles and adda', articles.map((a) => a.title).join(' · ')]] : []),
  ['photos', 'photo wall', 'pictures from our readers'],
  ['members', 'team meet', `the ${members.length} of us who made it`],
  ['workout', 'mind workout', `${words.length} words to bring back, and three games`],
];

// the magazine cover in the hero
export const COVER = {
  blurb: 'good morning calcutta. this winter, we have something to look forward to. so open aq and check it out and i assure you, you’ll like what you see.',
  signoff: 'you know you love me. xoxo, AQ',
  line: 'Winter rendezvous in Calcutta',
};

// "Just some winter essentials": each cut-out and where it sits, [left, top, width] in px of the section, per layout
export const ESSENTIALS = [
  { file: 'scarf', alt: 'a paisley scarf', web: [84, 26, 236], phone: [8, 176, 120], tilt: -1 },
  { file: 'bangles', alt: 'a stack of bangles', web: [528, 316, 172], phone: [142, 188, 108], tilt: 2 },
  { file: 'book', alt: 'A Little Life by Hanya Yanagihara', web: [944, 28, 290], phone: [256, 182, 128], tilt: 1 },
  { file: 'coffee', alt: 'a cup of black coffee', web: [294, 254, 226], phone: [8, 314, 116], tilt: -2 },
  { file: 'boots', alt: 'a pair of sheepskin boots', web: [716, 344, 204], phone: [134, 330, 120], tilt: 1 },
  { file: 'gloves', alt: 'a pair of leather gloves', web: [1120, 256, 250], phone: [264, 312, 118], tilt: -1.5 },
];
