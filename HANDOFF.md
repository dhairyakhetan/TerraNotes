# Handoff: December 2026 into AQ's website (`/terranotes`)

For Claude working in **AQ's site repo** (the one with `frontend/`). Written 28 December 2026.

AQ's site already runs TerraNotes as a subpage at `/terranotes`, with September, October and November on it. This is an
update that adds **one edition: December 2026 (`dec26`)**. It is not a new integration: AQ's own code needs no change.

**This file wins** over anything older in `CLAUDE.md` or `README.md`. Use the **`main`** branch. The `handoff` branch is
from 31 October and has neither November nor December, so exporting from it would take November off the site.

## Rules

1. Bring it in with the export script (`tools/export-aq.mjs`). Never copy folders by hand: file names, imports and
   `host.js` change on the way.
2. It writes three folders in `frontend/` and nothing else: `src/terranotes/`, `public/terranotes/`,
   `scripts/terranotes/`. Never edit those by hand in AQ's repo, because the next export replaces them.
3. Leave the articles and poems exactly as they are, typos included. The owner is proofreading them.
4. Look at AQ's repo before trusting these notes. Where it differs, go by the repo and tell the owner. If you can't
   safely work around a difference, stop and ask.
5. If something in the magazine itself is broken, don't patch AQ's copy. Tell the owner: it gets fixed in the
   TerraNotes repo and exported again.
6. The older items under "Pending on AQ's site" in `CLAUDE.md` (3, 4, 4b, 4c) are not part of this job. Don't do them now;
   just tell the owner which ones still look undone.

## Steps

From the root of AQ's repo, with a clean `git status`. The export needs Node 20+ and no `npm install` in the clone.

**1. Clone TerraNotes next to AQ's repo, never inside it.**

```bash
git clone https://github.com/dhairyakhetan/TerraNotes.git ../terranotes-src
```

**2. Check AQ's copy for hand edits**, since the export would wipe them. This compares it with the November version:

```bash
git -C ../terranotes-src checkout -q 083ff6c
node ../terranotes-src/tools/export-aq.mjs frontend --dry
git -C ../terranotes-src checkout -q main
```

"Already up to date" means there are none. If files are listed, AQ's copy came from another November commit or someone
edited it: read `git log -- frontend/src/terranotes` and the differences. Tell the owner about any real edit before you go on.

**3. See what December changes, then write it.**

```bash
node ../terranotes-src/tools/export-aq.mjs frontend --dry
node ../terranotes-src/tools/export-aq.mjs frontend
```

Over the November version, expect 94 files added, 23 changed, 3 removed and 32 left alone.

**4. Delete the 32 old files it left alone** in `public/terranotes/`. Nothing in the magazine uses them. First search
AQ's own code for `terranotes/team/` and `terranotes/editions/`, and keep any file it uses. They are:

- `team/`: `anoushka`, `ashwika`, `ayushi`, `bhavishya`, `hiya`, `syeda`, `priyam-flip` (all `.webp`). Six of these
  members have left, and the owner wants their photos off the site. Older editions show their initials.
- `editions/sep26/photos/` and `editions/oct26/photos/`, both whole. Their photos are in `gallery/` now.

**5. Build:** `npm run build` in `frontend/`. `package.json` needs nothing new (`matter-js` came with an earlier export).

**6. Check it in a browser** (list below).

**7. Commit only the three folders.** Leave `public/sitemap.xml` out: AQ's build on Vercel makes it. Then push the way
AQ's repo does it (pushing its `main` puts it live), delete the clone, and tell the owner what you did.

To undo it all, revert that one commit.

## What changes on the site

- `/terranotes` becomes December. November moves to `/terranotes/nov26` by itself, and its old article links redirect.
- December is live as soon as it's deployed (`live: 'now'`): there is no launch time to wait for.
- New addresses: `/terranotes/articles/` + `the-last-tram-home`, `the-boatman-and-the-moon`, `the-lamp-across-the-lane`,
  `the-girl-who-kept-the-fog`, `page-ninety-one`, `the-old-year-catches-a-train`.
- The prerendered pages, sitemap entries, link previews and `llms.txt` follow from the export at the next build.

December also needed changes to shared files, so **the export touches the older editions a little**. This is expected:

