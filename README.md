# NTRAVELS website

Next.js (App Router), TypeScript, Tailwind CSS, GSAP and Framer Motion.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before going live

| What | Where |
| --- | --- |
| WhatsApp number and site URL | copy `.env.example` to `.env.local`, then rebuild |
| Phone, email, social links | `src/data/site.ts` (all placeholders) |
| Package dates and itineraries | `src/data/packages.ts` (sample data) |
| Customer reviews | `src/data/testimonials.ts` (samples; use only real, consented reviews and set `sample: false`) |
| Destination text and menu sections | `src/data/places.ts`, `src/data/sections.ts` |
| Destination photos | `public/images/places/`, listed in `src/data/place-photos.json` |
| Marketing claims | `src/components/sections/About.tsx`, `Services.tsx`, `Pilgrimage.tsx` (check each matches what you offer) |

Until a WhatsApp number is set, the enquiry buttons ask the visitor to pick a contact, so messages will not reach you.

## Layout

```
src/
  app/                 routes, SEO (metadata, OG image, sitemap, robots)
  components/
    brand/             logo, traced to SVG from public/brand/logo-original.jpg
    layout/            navbar, footer, WhatsApp button
    sections/          one file per page section
    ui/                reveal, tilt card, counter, headings
  data/                all editable content
  lib/                 booking validation, WhatsApp links, hooks
```

## Video and images

- The hero film is `public/video/ocean-*.mp4`, compressed from the supplied `ocean.mp4`. Confirm you hold the
  rights to publish it, and do not caption it as a particular place unless you know where it was shot.
  The 66 MB original is not used by the site; move it out of `public/` before deploying.
- Photos come from Wikimedia Commons. Attribution is shown at `/credits`; keep that page
  (or replace the photos with your own) because the CC BY and CC BY-SA licences require it.
