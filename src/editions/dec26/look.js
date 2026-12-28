// December 2026's look, "a Calcutta winter": the design team's icy palette, white, blue and silver only, over the whole
// edition. Frost-white pages, deep navy ink (borders, text, hard shadows, the night hero), royal-blue handwriting, silver
// strings, ice-blue highlights, and a bold grotesk for headings (Archivo Black), as on the design's magazine cover. The
// home page is its own (WinterHome.jsx). Every colour and font the site's shared pieces are drawn with, by role: the
// pages use them as CSS variables (var(--ink), var(--font-head): lib/edition.js puts them on the page), so a value here
// restyles that role everywhere in this edition, and only in this edition. Every edition's look must have the same keys
// (src/editions/index.js). The role names are shared by all editions: here "yellow" is ice, "red" is royal blue.
export const LOOK = {
  colors: {
    // the palette
    page: '#F3F8FD',
    outside: '#DCE8F4',
    card: '#FFFFFF',
    cream: '#E8F1FA',
    ink: '#0F2142',
    text: '#253A5E',
    hand: '#1E4FB8',
    string: '#8796AE',
    dek: '#3A5A88',
    wire: '#5F7699',
    yellow: '#BFE0F7',
    red: '#2F6BD0',
    blue: '#4A90E2',
    green: '#2487AC',
    purple: '#6272D9',
    pink: '#A9C1F0',
    mint: '#9FE0EC',
    // the photo wall
    wall: '#12264A',
    amber: '#BFE0F7',
    wallInk: '#FFFFFF',
    mutedDark: '#C9D8EC',
    peg: '#C3CEDD',
    bulb: '#D6EEFF',
    spark: '#F4FAFF',
    // dark panels (photo viewer, phone menu)
    labelDark: '#E4EEF9',
    ruleDark: '#4C6A99',
    // quieter details
    muted: '#4E6282',
    grey: '#475B7C',
    bioText: '#253A5E',
    introLabel: '#1E4FB8',
    introText: '#2C4266',
    done: '#A5B6CE',
    rule: '#B7CBE2',
    faint: '#E4ECF6',
    edge: '#C9D9EC',
    blank: '#E2ECF7',
    slotLine: '#A6BAD6',
    slotInk: '#475B7C',
    slotDark: '#1D3763',
    slotDarkLine: '#7E9AC4',
    slotDarkInk: '#FFFFFF',
    snake: '#2487AC',
  },
  // font stacks (self-hosted: src/styles/fontfaces.css)
  fonts: {
    head: "'Archivo Black', sans-serif", // headings, titles, big numbers (always uppercase)
    mono: "'Space Mono', monospace", // labels, meta lines, buttons (uppercase, letter-spaced)
    hand: "'Caveat', cursive", // handwritten notes, deks, captions
    serif: "'Instrument Serif', Georgia, serif", // "Photo wall", "TerraNotes", the intro headline
    body: "'Figtree', system-ui, sans-serif", // UI body text
    read: "'Newsreader', Georgia, serif", // article paragraphs
    script: "'Pinyon Script', 'Snell Roundhand', cursive", // a neat copperplate script (not used this month)
  },
  fontsCss: '',
  // the decorations' own colours, where they need one the palette doesn't have (festive/)
  art: { snow: '#FFFFFF', frost: '#E8F1F7', mug: '#2F6BD0', cocoa: '#4A5E80', carrot: '#7FB8EA' },
};
