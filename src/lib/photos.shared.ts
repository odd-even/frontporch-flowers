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

/** Bride and bridesmaids lined up, used as the weddings page banner. */
export const WEDDING_BANNER_PHOTO_SRC = "/photos/weddings/img_3428.jpg";

/** Square crop for the sticky request button avatar. */
export const BUTTON_RHODA_PHOTO_SRC = "/photos/rhoda/button-portrait.png";
