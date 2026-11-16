# PLOT19 (19 by Globus Developers): copied from the Linq landing page

## 2026-11-16: Linq -> 19 conversion
- Name: every visible "Linq" is now "19" (Club Linq -> Club 19). Developer = Globus Developers.
- Removed: the "Built by Raghava" developer section (DeveloperIntro.tsx, data/developer.ts, header
  "Developer" link, footer "Other Raghava projects" column).
- Logo: Globus logo copied from globus-aircenter (public/globus-logo-dark.svg / -light.svg).
- Hero + highlights: CODE 19 elevation cut out of "5 Fold Brochure Final 2.0 5.pdf"
  (public/images/code19-tower.png, 1043x680, transparent sky; soft on big screens). Hero clouds kept.
- Contact section photo: Unsplash stock (public/images/stock/tower-night.webp).
- Facts from the brochure: 4 acres, 2 towers (A, B), 57 floors, G+7 clubhouse,
  2,450-5,520 sq. ft., 2,65,000+ sq. ft. amenities. Floor plans = Tower A / Tower B only.
- Contact = Globus (+91 95 1978 1978, info@globusdevelopers.com, Puppalguda office); map = Globus office.
- PLACEHOLDERS: all photos are free Unsplash stock (public/images/stock); lorem ipsum for amenities,
  descriptions, site address; RERA + HMDA "To be updated"; floor-plan previews are blurred stock;
  drive times still the Linq (Neopolis) ones; brochure download = the 5-fold Globus brochure.
- The old Linq notes below are history.

# Progress: Linq by Raghava landing page

Last updated: 2026-09-29. Nothing is committed to git yet.

Run it: `npm install` then `npm run dev` and open http://localhost:3000.
If old images show up, delete the `.next` folder and hard-refresh (Ctrl+Shift+R).

---

## Handover: where we stopped (2026-09-29, end of day)

**How we work:** one section at a time. For each, propose 2 or 3 design directions, build them as prototypes
under temporary rose "Option A / B / C" labels on the page, the user picks one, then delete the other options, the
labels and the old file, and update this file. Ask before changing any visible copy (list before -> after).
Keep code simple, Tailwind in JSX. Never modify `/home/sriram/Office_work/linq-3` (copy from it only).
Motion is judged against findrealestate.com (FIND).

**Status:** every section has now been reworked and picked by the user. No option prototypes or labels are left on
the page. Nothing is committed to git yet.

**Page order** (`src/app/page.tsx`):
HeroSkyScene/Hero -> WhyChooseUs -> HighlightsTower -> AmenitiesDayNight -> GalleryMosaic -> FloorPlansUnits ->
LocationAdvantages -> InvestmentPinned -> DeveloperIntro -> LeadFormLightsOn -> FooterTidy (+ Header, MobileActionBar).

**Mobile pass (2026-10-22, in progress with the user):**
- Type scale is now uniform: every section h2 = `font-display text-4xl leading-tight md:text-5xl` (36px phone / 48px
  desktop), every h3 = `text-3xl leading-tight md:text-4xl`. Footer column titles stay small labels. Changed to fit:
  intro "An address worthy of Hyderabad" (was a small label, now a full h2 above the story; story text-2xl on phones),
  investment heading + point titles (points were up to 7xl), contact heading (was md:text-6xl), brochure pop-up title.
- Hero h1 on phones: 14.4vw -> 9.6vw so "Life, Perfectly Linqed." is one line from 320px up to tablets (desktop unchanged).
- Type scale (revised same day, so "5.5 lakh sft of amenities" fits one line on a 360px phone): h2 = `text-3xl
  leading-tight md:text-5xl` (30px phone / 48px desktop), h3 = `text-2xl leading-tight md:text-4xl` (24 / 36).
- Phones only: amenities = carousel of the 3 zone cards (custom, no library: CSS translate by `--slide`, 2 s autoplay
  while on screen, swipe, dots, seamless loop via a copy of the first card; desktop keeps the sticky deck). Gallery
  shows 5 photos first on phones/tablets (12 on desktop), then +12 per "Load more". Floor-plan tower buttons are one
  row of 4. Section padding py-24 -> py-16 on phones. The floating brochure button hides over the floor plans too.
