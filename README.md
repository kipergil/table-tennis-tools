# Table Tennis Tools

The home page for the free, open-source table tennis tools I build and publish on GitHub.

| Tool | What it does | Live | Source |
| --- | --- | --- | --- |
| RallySheet Scorecard Reader | Reads a scorecard photo with AI; exports PDF/Word/CSV, social image and share links | [table-tennis-scorecard-reader.vercel.app](https://table-tennis-scorecard-reader.vercel.app) | [repo](https://github.com/kipergil/table-tennis-scorecard-reader) |
| Table Tennis Camps | Weekly feed of table tennis camps worldwide (list, calendar, map) | [table-tennis-camps.vercel.app](https://table-tennis-camps.vercel.app) | [repo](https://github.com/kipergil/table-tennis-camps) |
| TT Umpire Study | Flashcards, tests and a doubles serving-order trainer on the ITTF Laws | [table-tennis-umpire-study.vercel.app](https://table-tennis-umpire-study.vercel.app) | [repo](https://github.com/kipergil/table-tennis-umpire-study) |
| TT Scoreboard | Digital umpire scoreboard: scoring, service order, timers, cards, history; works offline | [table-tennis-scoreboard-zeta.vercel.app](https://table-tennis-scoreboard-zeta.vercel.app) | [repo](https://github.com/kipergil/table-tennis-scoreboard) |
| TT Bench | Search, filter and compare rubbers, blades, bats, tables, balls and robots | [table-tennis-bench.vercel.app](https://table-tennis-bench.vercel.app) | [repo](https://github.com/kipergil/table-tennis-bench) |
| Awesome Table Tennis | Curated directory of creators, coaches, gear shops, clubs and venues | [awesome-table-tennis.vercel.app](https://awesome-table-tennis.vercel.app) | [repo](https://github.com/kipergil/awesome-table-tennis) |
| HRC League Calendar | Season fixtures filtered by team and player, save to calendar, print | [hrc-league.vercel.app](https://hrc-league.vercel.app) | [repo](https://github.com/kipergil/hrc-league) |
| Summer League Match Calendar | The club's summer league fixtures, tap your name to filter | [hrc-summer-schedule.vercel.app](https://hrc-summer-schedule.vercel.app) | private |

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/kipergil)

## The site

Plain HTML, CSS and JavaScript with no build step. Open `index.html` directly or deploy the folder to any static host (Vercel, GitHub Pages, Netlify).

| Path | What it is |
| --- | --- |
| `index.html` | The page |
| `assets/style.css` | Styles |
| `assets/tools.js` | The list of tools, plus the email details for the club-page enquiry box (`window.LEAD`) |
| `assets/render.js` | Card and filter markup, shared by the page and the build script |
| `assets/app.js` | Filters, lightbox, scroll reveals and the hero rally animation |
| `scripts/build-cards.js` | Writes the cards from `tools.js` into `index.html` |
| `assets/og.jpg`, `scripts/og-image.html` | The 1200×630 image shown when the link is shared, and its source |
| `mockups/` | The three light theme mockups (Nordic Mist was chosen) |
| `assets/shots/` | Screenshots of each tool (1920×1200 JPEG) |

Tools in the `league` category appear in the separate **Club tools** section, next to the "Need a page like these for your club?" box. Its button opens an email with a ready-made subject and enquiry template.

### Adding a tool

1. Add a screenshot to `assets/shots/`.
2. Add an entry to `window.TOOLS` in `assets/tools.js` (name, tagline, description, category, features, stack, url, shot).
3. Run `node scripts/build-cards.js` so the cards are also written into `index.html`. They then show without JavaScript and search engines can read them. (If you forget, visitors with JavaScript still see the new card.)
