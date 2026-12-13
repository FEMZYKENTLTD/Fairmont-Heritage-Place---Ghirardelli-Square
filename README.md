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

React 19, TypeScript, Vite 6, Tailwind CSS 4, Motion and Lucide. Static frontend only: no database, accounts, booking processing, payments, analytics or form submissions. All factual content is local in `src/data.ts` and the page content. Official photographs load remotely from Accor's image host. No API keys or environment secrets are needed.

## Information architecture & customer journey

- Overview: editorial introduction, residence previews, destination story, official reservation destination.
- The residences: four verified residence examples, bedroom filtering, direct official room-detail links.
- The destination: factory heritage, waterfront setting, residence-living features.
- Gallery: six associated official photographs; full-size images open in a new tab.
- Plan your stay: telephone, address, Google Maps, check-in/out, accessible accommodation guidance and FAQs.
- Sources & credits: facts, provenance, unavailable information, image and affiliation limitations.
- Privacy: no data collection forms; explains remote images and external services.

Primary journey: discover the property → explore residence types → verify location/details → continue to the official hotel site. No invented booking widget or availability claims. Hash routing works on static hosting without rewrite rules. A warm ivory/forest-green palette, editorial serif typography, asymmetric compositions and restrained motion give the proposal its own visual language. Mobile navigation uses a disclosure menu; focus outlines, a skip link, semantic headings and reduced-motion support are included.

## Verification

Reviewed 13 December 2026. Only the supplied Google Maps listing and its directly associated Fairmont website were used. See [SOURCES.md](SOURCES.md) for a claim ledger and photography notes.

## Quality assurance

See [QA.md](QA.md). Build, type checking, lint and two DOM functional tests pass. Browser responsive and axe checks are provided but could not execute because this sandbox lacks browser system libraries. Do not interpret DOM tests as visual or WCAG certification.

## Deployment

Repository: https://github.com/FEMZYKENTLTD/Fairmont-Heritage-Place---Ghirardelli-Square

The existing independent business-named repository was used, avoiding duplicate repositories. Work stays on `arena/6b0010ec-fairmont-heritage-place-ghirar`.

GitHub Pages workflow: `.github/workflows/pages.yml`. It builds with the repository subpath when `GITHUB_ACTIONS` is set. Enable **Settings → Pages → Source → GitHub Actions**, then rerun the workflow. Attempting to enable Pages via the available GitHub integration returned HTTP 403; no production deployment URL has been verified. The anticipated URL is `https://femzykentltd.github.io/Fairmont-Heritage-Place---Ghirardelli-Square/` — this is a target, not a claim of a live deployment.

Alternative: import this repository into an existing Netlify account using `netlify.toml` (`npm run build`, publish `dist`). No accounts, subscriptions or paid resources were created. No Vercel capacity was assumed.

## Handover / launch checklist

1. Obtain business approval, brand permission and photography publication rights. Remote linking is not a substitute for licensing.
2. Confirm operating hours, contact details, accommodation policies and accessibility details directly with the hotel.
3. Run full browser tests on a machine with Playwright prerequisites: `npx playwright install --with-deps chromium`, then `npm test`. The sandbox configuration uses an npm-distributed Chromium; for a normal workstation remove the `launchOptions` override in `playwright.config.ts` to use Playwright's default browser.
4. Inspect actual image framing and mobile/desktop layouts in a normal browser. External image access is restricted in the sandbox.
5. Enable Pages and verify deployed assets, routing and outbound destinations.
6. Keep `noindex, nofollow` and robots disallow for the unapproved proposal. An approved production launch should migrate to indexable paths, add per-page canonical/OG metadata and sitemap entries, and remove noindex only after approval. Hash routes cannot have separate indexable sitemap entries.
7. For licensed self-hosted imagery, save optimized images under `public/` and update `photo()` in `src/data.ts`.

No open-source license is asserted for third-party branding or photography.
