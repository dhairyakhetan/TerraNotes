// December 2026's look, "Christmas & New Year": the issue reads like one winter night at the end of the year, Christmas
// lights and snow over the rooftops, from dusk to the first minute of 2027. A near-black navy sky for the page, ivory for ink and text (so the shared pieces draw
// inverted: ivory borders and buttons on night cards), frost blue for handwriting, and one warm accent, lamplight amber,
// for what's featured and the primary buttons' shadow. Headings in Cormorant Garamond (a light display serif, set large),
// clock times and labels in JetBrains Mono. Every colour and font the site's shared pieces are drawn with, by role: the
// pages use them as CSS variables (var(--ink), var(--font-head): lib/edition.js puts them on the page), so a value here
// restyles that role everywhere in this edition, and only in this edition. Every edition's look must have the same keys
// (src/editions/index.js). The home page itself (NightHome.jsx) draws with these same variables.
export const LOOK = {
  colors: {
    // the palette (CLAUDE.md)
    page: '#0B1020', // the page: the night sky
    outside: '#070A15', // around the page; the rooftops on the horizon
    card: '#141A2E', // cards (one step up from the sky); text on ink
    cream: '#1A2138', // soft cards, a second step up
    ink: '#EEE8DC', // borders, text, hard shadows, light fills: ivory
    text: '#D6D1C6', // body text
    hand: '#9DBCE4', // handwriting: frost blue
    string: '#6C7796', // the strings things hang from
    dek: '#A9B2C8', // deks (the line under a title)
    wire: '#4A5470', // the menu's wire; quiet handwritten notes
    yellow: '#F2B655', // lamplight: featured, primary buttons' shadow, the one accent
    red: '#E0675B', // a wrong answer
    blue: '#7FA7E6',
    green: '#7CC4A0',
    purple: '#A895E8',
    pink: '#E89AB8',
    mint: '#A6E3CF',
    // the photo wall
    wall: '#070A15', // its panel: the building at night
    amber: '#F2B655', // its prints' shadows and tagline
    wallInk: '#EEE8DC', // "[photo]" on an empty print
    mutedDark: '#8D96B0', // its strings; small print on dark panels (photo viewer, phone menu)
    peg: '#C9A46A', // pegs
    bulb: '#FFD58A', // fairy-light bulbs
    spark: '#FFF3D6', // sparkles; stars
    // dark panels (photo viewer, phone menu)
    labelDark: '#EEE8DC', // labels on dark
    ruleDark: '#3A4360', // lines on dark
    // quieter details
    muted: '#8D96B0', // quiet text
    grey: '#9AA2BA', // secondary text (the words game's "/ say it /")
    bioText: '#CFCAC0', // a member's bio on their profile card
    introLabel: '#F2B655', // "Introduction" on the home intro card
    introText: '#CFCAC0', // the home intro card's lines
    done: '#56607C', // a ticked checklist item
    rule: '#262E4A', // thin rules
    faint: '#1C2340', // faint marks
    edge: '#232B47', // the home page's edge against the outside; window frames
    blank: '#1B2238', // an empty photo or face
    slotLine: '#3A4566', // an empty picture's dashed edge
    slotInk: '#8D96B0', // an empty picture's label and icon
    slotDark: '#0F1426', // the same on dark cards
    slotDarkLine: '#3A4566',
    slotDarkInk: '#EEE8DC',
    snake: '#7CC4A0', // the games card's pixel snake (shared/GameCard.jsx)
  },
  // font stacks (self-hosted: src/styles/fontfaces.css)
  fonts: {
    head: "'Cormorant Garamond', Georgia, serif", // headings, titles, big numbers
    mono: "'JetBrains Mono', ui-monospace, monospace", // clock times, labels, meta lines, buttons
    hand: "'Instrument Serif', Georgia, serif", // notes, deks, captions: a quiet editorial hand
    serif: "'Cormorant Garamond', Georgia, serif", // "TerraNotes", the big display lines
    body: "'Figtree', system-ui, sans-serif", // UI body text
    read: "'Newsreader', Georgia, serif", // article paragraphs
    script: "'Pinyon Script', 'Snell Roundhand', cursive", // not used this month
  },
  fontsCss: '',
  // the drawings' own colours (the moon, the frost on the windows, lit windows, the Christmas tree)
  art: { moon: '#F4EEDF', moonShade: '#0B1020', frost: '#DCE6F4', lit: '#F2B655', roof: '#070A15', pine: '#1E4A3A' },
};
