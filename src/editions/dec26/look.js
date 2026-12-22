// December 2026's look, "Christmas & New Year": the magazine's own paper-and-ink style dressed for Christmas week. Warm
// cream paper with a candy-cane border (look.css), deep pine-green ink (borders, text, hard shadows), holly-red
// handwriting, gold strings and fairy lights, a pine-green photo wall, and a heavy soft serif for headings (Fraunces
// Black, as on a Christmas card). The decorations (fairy lights, baubles, snow, the countdown to 2027) are in Decor.jsx
// and festive/. Every colour and font the site's shared pieces are drawn with, by role: the pages use them as CSS
// variables (var(--ink), var(--font-head): lib/edition.js puts them on the page), so a value here restyles that role
// everywhere in this edition, and only in this edition. Every edition's look must have the same keys (src/editions/index.js).
export const LOOK = {
  colors: {
    // the palette (CLAUDE.md)
    page: '#FFF8EC', // the page: warm cream paper
    outside: '#F3E3C6', // around the page; quiet fills
    card: '#FFFFFF', // cards; text on ink
    cream: '#FFF1DA', // soft cream cards
    ink: '#173A2C', // borders, text, hard shadows, dark fills: deep pine green
    text: '#24453A', // body text
    hand: '#C4122F', // handwriting: holly red (5.6:1 on the page)
    string: '#B8862B', // the strings things hang from: gold thread
    dek: '#2F6B4F', // deks (the line under a title)
    wire: '#D4A94A', // the menu's wire; quiet handwritten notes
    yellow: '#F4B731', // gold: featured, primary buttons' shadow
    red: '#E0263C', // Christmas red
    blue: '#3C7BD9', // winter blue
    green: '#1F9254', // holly green
    purple: '#8A5CD6',
    pink: '#F27BA0',
    mint: '#7FD6B8',
    // the photo wall
    wall: '#123326', // its panel: pine green
    amber: '#F4B731', // its prints' shadows and tagline: gold lights
    wallInk: '#FFFFFF', // "[photo]" on an empty print
    mutedDark: '#CFE3D8', // its strings; small print on dark panels (photo viewer, phone menu)
    peg: '#E8C48A', // wooden pegs
    bulb: '#FFE38A', // fairy-light bulbs
    spark: '#FFF8E0', // sparkles
    // dark panels (photo viewer, phone menu)
    labelDark: '#E6F0EA', // labels on dark
    ruleDark: '#4E8A6E', // lines on dark
    // quieter details
    muted: '#4D6B5E', // quiet text (5.4:1 on the page)
    grey: '#4A665A', // secondary text (the words game's "/ say it /")
    bioText: '#24453A', // a member's bio on their profile card
    introLabel: '#C4122F', // "Introduction" on the home intro card
    introText: '#2C4D41', // the home intro card's lines
    done: '#A8BDB2', // a ticked checklist item
    rule: '#E9C46A', // thin rules: gold thread
    faint: '#EFE6D2', // faint marks
    edge: '#E9D3A8', // the home page's edge against the outside
    blank: '#F6EAD0', // an empty photo or face
    slotLine: '#D9B77A', // an empty picture's dashed edge
    slotInk: '#4A665A', // an empty picture's label and icon
    slotDark: '#1F4F3B', // the same on dark cards
    slotDarkLine: '#6FA88C',
    slotDarkInk: '#FFFFFF',
    snake: '#1F9254', // the games card's pixel snake (shared/GameCard.jsx)
  },
  // font stacks (self-hosted: src/styles/fontfaces.css)
  fonts: {
    head: "'Fraunces Black', 'Archivo Black', Georgia, serif", // headings, titles, big numbers (always uppercase)
    mono: "'Space Mono', monospace", // labels, meta lines, buttons (uppercase, letter-spaced)
    hand: "'Caveat', cursive", // handwritten notes, deks, captions
    serif: "'Instrument Serif', Georgia, serif", // "Photo wall", "TerraNotes", the intro headline
    body: "'Figtree', system-ui, sans-serif", // UI body text
    read: "'Newsreader', Georgia, serif", // article paragraphs
    script: "'Pinyon Script', 'Snell Roundhand', cursive", // a neat copperplate script (not used this month)
  },
  fontsCss: '',
  // the decorations' own colours, where they need one the palette doesn't have (festive/)
  art: { snow: '#FFFFFF', frost: '#E8F1F7', mug: '#C4122F', cocoa: '#6B3A24', carrot: '#F08A24' },
};
