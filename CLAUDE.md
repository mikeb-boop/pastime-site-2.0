# Pastime Site 2.0

Live website for Pastime Auto Wash (Oroville, CA) at https://pastimeautowash.com.
Launched 2026-12-01. The owner asks for changes in plain language; make them here and push.

## How it is hosted
- GitHub Pages, deployed from the `main` branch, repository root. A push to `main` is live in about a minute.
- `CNAME` holds the custom domain. Do not delete it.
- `.nojekyll` makes Pages serve the files as-is.
- The domain is registered at GoDaddy and uses GoDaddy DNS: four A records for `@`
  (185.199.108.153, .109.153, .110.153, .111.153) and `www` CNAME to `mikeb-boop.github.io`.
  The domain's MX/TXT/other CNAME records belong to the owner's email and must not be touched.

## Files
- `index.html` — the page: markup, styles and script. Plain HTML/CSS/JS, no build step.
- `settings.js` — everything that changes often (`window.PASTIME`). Edit this first.
- `assets/` — banner, photos, tunnel video.
- `HOW-TO-UPDATE.txt` — plain-English notes for the owner.

## Making routine changes (settings.js)
- Prices / wash list: `washes` (`single`, `firstMonth`, `monthly`, `includes`).
- Membership sale on/off: `sale`.
- Tunnel hours: `tunnelHours` (winter 8am–5pm, summer 8am–6pm Mon–Sat).
- Self-service on 5th Ave open/closed: `selfService.open` plus its badge and note.
- Ticker lines: `ticker`. "Family owned" photo: `storyPhoto`.
- Text club: `textClub` (false = "Coming Soon", no free-wash wording anywhere on the page).
- Store link for every buy button: `storeUrl` (hosted Sonny's store, pastime.mywashaccount.com).

`index.html` also carries the same default values in its markup so the page still works if
`settings.js` fails to load. When a default changes for good, update both.

## Switches that are off on purpose
- `advanced.backendLive: false` — the built-in cart, card checkout, balance checker and live
  Google reviews need a Node server (`server.js`, not in this repo) and stay hidden until one runs.
- `textClub: false` — needs a live Twilio signup endpoint first.

## Rules for content
- Do not add reviews, ratings, review counts or testimonials unless they come from a live source.
- Keep facts (address, phone, hours, prices) only as the owner states them.
- The page must stay usable at 390px wide with no horizontal scroll.

## Checking a change before pushing
Open `index.html` locally (it runs from `file://`) or load it with Playwright at 1440px and 390px;
confirm no page errors, the four wash cards render, and the hours and self-service card read correctly.
