# DealLedger — Black Friday Deal Finder

[![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/salikamarlisa3-cell/black-friday-deal-finder-01-dealledger/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/salikamarlisa3-cell/black-friday-deal-finder-01-dealledger/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

An entry for [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun.

DealLedger is a static Black Friday & Cyber Monday 2026 deal finder: 33 deals,
each one read and checked on Fri, Nov 27, 2026 at the store named on its card
or in a deals roundup that names that store (the source is printed on every
card). Every deal shows its product, store, store link, sale price, usual
price, a discount computed from those two prices, the check date, and an
honest verdict — New low, Strong deal, Good price, Routine sale, or
List-price trap — with the evidence for the call.

Working search and filters (text, category, store, verdict, minimum discount)
and four sort orders (verdict first, biggest % off, biggest $ saved, lowest
price). Filter state lives in the URL hash, so a filtered view can be linked.
No frameworks, no webfonts, no network requests: the whole first load is a
few kilobytes of hand-written HTML, CSS and JavaScript.

## Layout

- `app/index.html` — the page: masthead, filter controls, deal grid, method note
- `app/deals.js` — the checked deals data, one record per deal
- `app/filters.js` — pure search/filter/sort logic over the deals
- `app/render.js` — deal cards and the summary strip
- `app/main.js` — page wiring: hash state, controls, re-rendering
- `app/style.css` — the ledger-book look, phone layout included
- `screenshots/` — renders of the running site (desktop list, a filtered
  view, biggest-savings sort, phone view)
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the
  output folder and writes `dossier.json` with the vendored library
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Run it

Serve `app/` with any static file server and open `index.html`, or run the
hand-in program with `MAKEFUN_OUTPUT_DIR=out node main.ts` and inspect `out/`.
