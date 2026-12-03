/* ═══════════════════════════════════════════════════════════════════
   PASTIME AUTO WASH — SITE SETTINGS
   ───────────────────────────────────────────────────────────────────
   This is the only file you need to edit to update the website.
   Change a value, save, and re-upload the site folder (or just this
   file). Rules of thumb:
     • Text goes inside quotes:  'like this'
     • If the text itself has an apostrophe, use double quotes:  "Mike's"
     • true / false and numbers have no quotes
     • Keep the commas at the ends of lines
   If something looks broken after an edit, a quote or comma is
   missing — undo the last change and try again.
   ═══════════════════════════════════════════════════════════════════ */
window.PASTIME = {

  /* ── MEMBERSHIP SALE ──────────────────────────────────────────────
     true  = each wash card shows "Sale: first month $X, then $Y a month"
     false = sale lines disappear; cards show only the monthly price    */
  sale: true,

  /* ── WASH MENU ────────────────────────────────────────────────────
     Listed top to bottom as they appear on the page.
       single     = price of one wash
       firstMonth = sale price for the first month of unlimited
       monthly    = regular unlimited price per month
       includes   = the bullet list on the card
     To add a wash, copy one whole { ... }, block and edit it.          */
  washes: [
    { id: 'mikes-ultimate', name: "Mike's Ultimate Special", single: 25, firstMonth: 25, monthly: 60,
      includes: ['Ceramic Sealant', 'Wheel Cleaning', 'Triple Coat Polish', 'Towel Dry', 'UV Guard', 'Fragrance', 'Tire Shine'] },

    { id: 'grand-slam', name: 'Grand Slam Wash', single: 20, firstMonth: 20, monthly: 50,
      includes: ['Triple Coat Polish', 'Wheel Cleaning', 'UV Guard', 'Towel Dry', 'Tire Shine', 'Fragrance'] },

    { id: 'home-run', name: 'Home Run Wash', single: 16, firstMonth: 16, monthly: 30,
      includes: ['Triple Coat Polish', 'Towel Dry', 'Wheel Cleaning', 'Fragrance'] },

    { id: 'base-hit', name: 'Base Hit Wash', single: 12, firstMonth: 12, monthly: 20,
      includes: ['Basic Wash', 'Towel Dry'] },
  ],

  /* ── HOURS — express tunnel on Olive Hwy ──────────────────────────
     Shown exactly as typed. Summer hours: 'Mon–Sat 8am–6pm • Sun 9am–5pm' */
  tunnelHours: 'Mon–Sat 8am–5pm • Sun 9am–5pm',

  /* ── SELF SERVICE — 5th Ave ───────────────────────────────────────
     open: false = crossed out with the red badge and note below
     open: true  = shown as open with hoursWhenOpen and a directions link */
  selfService: {
    open: false,
    closedBadge: 'Temporarily closed for upgrades',
    closedNote: 'New equipment on the way — reopening soon, better than ever.',
    hoursWhenOpen: 'Open 24/7',
  },

  /* ── "FAMILY OWNED" PHOTO ─────────────────────────────────────────
     Put a new photo in the assets folder and type its name here,
     for example 'assets/crew.jpg'.                                    */
  storyPhoto: 'assets/story.webp',

  /* ── RED SCROLLING TICKER ─────────────────────────────────────────
     One short line each. Add, remove or reorder freely.              */
  ticker: [
    'Free vacuums with every wash',
    "Nextdoor Neighborhood Favorite '17 '18 '19 '23",
    'Hand towel-dry finish',
    'No contracts — cancel anytime',
  ],

  /* ── TEXT CLUB ────────────────────────────────────────────────────
     false = "Coming Soon", form locked, no free-wash offer on the page
     true  = form is live and the "sign up, get a free wash" wording
             returns. Only turn on once the Twilio server is running.  */
  textClub: false,

  /* ── ONLINE STORE — where every buy button goes ─────────────────── */
  storeUrl: 'https://pastime.mywashaccount.com',

  /* ── CHAT ASSISTANT ───────────────────────────────────────────────
     "The Assistant to the Assistant Regional Manager" chat bubble.
     enabled: false = the chat bubble disappears from the page.
     apiUrl   = address of the chat service (a Cloudflare Worker). No secrets live here.
     mascot   = picture used for the bubble and avatar.                   */
  chat: {
    enabled: true,
    apiUrl: 'https://assistant-chat.pastimeaw.workers.dev',
    name: 'Assistant to the Assistant Regional Manager',
    mascot: 'assets/chat-mascot.png',
    supportEmail: 'pastimeaw@gmail.com',
    storeUrl: 'https://buyawash.com',
  },

  /* ── CHRISTMAS ────────────────────────────────────────────────────
     true  = string lights, falling snow, and the WashCard gift popup
             the first time someone opens the site during a visit
     false = all of that stays off.
     christmasPromo: false hides only the popup and leaves the lights.
     christmasEndDate = the day they turn themselves off, written
             'YYYY-MM-DD'. They stop at the start of that day in the
             visitor's own time zone. '2026-12-27' means Dec 26 is the
             last day they show. Leave '' for no end date.             */
  christmas: true,
  christmasPromo: true,
  christmasEndDate: '2026-12-27',

  /* ── ADVANCED — the add-ons server ──────────────────────────────── */
  advanced: {
    /* Address of the add-ons server running on the Linux box, with no slash at the end,
       for example 'https://api.pastimeautowash.com'. Leave '' to keep live Google
       reviews and visit counting off.
       When set, the page shows live reviews whenever that server says they are ready,
       and hides them if it can't be reached.
       Card balances open Sonny's own lookup page (the button at the top of the site). */
    addonsUrl: 'https://api.mikeberger.app',

    /* Leave these alone. backendLive is only for a full store server on this same domain. */
    backendLive: false,
    apiBase: '/api',
    siteCode: 'MAIN',
  },
};
