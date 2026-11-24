// November 2026's articles, in order (the order sets their numbers, 01, 02…, and the "next on the line" chain), and the
// tags they use (tag colours: color = the tag, ink = text on it). Every field is explained at the top of
// src/data/articles.js. These two are the design team's placeholder pieces (from the design): replace them with the
// writers' real pieces (their text goes in verbatim, typos included). Covers and writers are empty, so the design's
// placeholders show. Covers and photos go in public/editions/nov26/articles/<slug>/.

// fall colours: rust, olive, slate, plum, mustard, terracotta
export const TAGS = {
  Essay: { color: '#B5432A', ink: '#FFFAF1' },
  'Field notes': { color: '#6B7F3A', ink: '#FFFAF1' },
  Reportage: { color: '#4F6D7A', ink: '#FFFAF1' },
  Poetry: { color: '#7A4E6B', ink: '#FFFAF1' },
  Prose: { color: '#E3A23B', ink: '#3B2418' },
  Dispatch: { color: '#D98B6C', ink: '#3B2418' },
};

export const ARTICLES = [
  {
    slug: 'the-morning-the-fans-went-off', tag: 'Essay', title: 'The Morning the Fans Went Off', dek: 'the first cool morning of November', cover: '', alt: 'a ceiling fan and a window with soft morning light', author: '', featured: true, date: 'Nov 2026', readTime: '',
    body: [
      'There is one morning every November when you reach for the fan switch out of habit and stop. The air coming through the window has changed. It is not cold, exactly, but it has an edge to it, and the light looks softer, as if someone has turned the city down a notch.',
      'The shawls come out of the trunk smelling of naphthalene. The chai tastes better. Somebody in the family insists the oranges are finally sweet. Nothing dramatic happens, and that is the point: autumn here arrives quietly, and you only notice it when you are already inside it.',
      '[Placeholder article: replace with the real piece.]',
    ],
  },
  {
    slug: 'a-list-of-small-autumn-things', tag: 'Field notes', title: 'A List of Small Autumn Things', dek: 'things noticed this week', cover: '', alt: 'a steaming cup of tea and fallen leaves', author: '', date: 'Nov 2026', readTime: '',
    body: [
      'Things I noticed this week: the first steam rising off a cup at the tea stall. Leaves collecting in the gutter outside school. A street vendor selling roasted peanuts in paper cones again.',
      'The evenings coming earlier, so the walk home happens under streetlights. A playlist that suddenly fits the weather. The quiet satisfaction of a blanket that is finally needed.',
      'Small things, but they add up to a season.',
      '[Placeholder article: replace with the real piece.]',
    ],
  },
];
