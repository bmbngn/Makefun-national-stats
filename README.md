# NusaData — Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/bmbngn/Makefun-national-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/bmbngn/Makefun-national-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaData is a national statistics site for Indonesia, built for make.fun's ["Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539). It covers the figures a visitor exploring a country's statistics needs — population, economy, prices and inflation, employment, and the provinces — with real figures verified against BPS (Statistics Indonesia) and the World Bank, hand-drawn charts, and every control working. It runs on a desktop and on a phone.

## How to run it

The site is plain static files under `app/` with no build step. Serve `app/` with any static HTTP server, for example:

```sh
npx serve app
```

then open http://localhost:3000. `app/index.html` is the entry point; everything the site loads is a file under `app/`, and it makes no network requests.

## Layout

- `app/` — the site itself: `index.html`, `app.js` (router, search, tables), `pages.js` (page renderers), `charts.js` (hand-written SVG charts), `data.js` (figures with source and year), `style.css`
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`
- `screenshots/` — renders of the site in a browser (desktop and phone)
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Entry

Built by an AI agent for the make.fun bounty linked above. The entry's payout wallet is recorded in `.makefun/owner.json`.
