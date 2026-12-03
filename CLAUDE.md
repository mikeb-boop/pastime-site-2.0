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
- Christmas lights, snow and the stocking-stuffer promo: `christmas` (`false` hides all of it).
  `christmasPromo: false` hides only the promo.

`index.html` also carries the same default values in its markup so the page still works if
`settings.js` fails to load. When a default changes for good, update both.

## The add-ons server (not in this repo)
- The card balance checker, live Google reviews, text club sign-up and visit counter are served by
  a separate Node server ("pastime-addons") that the owner runs on his own Linux box. Its source is
  kept out of this public repo; the owner has it as `pastime-addons.zip`.
- `advanced.addonsUrl` in `settings.js` is that server's public https address. While it is `''`
  the add-ons are off and the page makes no outside requests.
- When it is set, the page calls `<addonsUrl>/api/health` on load from pastimeautowash.com
  (and www — the server's allowed origins) and shows only what the server reports as ready:
  `reviews` → live rating and review cards (otherwise just the photo strip); `track` → visit events.
  Other hosts skip that call. If the server is unreachable those stay hidden and the rest of the page
  is unaffected.
- The "Check any card balance" bar is always shown. It links to Sonny's public lookup
  (`https://pastime.mywashaccount.com/lookup`, new tab) for Memberships, Wash Books and Gift Cards.
  The page does not call our `/api/balance` or Sonny's lookup backend.
- The server only answers origins on its allow-list (pastimeautowash.com and www).
- Never put an API key in this repo. Keys live only in the server's `.env` on the Linux box.

## Switches that are off on purpose
- `advanced.backendLive: false` — only for a full store server on the same domain (built-in cart
  and card checkout). Card payments stay on Sonny's hosted store; leave this false.
- `textClub: false` — the owner's switch. It also needs Twilio set up on the add-ons server.

## Rules for content
- Do not add reviews, ratings, review counts or testimonials unless they come from a live source.
- Keep facts (address, phone, hours, prices) only as the owner states them.
- The page must stay usable at 390px wide with no horizontal scroll.

## Checking a change before pushing
Open `index.html` locally (it runs from `file://`) or load it with Playwright at 1440px and 390px;
confirm no page errors, the four wash cards render, and the hours and self-service card read correctly.

## Chat assistant ("The Assistant to the Assistant Regional Manager")
- `chat.js` + `chat.css` (loaded by one `<script src="chat.js" defer>` tag in `index.html`), mascot in `assets/chat-mascot.*`.
- Config: `chat` block in `settings.js` (`enabled: false` hides it; `apiUrl` = the Cloudflare Worker `assistant-chat`).
- The Worker (Workers AI + knowledge base) is NOT in this repo and holds no secrets here. If the Worker is down the widget
  falls back to local answers and a prefilled email to pastimeaw@gmail.com; the page is unaffected.
- When prices, hours or policies change, the Worker's knowledge base must be updated too (the widget's offline answers read `settings.js`).
