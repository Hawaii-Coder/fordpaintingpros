# Ford Painting Professionals

Next.js 15 website for Ford Painting Professionals — ported from the original single-file HTML with the same visual design, copy, and interactions.

## Pages

| Route | Content |
|-------|---------|
| `/` | Hero, trust strip, about/services/gallery/review teasers, contact |
| `/services` | Full services grid, gallery, featured properties, reviews, contact |
| `/about` | Dean Ford story, sectors served, trust cards, parallax quote, contact |

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Re-extract assets from HTML

If you update `Ford_Painting_Professionals.html` (keep the original untouched during normal dev):

```bash
node scripts/extract-assets.mjs
node scripts/fix-gallery.mjs
```

`extract-assets.mjs` pulls CSS into `src/app/globals.css` and base64 images into `public/images/`. Gallery images are saved in HTML figcaption order so captions match the correct files.

## Stack

- Next.js 15 App Router
- TypeScript
- `next/font` (Oswald + Source Sans 3)
- Extracted CSS (no Tailwind)
