# AstraReckon — Homepage

React 19 + Vite. Single-page homepage for AstraReckon.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Structure

- `src/data/content.js` — **all homepage copy** (services, tech stack, process, industries,
  case studies, testimonials, stats, FAQ). Edit here.
- `src/sections/` — one component per section, in page order (Hero → Footer)
- `src/components/` — header, logo, photo, icons (Lucide-style line icons)
- `src/assets/brand/` — official logo: original artwork plus transparent PNGs cut from it
  (navy-on-white artwork, so the header, mobile menu and footer are light surfaces)
- `src/assets/photos/` — every photo as `<name>.webp` (1920w) and `<name>-sm.webp` (900w)
- `src/index.css` — design tokens (colour, type scale, 8px spacing, grid), buttons, photo treatment, fade-in
- `src/App.css` — section layouts and responsive rules

## Direct contact email (Vercel)

The contact form posts to `api/contact.js`, a Vercel Node function that emails submissions to
`astrareckon@gmail.com` through Gmail SMTP. Before the form can deliver email:

1. In the Google account for `astrareckon@gmail.com`, enable 2-Step Verification and create an App Password.
   Google requires 2-Step Verification for App Passwords: <https://support.google.com/accounts/answer/185833>.
2. In Vercel, open this project's **Settings > Environment Variables** and add:
   - `GMAIL_USER` = `astrareckon@gmail.com`
   - `GMAIL_APP_PASSWORD` = the generated App Password (keep it secret; do not add it to source control)
3. Apply the variables to Production (and Preview if needed), then redeploy.

Set this app's directory (`astrareckon`) as the Vercel project root if it is not already.

## Photography

All photos are from Unsplash (free for commercial use under the Unsplash License, no
attribution required). The source of each file is listed in `photos.txt`
(`<file name> <Unsplash photo id>`; original at `https://images.unsplash.com/photo-<id>`).
To swap a photo, replace both `.webp` files with the same name — no code changes needed.
Every photo gets the same light treatment in CSS (`.photo` in `src/index.css`: slightly desaturated, never tinted).
`stats` and `cta` are no longer used on the page (too abstract/neon for the brand); they can be deleted.

## Design system

- **Type:** Inter only. H1 44–72px/500, H2 34–52px/500, H3 22–28px/500, body 17px, labels 13px uppercase.
- **Grid:** 1280px content width, 12 columns, 20–56px side padding. Section headings share one left edge.
- **Spacing:** 8px scale (`--s1` … `--s9`); major sections 72–128px vertical padding.
- **Surfaces:** white and `#F6F6F3` alternate; structure comes from 1px `#E5E5E5` borders, not shadows.
- **Radius:** 4px buttons, 6px images. No pills, glass, gradients or glow.
- **Motion:** a single short fade-in on scroll, arrow nudge on hover. Respects reduced-motion.

| Token | Hex | Use |
| --- | --- | --- |
| `--brand` | `#0D2C6B` | "Astra" navy from the logo — primary buttons, labels, links, active nav |
| `--text` | `#16181D` | Headings and body |
| `--text-2` / `--text-3` | `#4A4F59` / `#7B808A` | Secondary text, captions |
| `--bg-alt` | `#F6F6F3` | Alternating sections |
| `--line` | `#E5E5E5` | Dividers and borders |

The logo's gold stays in the logo; it isn't used as a UI colour.

## Before launch — placeholders to replace

Placeholders are clearly tagged on the page ("Placeholder — replace …").

- **Case studies** — shown as labelled demonstration projects; replace with approved client work and results (`CASE_STUDIES`)
- **Testimonials** — real, approved quotes and client logos (`TESTIMONIALS`)
- **Stats** — replace `XX+` with verified figures (`STATS`)
- **Tech stack** — keep only technologies AstraReckon actually delivers with (`EXPERTISE`)
- **Contact** - the form emails `astrareckon@gmail.com` through the Vercel function; direct delivery requires the Vercel environment variables above. Footer email links still use `mailto:`
- **Social links** — footer points to platform home pages; swap in real profile URLs
- **Nav** — "Solutions" and "Insights" point to the Technology and Case Studies sections until those pages exist
- If an official SVG logo exists, swap it into `src/assets/brand/` for sharper scaling