- The opening animation plays once per browser tab session, in every edition. It used to come back after 2½ hours.
- September's and October's photo walls now pick 5 photos from one shared set (`public/terranotes/gallery/`).
- Members who have left show initials instead of a photo.
- On phones, a page no longer resizes while the browser's bars slide away.

## What is not copied

The export leaves these out on purpose. Don't bring them over by hand.

| In the TerraNotes repo | Why it stays |
|---|---|
| `index.html`, `src/main.jsx`, `vite.config.js`, `vercel.json` | They run the magazine's own site. In AQ, `TerraNotesRoot.jsx` and AQ's own files do this |
| `package.json`, `package-lock.json` | AQ has its own. Nothing new to install |
| `public/` icons (`apple-touch-icon.png`, `icon-*.png`) and `site.webmanifest` | AQ has its own |
| `build/siteFiles.js` | AQ's prerender does this through `scripts/terranotes/prerender.mjs` |
| `team/` (23 MB) | Members' full-size photos, kept as a record. **Never put these on the site** |
| `tools/`, except `make-link-previews.mjs` | For making editions. The finished covers and pictures are in the export |
| `tests/`, `playwright.config.js`, `.github/` | This repo's own checks and rebuild job |
| `CLAUDE.md`, `HANDOFF.md`, `README.md` | Notes for this repo. AQ gets `embed/aq/README.md` as `src/terranotes/README.md` |

`src/host.js` is copied but rewritten (`base: '/terranotes', embedded: true`), and `react-router` becomes `react-router-dom`.

Only on the magazine's own site, so don't look for them in AQ: the dashed "AQ's nav bar goes here" box, the console
message, and the `?aq=0` view.

## What December needs from AQ's page

All of this was already needed for November, so check that it still holds:

- `--nav-h` on `:root` is the nav's real height, and `<main>` adds no nav padding on `/terranotes` pages.
- AQ's nav and phone dock stay visible there.
- **New in December:** each home section fills one screen, and on phones it leaves **64px** at the bottom for AQ's dock
  (`DOCK` in `editions/dec26/WinterHome.jsx`). If the dock's height is very different, tell the owner the real number.

## Check in the browser

At 1440px, and at 390px with touch. The opening doesn't play in automated browsers unless `?intro` is in the address.

- `/terranotes?intro`: a notebook opens, then a night scene with Howrah Bridge, a moon and a moving river. A magazine
  drops in, floats to the middle and lifts into the page by itself. No click needed.
- `/terranotes`, top to bottom: the bridge and magazine cover with a countdown to 2027 ("Happy 2027!" from 1 January, India
  time, with confetti once on each device, in January only), winter essentials, "articles and *adda*", photo wall, "meet the *team*" (20 people), "mind *workout*", then the
  game and editions cards. White, blue and silver throughout.
- An article, a team member's card, and "Their articles" on Dhairya Khetan's card.
- `/terranotes/nov26`, `/terranotes/oct26`, `/terranotes/sep26`: each in its own look, with its "Latest edition" pill.
- `/terranotes/articles/what-once-was`: goes to `/terranotes/nov26/articles/what-once-was`.
- `/terranotes/editions` lists four editions, and `/labs` still opens AQ Labs.
- No errors in the console, and no file under `/terranotes/` coming back as a web page instead of an image.

After the deploy: `sitemap.xml` lists `/terranotes/articles/the-last-tram-home` and
`/terranotes/nov26/articles/what-once-was`, and the page's `og:image` starts with `og/dec26-`.

## Known, not bugs

- The editions page calls December "Christmas & New Year", and its Snake game is called "Snake, but spooky".
- The winter essentials pictures are a little soft up close: they were cut from the design mockup.

## What was tested

On 28 December, this export was run over the November version in a small stand-in site (React 19, react-router-dom
7.18.8, Vite 7, a fixed nav, a shadow root and hostile page CSS). It built, and the pages above drew at 1440px and
390px with no errors and no missing files. The prerender gave 88 pages. **It has not been run in AQ's real repo**, so AQ's
own build, lint, routing check and bundle budget are yours to run. The magazine files AQ loads up front
(`lib/base.js`, `lib/animatedHistory.js`) didn't change; the lazy `TerraNotesRoot` chunk was 464 KB there (143 KB gzipped).
