# Bricksplay Developers — Website

Company-first residential builder website for **Bricksplay Developers** (*"We value your dreams."*) in Akola, Maharashtra.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, and **Framer Motion**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For production:

```bash
npm run lint
npm run build
npm run start
```

---

## Project Content Management (`src/data/projects.json`)

Every project card, `/projects/[slug]` detail page, filter count, footer link, sitemap URL, and enquiry form dropdown is generated automatically from `src/data/projects.json`.

### 1. How to Add a New Project

1. Open `src/data/projects.json`.
2. Duplicate an existing object in the array and give it a unique `slug` (for example, `"anandam-3"`).
3. Fill in `name`, `status` (`"upcoming"`, `"ongoing"`, or `"completed"`), `location`, `type`, `shortHighlight`, `heroImage`, `gallery`, `units`, `specs`, `amenities`, `possessionDate`, `reraNumber`, `progressPercent`, and `updates`.
4. Set `isPlaceholder` to `false`.
5. Rebuild or refresh—the new project immediately appears in:
   - Home page portfolio grid & hero ticker
   - `/projects` filter tabs
   - `/projects/<slug>` detail route
   - `/updates` filter & timeline
   - `/contact` project dropdown & site-visit scheduler
   - Footer portfolio links and `/sitemap.xml`

### 2. How to Change a Project Status (`Upcoming` → `Ongoing` → `Completed`)

In `src/data/projects.json`, locate the project object and update:

- `"status"`: change `"upcoming"` → `"ongoing"` → `"completed"`
- `"progressPercent"`: e.g. `15` → `65` → `100`
- `"updates"`: prepend the latest monthly milestone object to the `updates` array.

### 3. How to Replace `EDIT: add photo` Placeholders with Real Photos

1. Add crisp `.jpg`, `.png`, or `.webp` photos under `public/images/projects/<project-slug>/`.
2. In `src/data/projects.json`, update `"src": null` to `"src": "/images/projects/<project-slug>/your-photo.jpg"` and keep a descriptive `"alt"` string.
3. For Home/About/Gallery images outside `projects.json`, update the `asset` object in:
   - `src/components/home/HeroSection.tsx` (`HERO_SLIDES`)
   - `src/components/home/AboutPreviewSection.tsx`
   - `src/components/home/WhyBrickplaySection.tsx` (`STRENGTHS`)
   - `src/components/home/UpdatesPreviewSection.tsx` (`LATEST_UPDATES`)
   - `src/app/about/page.tsx` (`FOUNDERS` & Hero frame)
   - `src/components/gallery/GalleryMasonry.tsx` (`GALLERY_ITEMS`)

### 4. How to Edit Company Stats, Testimonials & Site Info

- **Office address, phones, email, office hours, MahaRERA note, disclaimer, socials**: edit `src/data/site.json`.
- **Trust Numbers counters** (projects delivered, families settled, years, sq.ft.): edit `TRUST_STATS` in `src/components/home/TrustNumbersSection.tsx`.
- **Testimonials & Video slot**: edit `TESTIMONIALS` in `src/components/home/TestimonialsSection.tsx`.
- **Associates & Partner Banks**: edit `ASSOCIATES` in `src/components/home/AssociatesSection.tsx` and `src/app/about/page.tsx`.
- **English / Marathi (`EN / MR`) Dictionary**: edit `src/data/i18n.ts`.

### 5. Analytics, Meta Pixel & Form Webhook Setup

Copy `.env.example` to `.env.local` and fill in as needed:

- `NEXT_PUBLIC_SITE_URL`: Canonical production domain (for sitemap, robots, OG metadata).
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 ID (`G-...`).
- `NEXT_PUBLIC_META_PIXEL_ID`: Meta Pixel ID.
- `GOOGLE_SHEETS_WEBHOOK_URL` or `ENQUIRY_WEBHOOK_URL`: Target webhook used by `POST /api/enquiry` (`src/app/api/enquiry/route.ts`).

### 6. How to Find Every `EDIT:` Placeholder

Run a global search across `src/` for `EDIT:`:

```powershell
Select-String -Path "src\**\*" -Pattern "EDIT:" -SimpleMatch
```

Or in bash/ripgrep:

```bash
rg -n "EDIT:" src/
```
