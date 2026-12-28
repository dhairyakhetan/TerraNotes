import sep26Css from './sep26/look.css?inline';
import Sep26Decor from './sep26/Decor.jsx';
import Sep26Diary from './sep26/Diary.jsx';
import { RULE as Sep26Rule, TEAM_FIT as Sep26TeamFit } from './sep26/ruled.js';
import oct26Css from './oct26/look.css?inline';
import Oct26Decor from './oct26/Decor.jsx';
import Oct26Dhakis from './oct26/festive/DhakPlayers.jsx';
import Oct26Diya from './oct26/festive/Diya.jsx';
import Oct26Alpana from './oct26/festive/Alpana.jsx';
import { Smoke as Oct26Smoke, WORD_MARKS as Oct26Marks } from './oct26/festive/Dhunuchi.jsx';
import { OCT_GAMES } from './oct26/festive/games.js';
import nov26Css from './nov26/look.css?inline';
import nov26FallCss from './nov26/fall.css?inline';
import Nov26Home from './nov26/FallHome.jsx';
import { WebFallArticle as Nov26WebArticle, PhoneFallArticle as Nov26PhoneArticle } from './nov26/Article.jsx';
import { GamesLeaves as Nov26GamesLeaves } from './nov26/Leaves.jsx';
import Nov26Decor from './nov26/Decor.jsx';
import dec26Css from './dec26/look.css?inline';
import Dec26Home from './dec26/WinterHome.jsx';
import { Bauble as Dec26Bauble } from './dec26/festive/Ornaments.jsx';
import Dec26Frost from './dec26/festive/Frost.jsx';
import { Steam as Dec26Steam, WORD_MARKS as Dec26Marks } from './dec26/festive/Cocoa.jsx';
import Dec26Team, { teamHeight as dec26TeamHeight } from './dec26/Team.jsx';
import Dec26Snowfall from './dec26/festive/Snowfall.jsx';

// Pages an edition draws its own way, for a month that wants more than a new look.js: its own home page and/or article
// page, per layout. Start from a copy of the shared one (src/web/WebHome.jsx, src/phone/PhoneHome.jsx,
// src/web/WebArticle.jsx, src/phone/PhoneArticle.jsx) kept in the edition's folder, e.g. src/editions/oct26/WebHome.jsx,
// and list it here. Anything not listed uses the shared page. They read the edition with useEdition() like the shared
// ones. Kept apart from index.js: the build reads the editions' data in Node, which can't load components.
//   import Oct26WebHome from './oct26/WebHome.jsx';
//   export const OWN_PAGES = { oct26: { home: { web: Oct26WebHome } } };
// keys: edition id → { home: { web, phone }, article: { web, phone } }
// November: its fall home page draws both layouts itself (nov26/FallHome.jsx); its article pages are the shared ones with
// falling leaves (nov26/Article.jsx)
// December: its winter home page draws both layouts itself (dec26/WinterHome.jsx); its article pages are the shared ones
export const OWN_PAGES = { nov26: { home: { web: Nov26Home, phone: Nov26Home }, article: { web: Nov26WebArticle, phone: Nov26PhoneArticle } }, dec26: { home: { web: Dec26Home, phone: Dec26Home } } };

// An edition's own decorations, beyond its look.js colours and fonts:
// - EDITION_CSS: its look.css (scoped to [data-edition="<id>"]), put on the page while one of its pages shows (App.jsx)
// - DECOR: a component drawn on its home pages' artboard ({ web }: which layout), for doodles and the like
export const EDITION_CSS = { sep26: sep26Css, oct26: oct26Css, nov26: nov26Css + nov26FallCss, dec26: dec26Css };
export const DECOR = { sep26: Sep26Decor, oct26: Oct26Decor, nov26: Nov26Decor };
// - TEAM_NOTE: a component drawn in its "Meet the team" section, web under the legend, phone beside it ({ style, size,
//   web }: where and how big, from shared/TeamSection.jsx), e.g. September's diary, October's dhak players
export const TEAM_NOTE = { sep26: Sep26Diary, oct26: Oct26Dhakis };
// - TEAM_SECTION: an edition's own "Meet the team" in place of the shared one ({ Section ({ web }), height (edition,
//   'web' | 'phone') }: shared/TeamSection.jsx hands over to it), e.g. December's gift tags on gold garlands, with its
//   snowman drawn in it (dec26/Team.jsx)
export const TEAM_SECTION = { dec26: { Section: Dec26Team, height: dec26TeamHeight } };
// - HANGERS: a little thing hung from the web article wire between the cards (web/WebArticleLine.jsx; { delay, string }),
//   e.g. October's diyas
export const HANGERS = { oct26: Oct26Diya, dec26: Dec26Bauble };
// - WALL_DECOR: drawn on the photo wall's panel, behind its lights and prints ({ web, w, h }: shared/PhotoWallSection.jsx),
//   e.g. October's alpana border
export const WALL_DECOR = { oct26: Oct26Alpana, dec26: Dec26Frost };
// - WORDS_ART: the words game's dressing (shared/WordsGameSection.jsx): Cloud ({ w, h }) in place of the cloud, and
//   marks, three icons in place of the A / B / C letters (October: dhunuchi smoke; a dhunuchi, a lantern, a firework)
export const WORDS_ART = { oct26: { Cloud: Oct26Smoke, marks: Oct26Marks }, dec26: { Cloud: Dec26Steam, marks: Dec26Marks } };
// - GAME_SKIN: Buddy's games drawn the edition's way, same rules (shared/buddy/BuddyGames.jsx, Fling.jsx; its names in
//   data/games.js): October's Durga Maa chase (snake) and bow and arrow (fling), oct26/festive/games.js
export const GAME_SKIN = { oct26: OCT_GAMES };
// - GAMES_DECOR: drawn in the games popup's backdrop, behind its card (shared/buddy/BuddyGames.jsx; no props), e.g.
//   November's falling leaves
export const GAMES_DECOR = { nov26: Nov26GamesLeaves, dec26: Dec26Snowfall };
// - RULED / TEAM_FIT: for an edition whose pages are ruled paper: its ruling ({ web, phone }: { start, gap, margin }),
//   which the home pages write on (lib/ruled.js useRuledPage: every [data-ruled] element), and its "Meet the team"
//   text laid out on it (overrides for shared/TeamSection.jsx's tables; the section sets its own blocks' baselines)
export const RULED = { sep26: Sep26Rule };
// - LAYOUT: newer layouts of the shared home sections, switched on per edition so an older edition keeps the one it
//   came out with. A new edition copies the newest one's entry.
//     wordsRow: the web words game puts the cloud and its answers side by side, centred on each other
//               (shared/WordsGameSection.jsx)
//     introMast: the intro card leads with "TerraNotes" in big letters, the tagline smaller under it
//               (shared/HomeIntroCard.jsx)
//     plainViewer: the expanded photo wall is just the photo on black, like a photos app (shared/PhotoViewer.jsx)
export const LAYOUT = { oct26: { wordsRow: true, introMast: true }, nov26: { wordsRow: true, introMast: true }, dec26: { wordsRow: true, introMast: true, plainViewer: true } };
export const TEAM_FIT = { sep26: Sep26TeamFit };
