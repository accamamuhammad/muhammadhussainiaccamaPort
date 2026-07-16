# Accama Muhammad — Portfolio

Rebuilt from the original single-file HTML into a proper **Next.js 16 (App Router)** project,
styled with **Tailwind CSS v4**, wired up for **shadcn/ui**, using **Google Fonts** via
`next/font` — with all copy updated per `Portfolio_Copy_Revision.md`.

The retro boot-screen / arcade-cabinet / mini-game aesthetic from your original design is
fully preserved — only the copy, nav, and section structure changed.

## Stack

- Next.js 16.2 (App Router, Turbopack, React 19)
- Tailwind CSS v4 (CSS-first config, no `tailwind.config.js` — theme lives in `app/globals.css`)
- shadcn/ui (`components.json` is set up — `Button` and `Badge` are already installed in
  `components/ui/`; run `npx shadcn@latest add <component>` to add more)
- Fonts: Fraunces, JetBrains Mono, Press Start 2P — loaded via `next/font/google` in `app/layout.tsx`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # run the production build
```

## Project structure

```
app/
  layout.tsx      – root layout, fonts, metadata
  page.tsx         – composes all sections
  globals.css      – Tailwind v4 theme tokens + the ported retro design system
components/
  nav.tsx          – top nav, reveals on scroll
  sprite-trail.tsx – left-edge scroll-tracking sprite
  boot-screen.tsx  – hero / boot section
  level-select.tsx – arcade-cabinet project showcase
  map-section.tsx  – wraps the four "stops" below
  about-stop.tsx   – About Me + metrics (new)
  experience-stop.tsx
  blog-stop.tsx
  skills-stop.tsx  – Tech Stack ticker + grid
  bonus-game.tsx   – "Catch the Tech Stack" canvas mini-game
  footer.tsx
  ui/button.tsx, ui/badge.tsx – shadcn primitives
lib/
  data.ts          – all site copy/content in one place
  utils.ts         – shadcn `cn()` helper
```

## Content edits made from the copy-revision doc

- Browser title → **Accama Muhammad | Full-Stack Developer** (per your request, the
  "& AI Engineer" branding was dropped — the hero description was trimmed to match, so
  it no longer calls out "AI integrations" as a headline skill. `OpenAI API` is still listed
  in the Tech Stack since that's just a tool, not a title claim.)
- Hero, Level Select, project copy, Experience, Blog, Tech Stack, nav, contact CTA, and
  footer copy all updated exactly as specified in the doc.
- **About Me** added as its own map "stop" (STOP 01), right before Experience, including
  the new metrics as a stat grid + badge row.
- Nav now reads Projects / Experience / Tech Stack / Contact, with a **Hire Me** CTA button.
  Blog and the bonus game are still on the page (linked via internal anchors/scroll) — they're
  just no longer in the top nav, per the doc's replacement link list.
- Protus Web entry: kept the company name alongside the new "Founder & Full-Stack Developer"
  role and description, since the original design shows a role + detail line per entry.
- The mini-game's falling icons were extended to cover all 19 tools in the new tech stack
  (extra items use compact text badges — e.g. "PG" for PostgreSQL, "AI" for OpenAI API).

## Notes

- No `tailwind.config.js` — Tailwind v4 configures itself from the `@theme` block at the top
  of `app/globals.css`. Colors like `cyan`, `ink`, `line`, etc. are exposed as real utilities
  (`bg-cyan`, `text-ink`, `border-line`, ...) as well as plain CSS variables for the ported
  custom CSS.
- `npx shadcn@latest add <component>` will drop new components straight into `components/ui/`
  using the same config already set up in `components.json`.
- The three project cabinets currently point at placeholder preview URLs pulled from your
  original file — swap the `url` fields in `lib/data.ts` for your live project links.
