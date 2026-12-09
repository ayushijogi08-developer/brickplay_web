# Bricksplay Developers — Website

Company-first residential builder website for **Bricksplay Developers** (*"We value your dreams."*) in Akola, Maharashtra.

Built with **Next.js 16 (App Router + Turbopack)**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, and **Framer Motion**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Append `?devmode=1` to any URL (for example `http://localhost:3000/?devmode=1`) to reveal technical slot IDs and pixel recommendations on media frames.

For production checks:

```bash
npm run lint          # Run ESLint
npm run build         # Run TypeScript check + Next.js production build
npm run start         # Serve production build
```

---

## 1. How to Add a New Project (`src/data/projects.json`)

Every entry in `src/data/projects.json` automatically generates:
- Home page **"Our Developments"** card + filter tab count + hero status ticker + updates preview
- `/projects` directory card + status / BHK / floors / location filters
- `/projects/<slug>` detail page (Hero, Project at a Glance counters, Interactive Building Stack, 2BHK/3BHK Unit Plans, Demo Availability Table, Overview & Compliance, Specifications, Amenities, Location Map, Gallery, Construction Timeline, Solar Calculator if enabled, Gated Brochure & Enquiry Form)
- `/updates` timeline group, `/contact` dropdown & visit picker, footer portfolio link, and `/sitemap.xml`

### Required & Extended Project Fields

Duplicate an existing project object in `src/data/projects.json` and update:

- **Top-level / `identity`**:
  - `slug`: unique URL slug (e.g. `"anandam-5"`)
  - `name`, `status` (`"upcoming"` | `"ongoing"` | `"completed"`), `tagline`, `location`, `address`, `locality`, `roadWidth`, `plotArea`, `orientation`, `type`, `categoryType`, `shortHighlight`, `overviewStory[]`, `factChips[]` (e.g. `["Stilt + 5 floors", "15 flats", "2 & 3 BHK", "1 Lift"]`), `isDemo` (`false` once verified)
- **`building`**:
  - `floors` (e.g. `"Stilt + 5 floors"`), `floorCount` (number), `flatsPerFloor` (number), `totalFlats` (number), `lifts`, `stairs`, `parkingSlots: { car, twoWheeler }`, `terraceFeatures`, `towers`
- **`unitMix[]` & `units[]`**:
  - Array of `{ type: "2BHK" | "3BHK", count, carpetAreaSqft, saleableAreaSqft, bedrooms, bathrooms, balconies, facing, rooms: [{ name, size }] }`
  - Matching `units[]` entries for the room-by-room unit configuration tabs
- **`floorLayout[]`**:
  - Array per floor: `{ floor: "1st Floor", floorNumber: 1, flats: [{ id: "101", type: "2BHK", areaSqft: 775, facing: "East", status: "available" | "booked" | "sold" }] }`
- **`timeline` & `updates[]`**:
  - `launchDate`, `startDate`, `possessionDate`, `progressPercent` (`0`–`100`), and `updates[]` (`{ id, date, month, title, summary, stage, image }`)
- **`compliance`**:
  - `reraNumber` (leave `""` to automatically show `"MahaRERA number to be added"`), `approvals[]`, `architect`, `structuralDesigner`, `legalAdvisor`
- **`price`**:
  - Price range string or omit / leave empty to show `"Price on request"`
- **Media, Specs & Extras**:
  - `heroImage`, `floorPlanImage`, `isometricImage`, `gallery[]`, `specs[]`, `amenities[]`, `nearbyLandmarks[]` / `locationDetails`, `solar` (`enabled: true` shows the Solar Savings Calculator), `brochure` & `brochureUrl`

Add real photography paths under `public/images/projects/<slug>/` (optimised `.webp` with `.jpg` fallbacks).

---

## 2. How to Change a Project Status (`Upcoming` → `Ongoing` → `Completed`)

