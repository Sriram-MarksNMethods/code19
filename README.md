# Linq by Raghava: Landing Page

A single-page landing site for [Linq by Raghava](https://linqbyraghava.world/), built with
Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

```
src/
  app/
    layout.tsx          fonts + page title/description (SEO)
    page.tsx            the page: lists every section in order
    globals.css         brand colours and fonts (Tailwind @theme)
    api/lead/route.ts   receives the enquiry form
  components/
    Header.tsx          top navigation (+ mobile menu)
    MobileActionBar.tsx Call / WhatsApp / Site Visit bar on phones
    Reveal.tsx          fade-up animation used by every section
    sections/           one file per section of the page
  data/
    contact.ts          phone, email, RERA, HMDA, addresses (edit once, used everywhere)
  fonts/                Losta Masta brand font
public/
  images/               renders from the Linq website
  floor-plans/          tower floor plates from the official brochure
  linq-by-raghava-brochure.pdf
```

Each section file keeps its own content (text, lists, images) at the top of the file, so to
change a section you only need to open that one file.

## Colours

Defined in `src/app/globals.css` and used as Tailwind classes:

| Name         | Hex       | Example class      |
| ------------ | --------- | ------------------ |
| night        | `#003141` | `bg-night`         |
| night-deep   | `#00222e` | `bg-night-deep`    |
| rose         | `#be9288` | `bg-rose`          |
| rose-deep    | `#8c5f55` | `text-rose-deep`   |
| sand         | `#f4ebe4` | `bg-sand`          |
| pearl        | `#e5ddd6` | `bg-pearl`         |
| ink          | `#2f201b` | `text-ink`         |

## Icons

[Phosphor Icons](https://phosphoricons.com/). In server components import from
`@phosphor-icons/react/ssr`; in files that start with `"use client"` import from
`@phosphor-icons/react`.

## Before going live

- [ ] Add the **HMDA approval number** in `src/data/contact.ts` (not found in the website or brochure).
- [ ] Connect `src/app/api/lead/route.ts` to the sales team (EmailJS, Pabbly webhook or CRM). Right now it only logs leads.
- [ ] Add Google Tag Manager / analytics if needed.
