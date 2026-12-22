# Ashritha Supermarket

Corporate brand website for **Ashritha Supermarket**, part of **Ashritha Group**. Built as a static, informational Next.js (App Router) site with strict TypeScript, Tailwind CSS v4, Lucide React, responsive self-hosted photography, Vitest unit tests, and Playwright end-to-end + WCAG 2.2 AA accessibility tests.

> This is **not** an e-commerce website. There is no catalogue, pricing, cart, checkout, authentication, backend, database, analytics, or form submission.

---

## Pages

- `/` — Home (hero, brand introduction, 6-department bento showcase, in-store experience, editorial food inspiration, featured demo stores, customer assistance)
- `/departments/` — Six anchored department sections (`#produce`, `#rice-and-pulses`, `#dairy`, `#cooking-essentials`, `#snacks`, `#home-care`) with varied editorial layouts
- `/experience/` — Storytelling page covering atmosphere, customer-first approach, quality and freshness, and everyday kitchen inspiration
- `/stores/` — Client-side store directory with combined search and area filter, live screen-reader result count, single clear reset, and empty state (`Demo Market A` and `Demo Market B`, badged `SAMPLE / DEMO DATA`)
- `/about/` — Brand overview, Ashritha Group association, brand purpose pillars, department overview, and in-store experience summary
- `/contact/` — General assistance and in-store visit help topics (no form; optional verified contact details block renders only when populated in `src/data/stores.ts`)
- `/privacy/` — Informational privacy policy marked **Draft — pending approval**
- `/404.html` — Custom 404 page with links to Home and Stores

---

## Setup & Installation

Requirements: Node.js 20+ (built and tested with Node v22.23.1) and npm.

```bash
npm install
npx playwright install chromium
```

### Environment variable

Set `NEXT_PUBLIC_SITE_URL` at build time to enable canonical URLs and absolute Open Graph URLs. No domain is hardcoded in the repository.

```bash
# Example (replace with your verified production domain)
NEXT_PUBLIC_SITE_URL=https://example.org npm run build
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build static export into `out/` and alias Next.js 16 RSC segment files (`scripts/postbuild-rsc.mjs`) |
| `npm start` | Serve the built `out/` directory locally at `http://127.0.0.1:4173` (`scripts/serve-out.mjs`) |
| `npm run typecheck` | Run `next typegen && tsc --noEmit` |
| `npm run lint` | Run ESLint CLI across the repository |
| `npm test` | Run Vitest unit tests (`src/lib/stores.test.ts`) |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright E2E, responsive overflow, screenshot capture, and axe WCAG 2.2 AA scans against `out/` |
| `npm run optimize-images` | Regenerate all responsive WebP variants (`480w`, `640w`, `960w`, `1280w`, `1600w`) in `public/images/` via `sharp` |

---

## Deployment

`npm run build` outputs a fully static site into `out/` (`output: "export"`, `trailingSlash: true`).

Deploy the contents of `out/` directly to any static host (Netlify, Cloudflare Pages, GitHub Pages, Amazon S3 + CloudFront, Nginx, Apache, etc.). Every route works on direct entry and browser refresh without server-side rendering or Node.js.

---

## Key Decisions Made

