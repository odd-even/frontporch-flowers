export type PhotoCategory =
  | "bouquets"
  | "gardening"
  | "workshops"
  | "weddings"
  | "general";

export type GalleryFilter = PhotoCategory | "all";

export interface SitePhoto {
  src: string;
  alt: string;
  category: PhotoCategory;
  subcategory: string;
}

export const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "bouquets", label: "Bouquets" },
  { id: "weddings", label: "Weddings" },
  { id: "gardening", label: "Garden" },
  { id: "workshops", label: "Workshops" },
];

/** Full-resolution source for the Meet Rhoda opening card. */
export const MEET_RHODA_PHOTO_SRC = "/photos/rhoda/about.jpg";

/** Bride and bridesmaids lined up, used as the first weddings page banner. */
export const WEDDING_BANNER_PHOTO_SRC = "/photos/weddings/img_3428.jpg";

/** Landscape wedding photos for the weddings page banner, in display order. */
export const WEDDING_BANNER_PHOTO_SRCS = [
  WEDDING_BANNER_PHOTO_SRC,
  "/photos/weddings/img_3320.jpg",
  "/photos/weddings/img_3427.jpg",
  "/photos/weddings/img_3655.jpg",
  "/photos/weddings/img_4073.jpg",
  "/photos/weddings/img_4071.jpg",
  "/photos/weddings/img_0371.jpg",
  "/photos/weddings/img_3853.jpg",
  "/photos/weddings/img_3325.jpg",
  "/photos/weddings/img_4088.jpg",
] as const;

/** Square crop for the sticky request button avatar. */
export const BUTTON_RHODA_PHOTO_SRC = "/photos/rhoda/button-portrait.png";
