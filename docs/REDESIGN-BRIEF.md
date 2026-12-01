# Redesign brief

Written at the end of a session that diagnosed the problem but did not solve it.
Everything here is checked against the code, not remembered.

## The ask

Re-skin the site. **The layout is not the problem and must not change** — same nav,
same hero, same trial strip, same training cards, same rankings table, same pages.
What changes is the identity: colour, type, texture, and the words.

Three directions were sketched and all three were rejected. Reference images from
Dribbble are being supplied instead; build to those.

## Why the current site reads as AI-generated

Counted in `src/index.css`:

| Tell | Where |
| --- | --- |
| `Inter` | `--font-main` — the most-used font in generated sites |
| `#0071E3` | `--color-primary` — Apple's system blue, verbatim |
| `#0D9488` | `--color-accent` — Tailwind's default `teal-600` |
| 8 gradients, 6 `backdrop-filter` blurs | throughout |
| Emoji as icons | ❄️ ☀️ training cards (`Home.jsx`), ✨ trial badge |
| Generic copy | "Cricket Excellence", "where tradition meets talent, and every beginner finds a home" |

**The root cause is that none of those colours relate to the club.** Sampled from
`public/logo.png`:

- gold `#EED20E` · blue `#0E469A` · green `#0E9A2A`

Replace the copy with things that are actually true: Verbandsliga T20,
Peter-Adam-Straße 52, Saturday 12:00–16:00, Sunday 10:00–15:00, first session free.

## Landmines in src/index.css

2,913 lines, one file, **106 `!important` declarations**, and 12 selectors defined
three or more times. Editing one copy often does nothing — the later one wins.

| Selector | Defined at lines |
| --- | --- |
| `.pos-number` | 1043, 1293, 2393, 2549 |
| `.rankings-table-header` | 1001, 2337, 2536 |
| `.rankings-row` | 1014, 2366, 2536 |
| `.player-name-container` | 1116, 2413, 2553 |
| `.rankings-header` / `h3` | 872, 1271, 2514 |
| `.col-pos` | 1037, 1289, 2387 |
| `.col-runs` / `.col-wickets` / `.col-catches` | 1138, 2437, 2561 |
| `.join-form-container` | 670, 770, 777 |
| `.form-textarea` | 707, 734, 788 |

The rankings grid is specified three times with different track counts:
`40px 1fr 50px 50px 50px 65px` (all tabs), a batting/bowling variant, and a
`≤480px` variant. Verify which one is winning with computed styles before editing.

A split into `tokens / base / public / admin` was built once and reverted with the
redesign it came with; it is in history at `a48c78e` if it is wanted again.

## Running it

```sh
npm ci
npm run dev      # :3000
npm run build
npm test         # 38 tests, none of them UI
```

`.env.local` is gitignored and not in the repo. Create it:

```
VITE_SUPABASE_URL=https://dhobrltnetugebkcqgzi.supabase.co
VITE_SUPABASE_ANON_KEY=<Supabase dashboard → Settings → API → anon public>
```

Without it the app runs but every page renders its empty state.

`npm run lint` fails on a clean checkout of `main` too — there is no ESLint config
in the repo. Pre-existing; not worth fixing as part of a redesign.

## Data and infrastructure

- Supabase project `dhobrltnetugebkcqgzi`; tables `squad`, `player_stats`,
  `mappings`, `matches`, `standings`.
- 2026 T20 is correct and complete: 17 players. 2025 has T20 and Fifty.
  There are no 2027 rows.
- The club no longer plays 50-over, so 2026 being T20-only is correct.
- **CricClubs sits behind Cloudflare's JS challenge.** Server-side scraping cannot
  work. Stats are updated by hand: `/admin` → *Import from CricClubs* → bookmarklet.
- The nightly 02:00 Netlify function still runs and fails harmlessly every night,
  writing nothing. Log noise only.
- `/fixtures` does not exist. `netlify/functions/lib/fixturesSync.js` exists but
  cannot reach CricClubs either.

## Images

A public club site needs images it is licensed to use. Unsplash and Pexels are free
for commercial use with no attribution. Images from Dribbble or search results are
not — those are someone's work.

Worth weighing: the club's own team photos are authentic, and generic stock cricket
photography is itself one of the things that makes a site look templated.

## Process

Ten PRs were opened for this site, six of them inside 51 minutes, because
production was being used as a test loop. For the redesign: **one branch, kept
open, iterated on, reviewed through the Netlify deploy preview on a phone.** One PR.
