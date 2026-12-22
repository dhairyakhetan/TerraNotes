// December 2026's articles, in order (the order sets their numbers, 01, 02…, and the "next on the line" chain), and the
// tags they use (tag colours: color = the tag, ink = text on it). Every field is explained at the top of
// src/data/articles.js. PLACEHOLDERS: these six pieces are stand-ins written to fill the design (no writer, author:
// null) until the writing team's December pieces arrive; replace each one whole, keeping the writers' text verbatim.
// Covers (900 × 1200) are drawn by tools/art/dec26.mjs into public/editions/dec26/articles/<slug>/, with their WebP
// copies (tools/make-card-covers.mjs).

// night colours: lamplight, frost, rose, sage, lilac, ember
export const TAGS = {
  Essay: { color: '#E0263C', ink: '#FFFFFF' },
  'Field notes': { color: '#1F9254', ink: '#FFFFFF' },
  Reportage: { color: '#3C7BD9', ink: '#FFFFFF' },
  Poetry: { color: '#F4B731', ink: '#173A2C' },
  Prose: { color: '#F27BA0', ink: '#173A2C' },
  Dispatch: { color: '#8A5CD6', ink: '#FFFFFF' },
};

const D = 'Dec 2026';
const cover = (slug) => `/editions/dec26/articles/${slug}/cover.jpg`;

export const ARTICLES = [
  {
    slug: 'the-longest-night', tag: 'Essay', title: 'The Longest Night', dek: 'on 21 December, and what we do with the extra dark', cover: cover('the-longest-night'), alt: 'a crescent moon over dark rooftops, one window lit', author: null, featured: true, date: D, readTime: '3',
    body: [
      'On the twenty-first the sun set before most of us had left school. By the time I reached home the street lamps were already on, and the sky over the water tank on our roof had gone from orange to a blue so dark it looked painted.',
      'I used to think of the solstice as a date in a geography textbook. This year I noticed it in my body first. I was hungry earlier. I wanted the lights on at five. My sister started calling dinner "supper", as if the word itself could make the evening longer.',
      'There is a kind of permission in a long night. Nobody expects much from you at seven when it feels like ten. You can sit with a book you are not being tested on, or lie on the floor and listen to the pressure cooker next door, and it counts as an evening well spent.',
      { quote: 'Nobody expects much from you at seven when it feels like ten.' },
      'From here the days get longer, a minute or two at a time. You will not notice it until some evening in January when you look up from your desk and the sky is still light. Until then, I am keeping the lamp on and the window open a crack, because the cold air smells like smoke and oranges, and that only happens now.',
    ],
  },
  {
    slug: 'notes-from-a-rooftop', tag: 'Field notes', title: 'Notes From a Rooftop at 2 a.m.', dek: 'what the city sounds like when it thinks nobody is listening', cover: cover('notes-from-a-rooftop'), alt: 'a rooftop at night with a water tank, a clothesline and stars', author: null, date: D, readTime: '2',
    body: [
      'I could not sleep, so I took a blanket up to the roof and wrote down everything I heard for an hour.',
      { log: [['PLACE', 'a roof, north Kolkata'], ['TIME', '2:00 to 3:00 a.m.'], ['TEMPERATURE', 'blanket weather']] },
      '2:04. A dog three lanes over, answered by another, then a long argument between them that nobody wins.',
      '2:15. A train horn from somewhere past the canal. It sounds closer at night. My father says that is because the air is colder and carries sound further, and I have decided to believe him.',
      '2:31. A scooter with a bad silencer. A man singing half a film song and forgetting the rest.',
      '2:58. Nothing at all for almost a minute. I did not know the city could do that.',
    ],
  },
  {
    slug: 'what-the-year-kept', tag: 'Reportage', title: 'What the Year Kept', dek: 'four people, one object each from 2026', cover: cover('what-the-year-kept'), alt: 'four small objects on a dark table: a ticket, a key, a shell and a pressed flower', author: null, date: D, readTime: '4',
    body: [
      'We asked four people from around the school to bring one thing they had kept from this year, and to tell us why it was still in their bag, drawer or pocket.',
      { h2: 'A bus ticket' },
      '"It is from the first time I went to the library on my own. I could have taken a cab. I wanted to see if I could do it." The ticket is soft from folding and the print has almost faded.',
      { h2: 'A spare key' },
      '"My grandmother gave it to me when she moved in with us. It does not open anything here. It opened her old flat."',
      { h2: 'A shell from Mandarmani' },
      '"Everyone else collected the big ones. I liked this one because it has a hole in it, like something tried and gave up."',
      { h2: 'A pressed shiuli flower' },
      '"From Pujo. It went brown in a week but I keep it in my diary anyway. I open to that page sometimes and it still smells a little."',
    ],
  },
  {
    slug: 'fog-over-the-river', tag: 'Poetry', title: 'Fog Over the River', dek: 'a short poem for the first cold morning', cover: cover('fog-over-the-river'), alt: 'a bridge disappearing into fog over a dark river', author: null, date: D, readTime: '1',
    body: [
      'The bridge forgets its other half\nsomewhere in the white.\nThe ferry hums like it is thinking.',
      'A man on the ghat holds his tea\nwith both hands,\nas if it might leave.',
      'I count the lamps across the water\nand lose them at four.\nThe river keeps the rest.',
    ],
  },
  {
    slug: 'twelve-months-in-one-drawer', tag: 'Prose', title: 'Twelve Months in One Drawer', dek: 'clearing out a desk at the end of the year', cover: cover('twelve-months-in-one-drawer'), alt: 'an open desk drawer full of notes, pens and photographs, lit by a lamp', author: null, date: D, readTime: '3',
    body: [
      'Every December I tell myself I will clean out my desk drawer, and every December I open it and lose an afternoon.',
      'This year there were eleven pens, four of which worked. There was a timetable from January with the free periods circled twice. There was a chit from a friend that just said "LOOK AT HIS SOCKS", and I laughed out loud before I remembered whose socks.',
      { checklist: [['throw away the dead pens', true], ['keep the chit', true], ['return the calculator', false], ['decide about the birthday cards', false]], title: 'the plan' },
      'I threw away less than I meant to. The drawer closes now, mostly. I think that is the best a drawer can do.',
    ],
  },
  {
    slug: 'resolutions-we-wont-keep', tag: 'Dispatch', title: 'Resolutions We Won’t Keep', dek: 'an honest list, collected from the group chat', cover: cover('resolutions-we-wont-keep'), alt: 'a wall calendar torn to its last page, the 31st circled', author: null, date: D, readTime: '2',
    body: [
      'We asked the group chat for their New Year resolutions and promised not to use names. Here they are, with our honest predictions.',
      { then: [['wake up at 6 every day', 'gone by 4 January'], ['read a book a week', 'one book, a good one'], ['stop saying "literally"', 'literally impossible'], ['drink more water', 'this one might work']], title: 'The odds', labels: ['resolution', 'prediction'] },
      'The one we liked best came in at midnight with no explanation: "be nicer to my brother, but not too nice, he will get suspicious."',
    ],
  },
];
