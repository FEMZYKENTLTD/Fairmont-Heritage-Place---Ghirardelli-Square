# QA and delivery status — 13 December 2026

## Passed
- `npm run build`: TypeScript compilation and Vite production bundle successful.
- `npm run typecheck`: successful, strict mode.
- `npm run lint`: ESLint successful.
- `npm run test:dom`: 2 tests passed. Verified local business data, actual React rendering, mobile-menu state, route changes, residence filtering (one result for two bedrooms; four for all), gallery/legal navigation, real phone destination and nonempty link targets.
- Associated Maps listing, official property page and four residence destinations retrieved successfully via page retrieval.
- Static review: no backend or credentials; external links use noreferrer, phone uses tel; no dummy form/payment/booking controls; skip link, alt attributes, main landmark, focus states, disclosure FAQs and reduced-motion styles implemented.
- GitHub Pages build subpath verified with `GITHUB_ACTIONS=true npm run build`.

## Attempted but blocked, not passed
- Playwright: 5 browser test cases provided covering seven routes at 390/768/1440 px, horizontal overflow, empty links, axe WCAG A/AA scans, filters, FAQs and mobile navigation.
- Standard browser download blocked by network access restrictions. Npm-distributed Chromium installed but cannot launch: missing `libnspr4.so`. Tests fail before executing assertions. No browser accessibility score, screenshot review or responsive pass is claimed.
- External image render checks unavailable in sandbox; provenance verified, final crops/loading need normal-browser review. No offline imagery guarantee.
- GitHub Pages activation API: HTTP 403, resource not accessible by integration. Owner must enable Pages. No live deployment is claimed.

## Remaining pre-launch checks
Run actual browsers and axe; test keyboard/tab order, zoom to 200%, screen reader labels, reduced-motion mode, small phones (320 px) and iOS/Android; inspect text contrast on actual photographs; validate image load and full-size photo links; verify host deployment and route reloads; confirm licensed image rights and all policies with business. This is not a WCAG conformance certification.

## Limits intentionally retained
Static proposal, no local booking system. Remote photos depend on third-party availability. Proposal SEO is intentionally noindex; hash routes are not independently indexable. Sitemap contains only the deployment root. All reservations and prices are delegated to the official hotel.
