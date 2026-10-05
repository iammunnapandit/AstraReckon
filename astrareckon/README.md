# AstraReckon — Website

React 19 + Vite. Five static pages: Home (`/`), About (`/about/`), Services (`/services/`),
How We Work (`/how-we-work/`) and Solutions (`/solutions/`). Each page is its own HTML file, so it
works on any static host without rewrite rules.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
```

## Structure

- `index.html`, `about/index.html`, `services/index.html`, `how-we-work/index.html`,
  `solutions/index.html` — one entry per page (title, description, `data-page`); listed in `vite.config.js`
- `src/pages/` — which sections each page shows; `src/App.jsx` picks the page from `data-page`
- `src/data/content.js` — **all site copy**, word for word from
  `AstraReckon_Website_Final_Client_Requirements_for_Developer.docx` (section numbers in the comments). Edit here.
- `src/sections/` — one component per section (Hero → Footer); `ServicesDetail` is the Services page body
- `src/components/ContactDialog.jsx` — the enquiry popup; any `ContactButton` (or a `#contact` link) opens it
- `src/components/` — header, logo, photo, icons (Lucide-style line icons)
- `src/assets/brand/` — official logo: original artwork plus transparent PNGs cut from it
  (navy-on-white artwork, so the header, mobile menu and footer are light surfaces)
- `src/assets/photos/` — every photo as `<name>.webp` (1920w) and `<name>-sm.webp` (900w)
- `src/index.css` — design tokens (colour, type scale, 8px spacing, grid), buttons, photo treatment, fade-in
- `src/App.css` — section layouts and responsive rules

## Contact form (Web3Forms)

The enquiry form opens in a popup from every "Talk to Our Experts" / "Discuss Your Project" button
and submits directly from the browser to Web3Forms: name, company, business email, phone / WhatsApp,
requirement category, message, plus `enquiry_from` (the page, and the service when the visitor came
from one). The address shown on the site is `contact@astrareckon.com`. The Web3Forms access key is
client-side by design; Web3Forms emails submissions to the inbox registered for that key, so register
or update the key for `contact@astrareckon.com`. No Resend or Vercel email environment variables are needed.

The submit handler sends the form fields as `FormData`, adds the Web3Forms access key,
subject, and sender name, and reports success or failure in the form. Web3Forms also receives
the user's `email` field for replying to the enquiry.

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
- **Contact** - the form emails the inbox linked to the Web3Forms access key; make sure it is `contact@astrareckon.com`
- **Social links** — none are shown; add official profiles to `SOCIAL` in `src/sections/Footer.jsx`
- **Legal** — Privacy Policy and Terms & Conditions links point to the top of the page until those pages exist
- If an official SVG logo exists, swap it into `src/assets/brand/` for sharper scaling