1. **Responsive static images (`src/lib/image-loader.ts`):** Because Next.js's built-in image optimizer is unavailable with `output: "export"`, `scripts/optimize-images.mjs` pre-generates WebP variants at `480`, `640`, `960`, `1280`, and `1600` px wide (`80` files across `16` unique photographs). A custom `next/image` loader selects the smallest variant matching or exceeding the requested width so `srcset` stays active.
2. **Static-export RSC prefetch aliasing (`scripts/postbuild-rsc.mjs`):** Next.js 16.5.3 writes static-export segment payloads to `out/<route>/__next.<route>/__PAGE__.txt` while the client router requests `/<route>/__next.<route>.__PAGE__.txt`. The post-build script copies those 7 segment files to their dot-separated sibling filenames so plain static hosts never return 404 console errors during prefetching or navigation.
3. **Self-hosted typography:** `Nunito` (headings) and `DM Sans` (body) are loaded via `next/font/google` and bundled at build time so zero external font requests happen at runtime.
4. **WCAG 2.2 AA colour rules:** Exact design tokens (`--leaf #14583F`, `--cream #FFFAEF`, `--mango #FFBF38`, `--tomato #B63824`, `--ink #192E25`) are enforced in `src/app/globals.css`. Mango is used only with dark `ink` text (`#192E25`) or as a non-text accent on `--leaf`; never as text, icons, focus rings, or meaningful borders on cream. Tomato is never placed on leaf.
5. **Derived neutral tonal surfaces:** `--cream-warm` (`#F5EEDC`), `--leaf-deep` (`#0E402E`), and `--ink-muted` (`#3B5046`) are understated tonal shifts used solely for alternating editorial sections, hover states, and secondary text while maintaining AA+ contrast.
6. **Consistent moderate radius & minimal motion:** A single `--radius: 0.5rem` (8px) token governs buttons, cards, inputs, and image frames. All transitions are subtle (`200–300ms`) and disabled under `prefers-reduced-motion: reduce`.
7. **Honest content & illustrative photography:** All repeated copy lives in `src/data/` (`departments.ts`, `stores.ts`, `navigation.ts`, `content.ts`). Unsupplied factual details (verified contact info, addresses, hours, map links) remain omitted and hidden. See [`CONTENT_REVIEW.md`](./CONTENT_REVIEW.md) and [`IMAGE_CREDITS.md`](./IMAGE_CREDITS.md).
8. **Brand mark:** A minimal geometric leaf SVG (`BrandMark.tsx` and `src/app/icon.svg`) pairs with the Nunito wordmark and serves as the favicon.

---

## Screenshots

### Desktop (1440px)

| Home | Departments | Stores |
| :---: | :---: | :---: |
| ![Home desktop view](./docs/screenshots/home-desktop.png) | ![Departments desktop view](./docs/screenshots/departments-desktop.png) | ![Stores desktop view](./docs/screenshots/stores-desktop.png) |

### Mobile (360px / 390px)

| Home (390px) | Stores (360px) |
| :---: | :---: |
| ![Home mobile view](./docs/screenshots/home-mobile.png) | ![Stores mobile view](./docs/screenshots/stores-mobile.png) |

---

## Project Structure

```text
src/
  app/
    page.tsx               # Home (/)
    departments/page.tsx   # Departments (/departments/)
    experience/page.tsx    # Experience (/experience/)
    stores/page.tsx        # Stores (/stores/)
    about/page.tsx         # About (/about/)
    contact/page.tsx       # Contact (/contact/)
    privacy/page.tsx       # Privacy (/privacy/)
    not-found.tsx          # Custom 404
    globals.css            # Tokens, fluid type scale, focus & reduced motion
    layout.tsx             # Fonts, skip link, Navbar, Footer
    icon.svg               # Favicon
  components/
    layout/                # Navbar, MobileNavigation, Footer, Container, SectionHeading, Breadcrumb, BrandMark
    home/                  # HeroSection, BrandIntroduction, DepartmentShowcase, ExperienceSection, EditorialFeature, FeaturedStores, CustomerAssistance
    departments/           # DepartmentCard, DepartmentGrid, DepartmentFeature
    stores/                # StoreCard, StoreSearch, StoreFilter, EmptySearchState, StoreDirectory
    ui/                    # Button, SectionLabel, ImageWithFallback, CTASection
  data/                    # departments.ts, stores.ts, navigation.ts, content.ts
  lib/                     # image-loader.ts, site.ts, stores.ts, stores.test.ts
scripts/
  optimize-images.mjs      # Pre-generate responsive WebP variants
  postbuild-rsc.mjs        # Alias Next.js 16 static export RSC segment files
  serve-out.mjs            # Zero-dependency static file server for out/
e2e/
  site.spec.ts             # Playwright E2E, responsive overflow, screenshot & axe tests
public/images/             # Local WebP images (80 files: 16 subjects × 5 widths)
docs/screenshots/          # README screenshots
CONTENT_REVIEW.md          # Approved vs draft copy & client supply checklist
IMAGE_CREDITS.md           # Stock photo sources, licences & replacement notes
```
