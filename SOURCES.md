# Verified-source ledger

Reviewed 2026-12-13. Sources are restricted to the user-supplied listing and directly associated official information.

## S1 — Supplied Google Maps listing

https://maps.app.goo.gl/kvX6trLSkeNs6i2t7

Resolved successfully using page retrieval. Direct sandbox curl could not access Google; the retrieved listing explicitly described a limited Maps view.

- Business: Fairmont Heritage Place - Ghirardelli Square.
- Category: 5-star hotel. Industry: hospitality.
- Address: 900 North Point St # D100, San Francisco, CA 94109.
- Telephone: (415) 268-9900, international +1 415 268 9900.
- Check-in 4 PM; check-out 11 AM. These are not general operating hours.
- Description: upscale all-suite hotel with views of San Francisco Bay.
- Coordinates: 37.8056229, -122.4227434 (rounded in homepage).
- Links to fairmont.com property website and contains property photographs.
- Dynamic rates and reviews intentionally not copied. Amenity icons can be ambiguous in text extraction; no free parking, breakfast, pool, airport transfer or dining inclusion is promised based on those icons.

## S2 — Official website directly linked by S1

Original associated link: https://www.fairmont.com/ghirardelli-san-francisco/
Resolved: https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square.html

Verifies former Ghirardelli Chocolate factory; all-suite 5-star residences; short and long stays; gourmet kitchens; separate living/dining areas; San Francisco waterfront; nearby Fisherman's Wharf and Alcatraz; mobility/hearing accessible residence options. Rooms listed here are examples, not an exhaustive inventory.

Official room links individually retrieved successfully:

- https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square/rooms/ap1.room.html — one bedroom, king, queen-size sofa bed, Ghirardelli Square view, full kitchen, dining/living spaces.
- https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square/rooms/a1c.room.html — one bedroom, bay view, king, full kitchen, living/dining spaces.
- https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square/rooms/a2c.room.html — two bedrooms, bay view, two bathrooms, kitchen, living/dining spaces.
- https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square/rooms/ap3.room.html — three bedrooms, three en-suite bathrooms, red-brick accents, kitchen, washer/dryer. Main property page lists city view and up to eight people.

## Photography

All asset identifiers are from S2: `HCM_P_2377084`, `26021_acf_717`, `26021_acf_720`, `26021_acf_716`, `26021_acf_707`, `2603_acf_562`, `2603_acf_561`. Remote host: https://m.ahstatic.com/is/image/accorhotels/ . Asset URLs use width/quality transforms of the published originals. No stock substitutes or AI-generated property imagery. Actual image rendering and crops remain to be verified in a browser with external image access. Publication rights and hotlink longevity are not confirmed.

## Not verified / not invented

General operating hours, email address, exact current policies, real-time rates/availability, image rights, business authorization. No fictitious staff, offers, achievements, testimonials, guarantees or price estimates are included. The site is an independent proposal, not an approved client website.

## Refinement: local media provenance and art direction

The earlier remotely hosted image approach has been replaced. Official-page photographs were retrieved through image search restricted to the **associated Fairmont property pages**, visually inspected, and saved as local source masters. Unrelated search results were not used as website assets or factual sources. No new third-party business claims were introduced.

| Local source master     | Official asset identifier  | Visible subject                                            |
| ----------------------- | -------------------------- | ---------------------------------------------------------- |
| `historic-exterior.jpg` | `2603_acf_562`             | Mustard Building, red-brick architecture, Ghirardelli sign |
| `bay-bedroom.jpg`       | `TEMP_ASSET_HCM_P_5364637` | Bedroom, exposed brick, bay-facing window                  |
| `terrace.jpg`           | `2603_acf_565`             | Outdoor seating and sculptural fire feature                |
| `living-room.jpg`       | `26021_acf_706`            | Residence living area and adjoining bedrooms               |
| `dining-room.jpg`       | `TEMP_ASSET_HCM_P_6366992` | Dining table and pendant lighting                          |
| `waterfront.jpg`        | `TEMP_ASSET_HCM_P_5301409` | Ghirardelli waterfront and city skyline at blue hour       |

All six are associated with https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square.html (and its associated residence/heritage content). Official source image URLs follow `https://m.ahstatic.com/is/image/accorhotels/ASSET_ID` with Fairmont’s published image transforms. Originals are kept in `assets/photos/`; responsive WebP derivatives are in `public/images/`. Local serving removes the runtime dependency on external image hosts. Ownership and publication permission remain unconfirmed; these files are not declared public domain or licensed for unrestricted reuse.

Residence cards deliberately say the property photographs are representative and layouts vary. A property photo is not evidence that a specific booked room will have that exact interior. Desktop/mobile focal positions and actual intrinsic dimensions are recorded in `src/data.ts`.

Directions URL is derived solely from coordinates in the supplied listing: `https://www.google.com/maps/dir/?api=1&destination=37.8056229%2C-122.4227434`. This asks Google Maps to calculate the route from the visitor’s chosen starting point; no location permission or geolocation is requested by this website.