In `src/data/projects.json`, update the target project object (used automatically by the home filter tabs, hero ticker, cards, `/projects`, `/updates`, footer, and sitemap):
1. `"status"`: change `"upcoming"` → `"ongoing"` → `"completed"`.
2. `"progressPercent"` and `"timeline.progressPercent"`: update numeric percentage (for example `0` → `35` → `75` → `100`). Note that `ongoing` projects display an active progress bar on cards and the project hero.
3. `"possessionDate"` and `"timeline.possessionDate"`: update wording (for example `"Possession: to be announced"` → `"December 2027"` → `"Handed Over"`).
4. `"factChips"`: update summary chips if milestones or solar/lift counts change.
5. `"floorLayout"`: update individual flat `"status"` values (`"available"` → `"booked"` → `"sold"`).

---

## 3. How to Add a Project Update with Photos

Construction milestones appear automatically in three places: the **Hero `"Latest site updates"` strip** (for ongoing projects), the project's **`#progress` Construction Timeline**, and the global **`/updates`** timeline feed.

1. Save your site photograph (16:10 landscape, WebP or JPG, recommended `1200x750`) under `public/images/projects/<slug>/` (for example `public/images/projects/anandam-2/update-05.webp`).
2. Add the new update object to **both** `timeline.updates` and top-level `updates` for that project in `src/data/projects.json`:

```json
{
  "id": "anandam-2-stage-5",
  "date": "Nov 2026 • Current",
  "month": "Stage 05 • Nov 2026",
  "title": "Top Slab & Brickbat Terrace Waterproofing",
  "summary": "Fifth-floor slab curing completed cleanly and brickbat terrace waterproofing initiated before solar mounting.",
  "stage": "In Progress",
  "image": {
    "slotId": "PROJ-A2-UPD-05",
    "src": "/images/projects/anandam-2/update-05.webp",
    "alt": "Anandam-2 fifth-floor slab and terrace waterproofing progress",
    "aspectRatio": "16:10",
    "recommendedSize": "1200x750"
  }
}
```

3. Update `"progressPercent"` (and `"timeline.progressPercent"`) to match the new milestone.

---

## 4. How to Replace a Sample Photo with a Real One (`IMAGES_NEEDED.md`)

All AI-generated visuals and fake SVG building illustrations have been removed. Official brochure visuals for Anandam-2 (facade crops, 300 DPI typical floor plan, 3D isometric floor plate, and specifications document) live in `public/images/projects/anandam-2/` as `.webp` files with `.jpg` fallbacks and never show any `Sample photo` badge.

Where builder photography is still awaited, verified free-license commercial stock photos in `public/images/stock/` render with a discreet **`Sample photo`** badge (and reference floor plans on Anandam-1, 3, and 4 show **`Sample layout`**).

Every slot in `images.manifest.json` defines `realSrc` and `sampleSrc`:
1. Look up the slot in [`IMAGES_NEEDED.md`](./IMAGES_NEEDED.md) to find its **`realSrc`** path (for example `/images/projects/anandam-1/exterior.webp` or `/images/projects/anandam-2/update-02.webp`).
2. Save your optimised photo (`.webp` preferred; if uploading `.jpg` or `.png`, ensure the extension matches `realSrc` or update `realSrc` in `images.manifest.json` / `projects.json`) into `public/` at that exact path.
3. **`src/lib/imageManifest.server.ts` automatically detects files on disk at `realSrc`** on the next build/request, replaces the `sampleSrc` stand-in, and removes the **`Sample photo`** badge — **zero component edits required**.
4. Append `?devmode=1` to any URL (for example `http://localhost:3000/?devmode=1`) to view underlying slot IDs on frames.

---

## 5. How to Hide Sample & Preview Badges

Sample photo tags and preview table notes are controlled via `.env.local` (see `.env.example`):

```env
NEXT_PUBLIC_SHOW_SAMPLE_TAG=false
NEXT_PUBLIC_SHOW_DEMO_TAG=false
```

- `NEXT_PUBLIC_SHOW_SAMPLE_TAG=false`: hides all **`Sample photo`** badges on stock stand-in photographs globally.
- `NEXT_PUBLIC_SHOW_DEMO_TAG=false`: hides **`Sample availability`**, **`Sample stack`**, **`Sample record`**, and the footer preview notice.

---

## 6. Editing Company Info, Stats, Testimonials & Environment

