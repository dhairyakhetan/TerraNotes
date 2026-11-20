// November 2026's articles, in order (the order sets their numbers, 01, 02…, and the "next on the line" chain), and the
// tags they use (tag colours: color = the tag, ink = text on it). Every field is explained at the top of
// src/data/articles.js. PLACEHOLDERS for now: the titles and deks are ideas to replace with the writers' real pieces
// (their text goes in verbatim, typos included), covers and writers are empty, so the design's placeholders show.
// Covers and photos go in public/editions/nov26/articles/<slug>/.

// fall colours: rust, olive, slate, plum, mustard, terracotta
export const TAGS = {
  Essay: { color: '#B5432A', ink: '#FFFAF1' },
  'Field notes': { color: '#6B7F3A', ink: '#FFFAF1' },
  Reportage: { color: '#4F6D7A', ink: '#FFFAF1' },
  Poetry: { color: '#7A4E6B', ink: '#FFFAF1' },
  Prose: { color: '#E3A23B', ink: '#3B2418' },
  Dispatch: { color: '#D98B6C', ink: '#3B2418' },
};

const body = (what) => [
  `[${what}: the writer's text goes here, as they sent it.]`,
  { h2: '[A heading]' },
  '[More of the piece. Paragraphs, a pull quote, a photo: every block a piece can use is listed at the top of src/data/articles.js.]',
  { quote: '[A line from the piece worth pulling out.]', by: '[who said it]' },
  '[The end of the piece.]',
];

export const ARTICLES = [
  { slug: 'sweater-weather', tag: 'Essay', title: '[Sweater Weather]', dek: '[on the first cold morning and the jumper that comes out of the cupboard]', cover: '', alt: 'a knitted jumper and a cup of chai by a window', author: '', featured: true, date: 'Nov 2026', readTime: '', body: body('An essay') },
  { slug: 'falling-leaves', tag: 'Poetry', title: '[Falling Leaves]', dek: '[a poem on letting go, one leaf at a time]', cover: '', alt: 'a maple leaf falling past a lamp post', author: '', date: 'Nov 2026', readTime: '', body: body('A poem') },
  { slug: 'winter-in-kolkata', tag: 'Reportage', title: '[Kolkata Gets Its Winter]', dek: '[nolen gur, fog on the Hooghly and the city’s three cold weeks]', cover: '', alt: 'morning fog over Howrah Bridge', author: '', date: 'Nov 2026', readTime: '', body: body('A report') },
  { slug: 'the-reading-nook', tag: 'Field notes', title: '[The Reading Nook]', dek: '[five books to read under a blanket this month]', cover: '', alt: 'a stack of books, a blanket and fairy lights', author: '', date: 'Nov 2026', readTime: '', body: body('A list') },
  { slug: 'exam-season-again', tag: 'Prose', title: '[Exam Season, Again]', dek: '[pre-boards, cold hands and the last stretch before December]', cover: '', alt: 'a desk with notes, a lamp and a mug at night', author: '', date: 'Nov 2026', readTime: '', body: body('A piece') },
  { slug: 'letters-to-autumn', tag: 'Dispatch', title: '[Letters to Autumn]', dek: '[readers write to the season that leaves too soon]', cover: '', alt: 'handwritten letters tied with twine and a dried leaf', author: '', date: 'Nov 2026', readTime: '', body: body('Readers’ letters') },
];