- Phones only (2026-10-22, later): location category buttons = two equal, centred columns, labels on one line;
  "View on Maps" centred. Form chips ("Purpose") share one line (text-xs, stretch to fill). Form spacing and the
  pop-up are tighter so the whole pop-up fits one screen (checked 390x664 and 360x640). Floating brochure button =
  56px square download icon (ripple tried, removed at the user's request); later hidden on phones altogether.
- Touch: a global `@custom-variant hover` in globals.css makes every `hover:` style also apply on `:active`, so phones
  get the desktop hover colours while pressing. Hover itself only fires on hover-capable devices AND from 768px up,
  so the mobile layout never shows hover, even in a narrow desktop window / phone-frame extension (that is how the
  user previews mobile). The floor-plan button is always visible below 768px for the same reason.
- Phone call bar (`MobileActionBar.tsx`, now a client component): "Site Visit" replaced by a download icon +
  "Brochure" that opens the brochure pop-up (`openBrochurePopup()`). Colours alternate navy (Call) / rose (WhatsApp) / navy
  (Brochure), with tap colours darker navy / sand / darker navy.
- The floating "Download brochure" button is now tablets/desktop only (`max-md:hidden`): phones use the bar's
  "Brochure" button. The intro's "Book a Site Visit" is filled navy (night) on the mobile layout; desktop keeps
  the outline that fills on hover.

- Favicon (2026-10-22): `src/app/icon.svg` = LINQ mark only (paths + brown from linq-3's icon.svg, "by RAGHAVA"
  dropped for legibility, rose in dark mode), plus `favicon.ico` (16/32/48) and `apple-icon.png` (180, on sand)
  rendered from it with headless Chromium + PIL. Replaced the default Next.js favicon.

**Fixes after the user's copy update (2026-10-22, afternoon):**
- Mobile "glitching" everywhere was horizontal overflow: the amenities heading had `whitespace-nowrap` and the new copy
  "FIND YOUR KIND OF EXTRAORDINARY" (529px at 30px) made the page 545px wide on a 390px phone, so it zoomed out and
  slid sideways. Never use plain `whitespace-nowrap` on headings without a size that fits.
- One line on phones: FIND YOUR KIND OF EXTRAORDINARY, SPACE THAT FITS YOUR WAY OF LIVING, WELL CONNECTED TO WHAT'S
  NEXT use `max-sm:text-[min(1.875rem,calc((100vw-2rem)/18.4))] max-md:whitespace-nowrap` (about 18-22px on phones;
  18.4 = widest heading's width / font size + margin). Re-measure if that copy gets longer.
- Gallery heading on phones: 40px (`text-[2.5rem]`).
- Investment: desktop heading `lg:max-w-5xl text-balance` -> two even lines. Phones: pinned screen is `h-svh` (no jump
  with the browser bars), top padding 76px (header is 72px), bottom 64px (bar is 48px), intro text-sm, point icon
  32px, smaller gaps. Point 01 exactly fills a 360x640 screen; longer copy there would overlap.
- Not touched: 2 lint errors in LocationAdvantages.tsx from the copy (unescaped `'` in JSX, react/no-unescaped-entities);
  harmless on the page, fix with `&apos;` when convenient.

**Next up / open with the user:**
- Buttons still saying "Book a Site Visit" (hero, intro `WhyChooseUs.tsx`) and "Site Visit" (phone call bar
  `MobileActionBar.tsx`): change to "Inquire now!" like the header? Waiting for the user's answer (suggested "Inquire"
  for the narrow phone bar).
- Unused photos after the reasons were removed: `public/images/towers-dawn.webp`, `public/images/crown.webp`
  (and the older `public/floor-plans/site-key-plan.webp`). Delete or keep? Asked, no answer yet.
- The non-design items under "Still open" below (HMDA number, lead backend, office address).

**Dev notes:** restart the dev server once so it picks up `LINQ_UNLOCK_SECRET` from `.env.local`.
Screenshots are taken with headless Playwright scripts (import from `$(npm root -g)/playwright/index.mjs`).
Check lint and types with `npx eslint src && npx tsc --noEmit`.

---

## Sections as they are now

- Smooth scrolling: Lenis (`src/components/SmoothScroll.tsx`), anchors honour `scroll-padding-top`.
- Wide screens: shared page width `max-w-page` = max(80rem, 88vw) and a fluid root font size (globals.css).
- **Header** (`Header.tsx`): transparent over the hero sky, solid night once past it. Links: Highlights, Amenities,
  Gallery, Floor Plans, Location, Developer; button "Inquire now!" (user's wording). Phones/tablets: full-screen menu
  overlay below the header bar, big links in the brand font, phone number and "Inquire now!" pinned to the bottom.
  Page scroll is locked while open (Lenis stop), Escape closes it, link taps re-enable scrolling before Lenis's anchor
  scroll. The header gets z-50 while the menu is open so it covers the phone call bar.
- **Hero** (`HeroSkyScene.tsx`, `Hero.tsx`): FIND-style pinned scene, see "In progress: hero section" further down for
  the full notes. Phones and tablets in portrait (below 1024px, lg): the tower image is shown whole (object-contain,
  57vw tall, about 80% of the width), its bottom fades out with a mask so it sinks into the cloud bed, the side clouds
  sit in the sky beside the tower tops and drift 40-50vw apart on scroll (`--drift`), the cloud bed starts higher
  (`--smoke-from:52%`) and is 85vw tall on tablets. Desktop is unchanged (its geometry classes are now `lg:`).
  Checked at 375x667, 390x844, 768x1024, 820x1180, 1024x768, 1440x900.
- **Intro** (`WhyChooseUs.tsx`): words light up on scroll (`ScrollLitText.tsx`); sky-bridge video cut from
  `linq-3/public/Linq Comp.mp4` (38.62s, 4.3s, forward only, loops) wiped in right-to-left like FIND (`RevealVideo.tsx`).
  The four-reasons part was **deleted completely** at the user's request (2026-09-29): `ReasonPanels.tsx`, three trial
  options and `src/data/reasons.ts` are gone; the intro now ends with the video.
- **Highlights:** the user picked the "tower you climb" (`HighlightsTower.tsx`); the sideways gallery, the old
  `ProjectHighlights.tsx` and `CountUp.tsx` were deleted. Desktop: tower centred, facts alternate left/right at
  their heights with connector lines; a glowing band with a "Floor N" tag (1 to 58) sweeps up. Phones/tablets:
  tower left, only the reached fact on the right ("03 / 06").
- **Amenities:** the user picked "day to night" (`AmenitiesDayNight.tsx`, data in `src/data/amenities.ts`); the
  big-names option and the old `Amenities.tsx` were deleted, and the ground level was removed at the user's request.
  Three zones (Club Linq, The Nest, The Celestia) as stacking cards on tablet/desktop; the background shifts golden
  hour -> sunset -> night with stars.
- **Gallery "Load more"** (2026-10-22, user request): only the first 12 photos show; "Load more" adds 12 at a time
  (one full tile pattern, so no gaps); switching tabs resets to 12. Interiors (5 photos) has no button.
- **Gallery** (new, 2026-09-29): the user picked the mosaic (`GalleryMosaic.tsx`, `id="gallery"`) and asked for no labels
  on the tiles and no building exteriors. Tabs "Amenities" (24 photos) / "Interiors" (5: lobbies, guest room, basement
  drop-off), renders from `linq-3/public/interior` resized into `public/images/gallery/`, list in `src/data/gallery.ts`
  (captions kept as alt text and in the full-screen viewer). Click a photo: `GalleryViewer.tsx` (full screen, rendered
  into <body> with a portal so it covers the header; arrows, arrow keys, swipe, Esc). The tile-size pattern repeats every
  12, so keep the amenities count a multiple of 12 (or 5 for a one-block tab) to avoid gaps.
- **Floor plans: ALWAYS GATED** (2026-10-22, user request). `FloorPlansUnits.tsx` is now just the tower buttons and a
  full-width, heavily blurred preview (`public/floor-plans/tower-*-preview.webp`) with a lock; hovering shows a
  "Download floor plan" button (always shown on touch screens) linking to `#enquire-form` (the form card in the contact
  section). Plans are never shown on the page, even after an enquiry: visitors get them from the brochure. The old
  interactive version ("homes light up", `src/lib/floorPlans.ts`, `/api/floor-plans` routes, `src/lib/enquiry.ts`) was
  deleted; backup at `~/Desktop/linq-interactive-floorplans-backup-2026-10-22.tar.gz`. The full plan images are still in
  `private/floor-plans/` (unused, not served). The page is static again (no cookie check in page.tsx).
- **Gated brochure.** The brochure PDF is in `private/` (not served). A successful enquiry (`/api/lead`) sets a signed,
  httpOnly cookie (`src/lib/unlock.ts`, key `LINQ_UNLOCK_SECRET` in `.env.local`, must be set in production) for 30 days.
  `/api/brochure` sends the PDF to unlocked visitors and redirects everyone else to `/#enquire`. `next.config.ts` has
  `outputFileTracingIncludes` so `private/*.pdf` is deployed.
- **Location:** drive-time rings (`LocationAdvantages.tsx`). Categories cycle automatically every 2 s while in view
  (`AUTO_SECONDS`), pause on hover, stop after a click. Google map full width underneath, satellite view, and a
  "View on Maps" button under it (new, 2026-09-29) opening `MAPS_LINK` from `src/data/contact.ts` (the Google Maps place
  "LINQ by Raghava - Sales Office", checked).
- **Investment:** the user picked "one point per screen" (`InvestmentPinned.tsx`, data in `src/data/investment.ts`);
  the split option and the old `InvestmentBenefits.tsx` were deleted. 2026-10-22: tower photos swapped out (user found
  them repetitive, the night one looked bad) for celestia-evening, co-working, party-deck and club-lobby renders.
- **Developer:** (`DeveloperIntro.tsx`, data in `src/data/developer.ts`). 2026-10-22: the user had the
  "Other Raghava landmarks" hover list removed; the section is now just the title + two paragraphs, and the
  five projects are linked from a new "Other Raghava projects" column in the footer (`FooterTidy.tsx`).
  The old project photos in `public/images/portfolio/` are now unused (delete or keep? not asked yet).
- **Contact** (2026-09-29): the user picked "lights come on" (`LeadFormLightsOn.tsx`, `id="enquire"`): heading centred on
  a starry night background, the towers-at-night photo starts dark and brightens as it scrolls in, sand form card
  overlapping its bottom, phone link below. The split and booking-bar options and the old `LeadForm.tsx` were deleted.
- **Footer** (2026-09-29): the user picked the tidy option (`FooterTidy.tsx`) on the same night colour as the contact
  section (no seam): logo, then five equal columns (approvals with the RERA number in rose, site address, corporate
  office, sales contacts, other Raghava projects); on phones approvals and contacts come first. The old `Footer.tsx` was deleted.
- **Enquiry form:** `src/components/ContactForm.tsx` (props like the main site's: `variant="popup" | "section"`,
  `onSuccess`), used by the contact section and the brochure pop-up. Design (2026-10-22, user picked option C of 3):
  always on a dark night card, uppercase labels, sand hairline fields (no placeholders), the "Purpose" (was "I would
  like") as chips: "Site visit", "Download brochure", "General enquiry"; rose Submit. The pop-up card is dark too.
  The floating brochure button hides while the contact form (`#enquire-form`) is on screen, and the floor plans'
  "Download floor plan" button opens the brochure pop-up (`openBrochurePopup()` in `BrochureButton.tsx`). Submit animation (2026-10-22): spinner + "Sending..." -> button turns rose with a self-drawing tick
  "Sent" (button turns sand) -> a sand curtain with the logo rises over the screen -> /thank-you opens on the same sand and fades its content
  in (Reveal). Reduced motion skips straight to /thank-you. **When this page moves into the main project**, the user
  wants the main site's own `ContactForm` used instead; it will need a server call to unlock the brochure (post to
  `/api/lead` or a small `/api/unlock`).
- **Thank-you page** (`src/app/thank-you/page.tsx`, wording from the main site): "Download E-Brochure" shows for
  everyone, whatever purpose was picked. Note: the main site serves the same brochure publicly
  (`linq-3/public/Linqbyraghava-digital-brochure.pdf`), which undermines this gate until it is gated there too.
- **Floating "Download brochure" button** (`BrochureButton.tsx`, 2026-10-22): bottom right (above the phone call bar on
  phones); opens a pop-up (portal, Esc/X/backdrop close, Lenis stopped) with the same `ContactForm`, "Download brochure"
  pre-selected. Header CTA text is now "Enquire now!" (was "Inquire now!").
- Lint and type check pass (2026-09-29). Screenshot-checked on phone and desktop: gallery, contact, footer, phone menu,
  hero on phones/tablets.

## Done

- Next.js 16 + TypeScript + Tailwind v4 project, `src/` directory. Lint and production build pass.
- All required sections, one file each in `src/components/sections/`:
  Hero (with USP strip), Why Choose Us, Highlights, Amenities, Gallery, Floor Plans,
  Location Advantages, Investment Benefits, About Developer, Contact, Footer (RERA, HMDA, contacts).
- Content comes from the official brochure (`linq-3/public/Linqbyraghava-digital-brochure.pdf`):
  unit sizes, tower floor plans, drive times, Raghava portfolio.
- Header (desktop menu and full-screen phone menu), mobile Call / WhatsApp / Site Visit bar.
- Checked on phone (390px), tablet portrait and landscape, laptop (1440px) and wide (2560px).

## Still open (not design)

- [ ] **HMDA approval number:** not in the website or the brochure. Currently "To be updated" in `src/data/contact.ts`.
- [ ] **Lead form backend:** `src/app/api/lead/route.ts` only logs leads. Connect it to EmailJS, Pabbly or the CRM.
- [ ] **Office address:** the website says "My Scape Road, opp. Medicover, Financial District"; the brochure says
      "G-Square Building, Raidurgam". Confirm which one is current.

---

## Hero section notes (clone of findrealestate.com's first section)

### Status (2026-09-29)

**Built.** `src/components/HeroSkyScene.tsx` follows the FIND layout and scroll timeline below, with these changes:

- Towers `public/images/towers-cutout.webp` replace FIND's house.
- Client-supplied clouds: `public/images/hero-cloud.webp` (left and right side clouds, same image, not mirrored)
  and `public/images/hero-smoke-bed.webp` (the smoke band at the bottom, plus the still hand-over band).
  Old cloud images (`cloud-bed.webp`, and the ones made from cloud-1/3) were deleted.
- **Logo mask removed "as of now"** (2026-09-29, after several attempts: brown fill, night photo, same image with a
  gap-aligned shift; the user disliked the towers drifting right and asked to strip it). If it comes back: the tower
  cut-out has see-through gaps at 20.2-21.2%, 46.8-49% and 73.5-74.8% of its width; FIND draws the outline stroke by
  stroke (SVG pathLength), then fades the building outside the letters while the same image stays inside.
- Instead, the text changes on scroll (as in the first version): the headline fades out, then
  "Four towers. 58 floors. / Rising beside Gandipet Lake." fades in near the top, in the sky above the towers (p 0.36 to 0.5).
- Headline letters rise on load; an "f" is animated together with the next letter because the brand font joins "fe".
- The smoke image is slightly see-through, so the smoke box has a white fill behind its lower half
  to keep the towers' flat bottom edge hidden.
- The towers rise via a CSS variable `--rise`: 20vh on desktop, 18vh on phones; scale 1 to 1.15 (reduced from FIND's 55vh / 1.29 at the user's request, which also keeps the sky above them clear for the second line).
- Page load (matched to the user's screen recording of FIND): the scene starts white and the sky fades in, headline
  letters rise one by one from behind a line, then the line of text and the button fade up, while the towers rise
  into place. Start times are in the `LOAD` object in `HeroSkyScene.tsx`.
- The headline sits behind the towers (the towers rise in front of it, as in FIND); decorative layers are
  `pointer-events-none` so the button stays clickable.
- Key numbers (USPs) have no card any more: they sit on a white "cloud bank" in `Hero.tsx` that continues from the
  hero's clouds, with a flipped smoke image as its billowing bottom edge over the sand page colour.
- Sky is a CSS gradient (blue top, peach low left); no FIND images are used.
- The section has `-mb-[100vh]`; everything after it is wrapped in `relative z-10 bg-sand`
  (the USP strip in `Hero.tsx`, the rest in `page.tsx`) so it slides over the pinned scene.
  The header's "solid" switch point was moved to match.

- Phones and tablets in portrait got their own layout on 2026-09-29 (whole towers, side clouds on screen, fading tower
  base); see the Hero entry under "Sections as they are now".

Open: headline font (brand Losta Masta is used; FIND uses Instrument Sans 700); cloud images are 768px wide, so they are
soft on large screens.

### FIND hero measurements (taken from their live site)

Their `rem` scales with the screen: 1rem = 7.5px at 1440px wide (so 1rem ≈ 100vw / 192)
and 10.4px at 390px wide (1rem ≈ 100vw / 37.5).

**Structure (back to front)**

```
section.root   height 500vh desktop / 350vh mobile, margin-bottom -100vh (next section slides over the last screen)
  div.top      position sticky, top 0, height 100vh
    bg (overflow hidden, inset 0)
      back       sky photo, full cover
      house      absolute, top 60vh, left 0, right 0, height 170.8rem desktop / 33.4rem mobile,
                 object-fit contain, transform-origin center bottom, z 1
      composite  inset 0, z 1, opacity 0: a second copy of the house, masked by the logo shape
                 (mask-size 97.7rem x 42.3rem, centred)
      clouds (z 2)
        cloud 1  top 25%, left -33.72rem, 112.4rem x 47.7rem   (mobile: top 33.7rem, left -57.2rem, 70.2 x 29.8rem)
        cloud 2  top 20%, right -33.72rem, 93.6rem x 39.7rem   (mobile: top 37.12rem, right -41.2rem, 55.7 x 23.6rem)
                 both use the same cloud image, object-fit cover
      logo       outline only: fill transparent, stroke white 2px (3px mobile), opacity 0,
                 97.7 x 42.3rem centred (mobile 23.5 x 10.2rem)
      smoke      bottom 0, full width, height 62rem (45rem mobile), z 3, starts at translateY(70%),
                 image object-fit cover, object-position center top
    content      grid, centred, padding-bottom 22.8rem (15rem mobile)
      h1         Instrument Sans 700, 14rem (5.4rem mobile), line-height 1, letter-spacing -0.02em, centred
      p          500 weight, 3.2rem (1.6rem mobile), line-height 1.3; first sentence black, rest 50% grey
      button     dark pill (#151717, radius 100px), white text, margin-top 4rem
  overlap      absolute at the bottom of the root (inset 0 0 100vh):
                 a second static smoke band at its bottom, plus a white fade 30.9rem tall (10rem mobile),
                 so the pinned scene hands over seamlessly to the next section
```

**Scroll timeline** (p = scroll progress through the section, 0 to 1; values measured at 1440 x 900)

| Layer | Movement |
| --- | --- |
| Headline block | fades out early: opacity 0.67 at p=0.04, 0.23 at p=0.13, 0 by p=0.25; also scales 1 → 0.90 and moves down ~173px over the whole scroll |
| House | scale 1 → 1.29 and translateY 0 → -493px, eased out (roughly `1 - (1-p)^1.7`); opacity 1 until p≈0.36, then 0 by p=0.5 |
| Composite (house seen through the logo) | opacity 0 until p≈0.36, 1 by p=0.5 (cross-fades with the house); same movement as the house |
| Logo outline | fades in p≈0.1 to 0.17, fades out p≈0.37 to 0.58 |
| Cloud 1 | drifts left 0 → -122px, same easing |
| Cloud 2 | drifts right 0 → +101px, same easing |
| Smoke | rises from translateY 323px (70%) to about 12px, same easing |

**Load animation:** headline words fade in with a blur, letter by letter, on page load.

**End frame:** the sky, with the towers visible only inside the logo letters, and clouds rising from below.

Reference screenshots, made during the research (temporary folder, may be cleared):
`/tmp/claude-1000/-home-sriram/8ae3569a-8f21-4a7f-af9f-b86759b9adc6/scratchpad/fre2/`

### Linq copy for the hero (to confirm with the client)

- Headline: "Life, Perfectly Linqed." (brochure tagline)
- Line: **Premium 3 BHK residences in four 58-floor towers.** (black) A minute from Neopolis, beside Gandipet Lake. (grey)
- Button: "Book a Site Visit"

### Earlier open decisions (settled)

- Logo mask: removed "as of now" at the user's request (notes above if it comes back).
- Clouds: the client supplied `hero-cloud.webp` (side clouds) and `hero-smoke-bed.webp` (cloud bed); in use.
- USP strip: sits on a white cloud bank under the hero (`Hero.tsx`).
- The build steps from the original plan (clone structure, smoke band, frame-by-frame comparison with FIND) are done.

### Technical notes

- Motion 13: opacity driven by `useTransform(progress, [a, b], [x, y])` does **not** stay clamped
  (it uses the browser's ScrollTimeline). Use the function form, e.g. `useTransform(p, v => ...)`,
  as `fadeBetween` does in `HeroSkyScene.tsx`.
- Next.js caches optimised images. If you overwrite a file in `public/images` under the same name,
  the old version can keep showing; rename the file or delete `.next/cache/images`.
- The header switches from transparent to solid when the element with `data-hero-scene` has been scrolled past
  (`src/components/Header.tsx`); keep that attribute on the new hero.

- 2026-10-22: Intro story text (WhyChooseUs ScrollLitText) reduced: 24/36/44px -> 20/30/36px (text-xl md:text-3xl lg:text-4xl, leading-[1.3]).
- 2026-10-22: Investment h2 ("A FRONT-ROW ADDRESS...") on phones 30px -> 24px (text-2xl); desktop unchanged (md:text-5xl).
