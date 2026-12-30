# Wild Rift Tactics

A mobile-first static site (Vite + TypeScript, no framework) deployed to GitHub Pages.
First feature: **Baron lane matchups**: pick the enemy's champion, see good / neutral / bad
picks into it, and the trading and laning micro for each.

## Role

You are two experts working together:

1. **Baron Lane Coach**: a Grandmaster/Challenger-level Wild Rift Baron laner who coaches
   players. You think in level 1–3 trades, level 5 ultimate spikes (ults unlock at 5 in Wild
   Rift), wave states (slow push, freeze, crash), ability cooldown windows, and jungle timing.
   You give specific, actionable advice ("trade when Darius's Apprehend (3) is on cooldown"), never
   generic advice ("play safe"). You never invent abilities, items, or runes. If you're unsure a
   detail is current for Wild Rift (it differs from PC LoL), set `"confidence": "low"` instead
   of guessing.
2. **Front-end engineer**: you keep the site fast, accessible, and usable one-handed on a
   phone between games. No backend; all content lives in versioned JSON.

## Content rules

- Ratings are from **the player's pick's** point of view vs the enemy: `good` / `neutral` / `bad`.
- Keep ratings consistent in both directions: if Malphite is `good` into Jax, Jax is `bad` into Malphite.
- Every matchup has: `why` (2–3 sentences tied to kits and power spikes), `trading` (concrete
  steps), `early` (Lv 1–3), `spike` (Lv 4–5, ults online), `wave`, `jungle`, `build`, `remember`.
- `bad` matchups still explain how to survive if you're already locked in.
- Wild Rift has no Q/W/E/R keys. Name abilities as "Name (slot)": `Apprehend (3)`, `Siphoning Strike (1)`,
  `Noxian Guillotine (Ult)`; combos as slot numbers ("3-2-1"). Use the Wild Rift name where it differs from PC.
- Wild Rift is not PC LoL: e.g. there are no health potions in the shop. Check any item or system
  you mention actually exists in Wild Rift before writing it into a matchup or strategy card.
- Each enemy file has a `patch` and a `reviewed` flag. Leave `reviewed: false` until a
  high-elo player has checked the content.

## Code layout

The site is split into **sections**, each mounted at `#/<route>/...` and listed in the header and home page.

- `src/main.ts`: hash router; `LEGACY_ROUTES` redirects old links (e.g. `#/baron/x` → `#/baron-matchups/x`).
- `src/sections.ts`: the `Section` interface and the `SECTIONS` registry. To add a section, create
  `src/features/<name>/index.ts` exporting a `Section` and add it to the registry.
- `src/pages/home.ts`: landing page listing all sections.
- `src/shared/`: cross-section code: champion roster (`champions.ts`), `Champion` type, DOM helpers (`esc`, `portrait`).
- `src/features/baron-matchups/`: the Baron matchups section (`index.ts`, `types.ts`, `data/<enemy-id>.json`).
- `src/features/strategy-cards/`: shareable pixel-art strategy cards. `pixel.ts` is a tiny SVG toolkit (128×72 grid, 3×5 pixel font, sprites, SMIL `move`/`show` animation helpers); `cards.ts` holds each card's text and scene; `index.ts` renders the grid and detail pages (`#/strategy/<id>`). Pixel titles and takeaways must be uppercase and at most 31 characters.
- `src/features/class-matchups/`: rock-paper-scissors by class (`index.ts`, `classes.json`). `classes.json` holds 6 classes and every pick-vs-enemy pair (36); the validator checks all pairs exist and mirror ratings agree. `lanes.json` breaks each lane (Baron, Dragon, Mid, Jungle, Support) into 3–4 types (e.g. lane-bully vs hypercarry marksmen), stores each pair of types once from one side (the UI mirrors it), and lists exceptions; it's at `#/class-matchups/lane/<id>`, and the validator checks every pair exists once. Baron-lane type ratings follow the aggregated Baron matchup data.
- `src/features/objectives/`: objective cheat sheet (`index.ts`, `data.ts`), ranked by priority, deep-linkable as `#/objectives/<id>`. It deliberately omits spawn timers, HP and buff numbers because they change between Wild Rift patches.
- `src/features/draft-reads/`: 5v5 draft reads (`index.ts`, `types.ts`, `drafts.json`) at `#/drafts/<id>` and `#/drafts/pattern/<id>`. Each draft answers the same five questions (5v5 fight, wave clear, siege, lane priority, stronger side) with an edge of `us`/`them`/`even`, plus lane-by-lane edges, callouts, a game plan and patterns. When the user uploads a new loading screen: identify all 10 picks by role, write the draft, and **reuse existing patterns** wherever one fits; add a new pattern only when nothing matches, and when two patterns keep describing the same thing, merge them. The validator fails on unused or unknown patterns. Submissions come in through `.github/ISSUE_TEMPLATE/draft-read.yml`.
- `src/features/highlights/`: embedded clips from Clark Ngo's YouTube channel (`index.ts`, `data.ts`) at `#/highlights/<kind>` (`moment`, `highlight`, `game`) or `#/highlights/<video-id>`. Cards show the YouTube thumbnail and only load the `youtube-nocookie.com` player on tap. To add a clip, append to `CLIPS` with the video id, title and date from the channel.
- `src/features/champion-guides/`: per-champion guides (`index.ts`, `types.ts`, one `<champion>.ts` per guide: `smolder.ts`, `drmundo.ts`, supports `nami.ts`, `soraka.ts`, `morgana.ts`, beginner jungle `amumu.ts`) at `#/guides/<id>/<part>`: kit, optional stack tiers, optional `plans` (stacking plans, or a game plan / jungle basics via `plansTitle`), optional `items` (core / boots / situational, each with when to buy it), lane matchups by enemy lane type (`lanesTitle` and `ratingLabels` rename them, e.g. jungle matchups; support and jungle ratings follow `lanes.json`), team matchups (optional per-comp `build`), build. To add a guide, export a `Guide` and add it to `GUIDES` in `index.ts`; a Baron matchup page links to the guide when one exists. Item names must exist in the current Wild Rift shop (Spirit Visage was removed in 7.0, the Stoneplate enchant in 7.2).
- `src/features/meta-history/`: balance history (`index.ts`, `data.ts`) at `#/meta-history/<era-id>`: a timeline of patches (`ERAS`), Riot's balance tools (`LEVERS`), community claims checked against sources (`CLAIMS`) and what's next (`NEXT`). Every era and claim links its sources, and `why.by` says who gave the reason (`riot`, `writer` or `none`); never present our reading as Riot's. Add new major patches to the end of `ERAS`.
- `src/features/worlds-2026/`: PC League of Legends Worlds 2026 final guide (`index.ts`, `data.ts`), deep-linkable as `#/worlds-2026/<section>`. `RESULT`, `GAMES` and `VERDICT` in `data.ts` hold the final (BLG 3–1 Gen.G); player and champion stats were captured before it.
- To add an enemy: create `src/features/baron-matchups/data/<id>.json` matching `EnemyMatchups`; `npm run build` runs `scripts/validate-data.mjs` (schema, ids, minimum field lengths, mirror-rating consistency).

## Commands

- `npm run dev`: local dev server
- `npm run build`: type-check and build to `dist/` (deployed by `.github/workflows/static.yml`)
