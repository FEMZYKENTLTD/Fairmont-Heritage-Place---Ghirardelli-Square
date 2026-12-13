export const business = {
  name: "Fairmont Heritage Place",
  location: "Ghirardelli Square",
  address: "900 North Point St # D100, San Francisco, CA 94109",
  phone: "+1 415 268 9900",
  maps: "https://maps.app.goo.gl/kvX6trLSkeNs6i2t7",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=37.8056229%2C-122.4227434",
  official:
    "https://www.fairmont.com/en/hotels/san-francisco/fairmont-heritage-place-ghirardelli-square.html",
};
export const imageAssets: Record<
  string,
  {
    file: string;
    width: number;
    height: number;
    alt: string;
    position: string;
    mobilePosition: string;
  }
> = {
  exterior: {
    file: "historic-exterior",
    width: 1415,
    height: 1767,
    alt: "Historic red-brick Mustard Building and Ghirardelli sign at the hotel",
    position: "50% 40%",
    mobilePosition: "50% 30%",
  },
  bedroom: {
    file: "bay-bedroom",
    width: 1415,
    height: 2514,
    alt: "Hotel bedroom with exposed brick and a window overlooking San Francisco Bay",
    position: "50% 62%",
    mobilePosition: "50% 65%",
  },
  terrace: {
    file: "terrace",
    width: 503,
    height: 335,
    alt: "Outdoor terrace with seating and a sculptural fire feature at dusk",
    position: "50% 55%",
    mobilePosition: "50% 50%",
  },
  living: {
    file: "living-room",
    width: 503,
    height: 377,
    alt: "Hotel residence living room with sofa, fireplace and separate bedrooms",
    position: "50% 50%",
    mobilePosition: "50% 50%",
  },
  dining: {
    file: "dining-room",
    width: 503,
    height: 627,
    alt: "Dining table and pendant lighting in a hotel residence",
    position: "50% 58%",
    mobilePosition: "50% 58%",
  },
  waterfront: {
    file: "waterfront",
    width: 503,
    height: 627,
    alt: "Ghirardelli Square and the San Francisco waterfront at blue hour",
    position: "50% 55%",
    mobilePosition: "50% 50%",
  },
};
export const photo = (id: string, width = imageAssets[id]?.width ?? 1415) =>
  `${import.meta.env.BASE_URL}images/${imageAssets[id]?.file ?? imageAssets.exterior.file}-${width}.webp`;
export const photoSet = (id: string) =>
  [
    ...new Set([
      480,
      Math.min(960, imageAssets[id].width),
      imageAssets[id].width,
    ]),
  ]
    .map((width) => `${photo(id, width)} ${width}w`)
    .join(", ");
export const photos = [
  { id: "exterior", label: "Historic character", category: "The place" },
  {
    id: "bedroom",
    label: "A waterfront perspective",
    category: "Residence living",
  },
  { id: "terrace", label: "As evening settles", category: "The place" },
  { id: "living", label: "Room to settle in", category: "Residence living" },
  { id: "dining", label: "At your own table", category: "Residence living" },
  {
    id: "waterfront",
    label: "A sense of San Francisco",
    category: "The place",
  },
].map((p) => ({ ...p, alt: imageAssets[p.id].alt }));
export const residences = [
  {
    name: "One-bedroom residence",
    type: "One bedroom",
    id: "living",
    copy: "A historic retreat overlooking Ghirardelli Square, with a full gourmet kitchen, dining area and separate living room.",
    detail: "King bed · Queen-size sofa bed · Kitchen",
    code: "ap1",
  },
  {
    name: "One-bedroom bay-view residence",
    type: "One bedroom",
    id: "bedroom",
    copy: "Bay views meet the comfort of a private residence, complete with a gourmet kitchen and separate living space.",
    detail: "Bay view · King bed · Kitchen",
    code: "a1c",
  },
  {
    name: "Two-bedroom bay-view residence",
    type: "Two bedrooms",
    id: "dining",
    copy: "A generous waterfront residence with a full kitchen, separate living room and two bathrooms.",
    detail: "Bay view · Two bedrooms · Two bathrooms",
    code: "a2c",
  },
  {
    name: "Three-bedroom residence",
    type: "Three bedrooms",
    id: "dining",
    copy: "Historic red-brick accents, three en-suite bathrooms, and space to gather around your own dining table.",
    detail: "City view · Up to 8 guests · Washer & dryer",
    code: "ap3",
  },
];
