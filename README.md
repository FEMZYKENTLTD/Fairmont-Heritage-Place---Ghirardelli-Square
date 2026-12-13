# Fairmont Heritage Place — Ghirardelli Square

Independent website proposal by **KERIFEM DIGITAL VENTURES**. Not an official Fairmont website. No client approval or affiliation is claimed.

## Run locally

Requires Node.js 22+ and npm.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
npm run test:dom
npm run build
npm run preview
```

React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion and Lucide. Static frontend only: no database, accounts, booking processing, payments, analytics or form submissions. All factual content is local in `src/data.ts` and the page content. Official property photographs are served locally as responsive WebP files; no external image host is required. No API keys or environment secrets are needed.

## Information architecture & customer journey

- Overview: editorial introduction, residence previews, destination story, official reservation destination.
- The residences: four verified residence examples, bedroom filtering, direct official room-detail links.
- The destination: factory heritage, waterfront setting, residence-living features.
- Gallery: six associated official photographs; an in-page lightbox supports next/previous, arrow keys, Escape, focus trapping and focus restoration.
- Plan your stay: telephone, address, Google Maps, check-in/out, accessible accommodation guidance and FAQs.
- Sources & credits: facts, provenance, unavailable information, image and affiliation limitations.
- Privacy: no data collection forms; explains remote images and external services.

Primary journey: discover the property → explore residence types → verify location/details → continue to the official hotel site. No invented booking widget or availability claims. Hash routing works on static hosting without rewrite rules. A warm ivory/forest-green palette, editorial serif typography, asymmetric compositions and restrained motion give the proposal its own visual language. Mobile navigation uses a disclosure menu; focus outlines, a skip link, semantic headings and reduced-motion support are included.

## Verification

Reviewed 13 December 2026. Only the supplied Google Maps listing and its directly associated Fairmont website were used. See [SOURCES.md](SOURCES.md) for a claim ledger and photography notes.

## Quality assurance

See [QA.md](QA.md). Build, strict type checking, lint, two DOM functional tests and 13 real Chromium tests pass. Seven routes are checked at 320/390/768/1024/1440/1920 px, including loaded local imagery, no horizontal overflow and automated axe WCAG A/AA rules. These automated checks are not a WCAG certification.

## Deployment

Repository: https://github.com/FEMZYKENTLTD/Fairmont-Heritage-Place---Ghirardelli-Square

The existing independent business-named repository was used, avoiding duplicate repositories. Work stays on `arena/6b0010ec-fairmont-heritage-place-ghirar`.

GitHub Pages workflow: `.github/workflows/pages.yml`. It builds with the repository subpath when `GITHUB_ACTIONS` is set. Enable **Settings → Pages → Source → GitHub Actions**, then rerun the workflow. Attempting to enable Pages via the available GitHub integration returned HTTP 403; no production deployment URL has been verified. The anticipated URL is `https://femzykentltd.github.io/Fairmont-Heritage-Place---Ghirardelli-Square/` — this is a target, not a claim of a live deployment.

Alternative: import this repository into an existing Netlify account using `netlify.toml` (`npm run build`, publish `dist`). No accounts, subscriptions or paid resources were created. No Vercel capacity was assumed.

## Handover / launch checklist

1. Obtain business approval, brand permission and photography publication rights. Remote linking is not a substitute for licensing.
2. Confirm operating hours, contact details, accommodation policies and accessibility details directly with the hotel.
3. Run `npm test` for Chromium QA. The Linux configuration automatically extracts the npm-distributed browser’s bundled libraries; no external browser download is needed. On macOS/Windows, install the standard browser with `npx playwright install chromium`. Also review in real Safari/Firefox and on physical devices.
4. Desktop/mobile screenshots and image framing were inspected in Chromium; review device-specific Safari/Firefox behavior and confirm editorial image choices with the business.
5. Enable Pages and verify deployed assets, routing and outbound destinations.
6. Keep `noindex, nofollow` and robots disallow for the unapproved proposal. An approved production launch should migrate to indexable paths, add per-page canonical/OG metadata and sitemap entries, and remove noindex only after approval. Hash routes cannot have separate indexable sitemap entries.
7. Image masters are in `assets/photos/`. Run `npm run images` after replacements to generate responsive WebP variants in `public/images/`. `src/data.ts` defines captions, true source dimensions and desktop/mobile focal positions. Do not upscale low-resolution sources; replace them with licensed high-resolution masters when available.
8. To preview a GitHub-subpath build locally, use `GITHUB_ACTIONS=true npm run build` followed by `GITHUB_ACTIONS=true npm run preview`, then open `/Fairmont-Heritage-Place---Ghirardelli-Square/`. For root hosting use ordinary `npm run build` and `npm run preview`.

## Media and interaction implementation

- `src/Media.tsx`: local responsive image selection, intrinsic dimensions, lazy loading, priority hero loading and an explicit recoverable failure state.
- `src/Gallery.tsx`: native dialog, keyboard controls, category filters, scroll locking and restored trigger focus.
- `scripts/images.mjs`: repeatable Sharp/WebP optimization, without enlargement.
- Residence filters are URL-backed, so card destinations and reloads retain the selected bedroom category.
- Directions links use Google Maps routing with coordinates verified from the supplied listing; the listing itself remains linked in source notes.
- No client data collection or third-party runtime image requests. Netlify security headers are included; GitHub Pages controls its own response headers.

No open-source license is asserted for third-party branding or photography.