- **Company address, phones, email, hours, disclaimer, socials**: `src/data/site.json`
- **Trust Numbers counters**: `TRUST_STATS` in `src/components/home/TrustNumbersSection.tsx`
- **Testimonials**: `TESTIMONIALS` in `src/components/home/TestimonialsSection.tsx`
- **Leadership, Team & Associates**: `src/app/about/page.tsx` and `src/components/home/AssociatesSection.tsx`
- **English / Marathi (`EN / MR`) Dictionary**: `src/data/i18n.ts`
- **Analytics & Enquiry Webhook** (`.env.local`, copied from `.env.example`):
  - `NEXT_PUBLIC_SITE_URL`: Canonical production domain (sitemap, robots, OG)
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 ID (`G-...`)
  - `NEXT_PUBLIC_META_PIXEL_ID`: Meta Pixel ID
  - `GOOGLE_SHEETS_WEBHOOK_URL` or `ENQUIRY_WEBHOOK_URL`: Webhook target for `POST /api/enquiry` (`src/app/api/enquiry/route.ts`)

---

## 7. Feature & QA Status Table

| Feature | Status | Notes |
| --- | --- | --- |
| **EN \| MR Language Toggle** | Fixed | Expanded `src/data/i18n.ts` Marathi dictionary across Navigation, Hero, Home sections, Status badges, Project Glance facts, Enquiry forms, Mobile bar, and Footer; persisted via `localStorage` (`bp_locale_v1`) with Devanagari-safe heading animation. |
| **Navigation, Footer, Cards & CTAs** | Fixed | All header routes, project cards, `"View Project"` CTAs, and footer links verified; `/disclosures` rows link directly to each project page. Dead `#` social placeholder icons are hidden automatically until full `https://` handles are added in `src/data/site.json`. |
| **Projects Filters & Search** | Working | `/projects` status tabs (`All` / `Upcoming` / `Ongoing` / `Completed`), BHK dropdown, Floors dropdown, Location dropdown, live search, and Empty State with `"Reset"` button verified. |
| **Enquiry Forms (Home, Project, Contact)** | Fixed | Shared `src/lib/whatsapp.ts` validates 10-digit Indian numbers, posts to `POST /api/enquiry`, pre-fills `https://wa.me/919881022848` with project + selected flat details, and displays an inline WhatsApp link + copy-message fallback if browser pop-ups are blocked. |
| **Brochure Download (`Anandam-2`)** | Working | Gated lead capture validates phone & triggers download of verified `/brochures/anandam-2-brochure.pdf` plus provides a direct re-download link (projects without PDF hide the brochure card automatically). |
| **Interactive Floor Plans & Building Stack** | Working | Per-flat tabs (`2BHK Type A`, `2BHK Type B`, `3BHK`, `Whole floor`), SVG room hover/tap/keyboard highlighting, zoom/pan/full-screen, indicative 3D tab, touch bottom sheet on stack, and click-through to flat enquiry. |
| **Google Maps & Open in Maps** | Working | Responsive Google Maps embed and `"Open in Google Maps"` external buttons verified for Anandam-1..4 (`LocationSection`) and Akola Booking Desk (`/contact`). |
| **Gallery & Project Lightbox** | Fixed | Added touch drag/swipe navigation alongside keyboard shortcuts (`Escape`, `Left`, `Right`, `+`, `-`) and zoom controls in `ImageLightbox.tsx` matching `GalleryMasonry.tsx`. |
| **Site Updates Filters** | Fixed | Added status filter tabs (`All`, `Ongoing`, `Upcoming`, `Completed`) alongside project tabs and empty-state reset in `UpdatesFeed.tsx`. |
| **MahaRERA Disclosures (`/disclosures`)** | Fixed | Lists all projects with honest `"MahaRERA number to be added"` placeholders, clickable project links, and company disclaimer. |
| **Custom 404 Page (`not-found.tsx`)** | Fixed | Added branded dark-charcoal 404 route (`src/app/not-found.tsx`) with navigation links back to `/`, `/projects`, `/updates`, and `/contact`. |
| **Page Transitions, Back-Nav Scroll & Anchors** | Fixed | Preserves & restores per-route scroll position on browser Back/Forward (`popstate` + `sessionStorage`) cleanly with Lenis; global `scroll-padding-top: 5.75rem` and section `scroll-margin-top: 8.5rem` keep anchors clear of the fixed header + sticky project subnav. |

