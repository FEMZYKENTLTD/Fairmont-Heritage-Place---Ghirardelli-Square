# QA and delivery status — 13 December 2026

## Passing automated checks

- `npm run build`: strict TypeScript compilation and Vite production bundle.
- `npm run typecheck`: strict type checking.
- `npm run lint`: no errors or warnings.
- `npm run test:dom`: 2 passing DOM functional tests.
- `npm test`: **13 passing real Chromium tests**.
- Browser viewport matrix: **320, 390, 768, 1024, 1440, 1920 px**, each scanning all seven routes for horizontal overflow, semantic heading presence, nonempty/non-script links, successful local image decoding, and axe WCAG 2 A/AA + WCAG 2.1 AA rules. No violations detected by the automated scans, including the open lightbox. This is not a certification of complete WCAG conformance.
- Images tested with external HTTPS requests blocked: every page still loads its own imagery. Intrinsic source sizes, srcset choices and crop positions are explicit. An injected failure verifies the visible error state and successful retry.
- Gallery category filters, previous/next buttons, arrow-key navigation, native dialog opening/closing, Escape, focus restoration.
- Residence filters and URL-backed preview destinations; selected filter persists after reload.
- Mobile menu open, route navigation and Escape-to-close.
- Skip link preserves the current route and focuses main content.
- Official hotel destination, tel link and genuine Google Maps directions URL using verified coordinates.
- Native FAQ disclosure interaction; reduced-motion rendering and welcome-section scroll; missing-route recovery; no runtime page errors in the tested flow.
- **Production subpath smoke check:** GitHub Pages-mode build served with matching preview base; all seven routes and images decoded successfully, with **zero HTTP failures and zero runtime page errors**. Use matching `GITHUB_ACTIONS=true` for both build and preview when testing that subpath.
- Desktop/mobile homepage and mobile gallery screenshots reviewed. Final desktop screenshot reviewed after loading all lazy images.
- Source verification from initial delivery: supplied Maps listing, associated official property page and four official room pages successfully retrieved.

## Issues resolved during this refinement

1. Browser initially lacked NSS libraries. Test configuration now automatically extracts the libraries already bundled in the npm Chromium package.
2. Axe found insufficient contrast in muted labels/body copy. Colors were corrected and rescanned at all six sizes.
3. Remote image dependence removed; genuine associated official photographs now ship with the site as responsive WebP assets.
4. Skip link no longer corrupts hash routing; directions now opens a real route destination rather than merely a listing.
5. Gallery is a keyboard-accessible in-page experience rather than a set of external image links.
6. Image failure no longer silently hides an image or produces a blank gradient; an informative retry panel is shown.
7. Different mobile/desktop photo focal points are defined, with text separated from the architectural hero subject.

## Remaining limitations

- GitHub Pages activation previously returned HTTP 403: the integration cannot enable Pages. A repository owner must enable Settings → Pages → GitHub Actions. No public production URL is claimed.
- Photo rights and brand permissions are not established. Asset provenance is documented in SOURCES.md; commercial publication requires approval. Some source files are only 503px wide and cannot supply true high-resolution desktop detail. No artificial upscaling or generated replacement property images are used.
- Residence photos are visibly identified as representative; exact room assignment, layouts and guaranteed views are not claimed.
- Real-device Safari/Firefox, assistive-technology user testing, OS-level 200% zoom and complete manual WCAG conformance assessment remain outside this Chromium run.
- No backend, booking engine, analytics, contact form, accounts or payment processing. Official-site reservations only.
- Intentionally noindex while unapproved. Hash routes are not individually indexable; sitemap lists only the proposed deployment root.
