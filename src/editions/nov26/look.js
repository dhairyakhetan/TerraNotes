// November 2026's look, "Fall": a cosy autumn notebook from the usual Pinterest fall boards: oatmeal paper, espresso-brown
// ink (borders, text, hard shadows), burnt-orange handwriting, twine strings, harvest-mustard highlights, rust, olive,
// plum and a dusty slate blue, a deep forest-green photo wall, and a soft black serif for headings (Fraunces). The
// flannel border, the speckled paper and the falling leaves are in look.css and Decor.jsx. Every colour and font the
// site's shared pieces are drawn with, by role: the pages use them as CSS variables (var(--ink), var(--font-head):
// lib/edition.js puts them on the page), so a value here restyles that role everywhere in this edition, and only in
// this edition. Every edition's look must have the same keys (src/editions/index.js).
export const LOOK = {
  colors: {
    // the palette (CLAUDE.md)
    page: '#F6EDDC', // the page: oatmeal paper
    outside: '#E8D6B8', // around the page: kraft; quiet fills
    card: '#FFFAF1', // cards; text on ink
    cream: '#F6E7CC', // soft cream cards
    ink: '#3B2418', // borders, text, hard shadows, dark fills: espresso
    text: '#4A3226', // body text
    hand: '#A8431A', // handwriting: burnt orange (5:1 on the page)
    string: '#8C6A4F', // the strings things hang from: twine
    dek: '#6B4A36', // deks (the line under a title)
    wire: '#C49A6C', // the menu's wire; quiet handwritten notes
    yellow: '#E3A23B', // harvest mustard: featured, primary buttons' shadow
    red: '#B5432A', // rust
    blue: '#4F6D7A', // dusty slate blue
    green: '#6B7F3A', // olive
    purple: '#7A4E6B', // plum
    pink: '#D98B6C', // terracotta blush
    mint: '#9DAE7E', // sage
    // the photo wall
    wall: '#2E3B2C', // its panel: deep forest green
    amber: '#E3A23B', // its prints' shadows and tagline: mustard
    wallInk: '#FFF6E6', // "[photo]" on an empty print
    mutedDark: '#CBBDA4', // its strings; small print on dark panels (photo viewer, phone menu)
    peg: '#C89A63', // wooden pegs
    bulb: '#FFD58A', // fairy-light bulbs
    spark: '#FFF2D6', // sparkles
    // dark panels (photo viewer, phone menu)
    labelDark: '#F1E4CC', // labels on dark
    ruleDark: '#8A7358', // lines on dark
    // quieter details
    muted: '#7A5E4A', // quiet grey text
    grey: '#6E5848', // secondary text (the words game's "/ say it /")
    bioText: '#4A3226', // a member's bio on their profile card
    introLabel: '#A8431A', // "Introduction" on the home intro card
    introText: '#5B4232', // the home intro card's lines
    done: '#BFAE98', // a ticked checklist item
    rule: '#D9C4A0', // thin rules
    faint: '#E7DAC3', // faint marks
    edge: '#D9C2A0', // the home page's edge against the outside
    blank: '#F1E3CA', // an empty photo or face
    slotLine: '#C9AB84', // an empty picture's dashed edge
    slotInk: '#6E5848', // an empty picture's label and icon
    slotDark: '#4A3226', // the same on dark cards
    slotDarkLine: '#9C7F62',
    slotDarkInk: '#FFF6E6',
    snake: '#6B7F3A', // the games card's pixel snake (shared/GameCard.jsx)
  },
  // font stacks (self-hosted: src/styles/fontfaces.css)
  fonts: {
    head: "'Fraunces Black', 'Archivo Black', Georgia, serif", // headings, titles, big numbers (always uppercase): a soft black serif
    mono: "'Space Mono', monospace", // labels, meta lines, buttons (uppercase, letter-spaced)
    hand: "'Caveat', cursive", // handwritten notes, deks, captions
    serif: "'Instrument Serif', Georgia, serif", // "Photo wall", "TerraNotes", the intro headline
    body: "'Figtree', system-ui, sans-serif", // UI body text
    read: "'Newsreader', Georgia, serif", // article paragraphs
    script: "'Pinyon Script', 'Snell Roundhand', cursive", // a neat copperplate script (not used this month)
  },
  fontsCss: '',
  // the leaves' own colours (Decor.jsx draws them in SVG with these)
  art: { maple: '#C2531F', oak: '#D99A2B', elm: '#8E3B22', stem: '#5A3A22' },
};
