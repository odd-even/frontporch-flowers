import "server-only";

import fs from "fs";
import path from "path";
import type { PhotoCategory, SitePhoto } from "./photos.shared";
import {
  BUTTON_RHODA_PHOTO_SRC,
  MEET_RHODA_PHOTO_SRC,
  WEDDING_BANNER_PHOTO_SRC,
  WEDDING_BANNER_PHOTO_SRCS,
} from "./photos.shared";

const FOLDER_CATEGORY: Record<string, PhotoCategory> = {
  boquets: "bouquets",
  bouquets: "bouquets",
  gardening: "gardening",
  rhoda: "gardening",
  weddings: "weddings",
  hero: "general",
  "hydrangia workshop": "workshops",
  "wreath workshop": "workshops",
  "bouquet workshop": "workshops",
  "pumpkin workshop": "workshops",
};

const ALT_BY_CATEGORY: Record<PhotoCategory, string> = {
  bouquets: "Wild whimsical bouquet by Front Porch Flowers",
  gardening: "Backyard garden flowers at Front Porch Flowers",
  workshops: "Flower workshop at Front Porch Flowers",
  weddings: "Wedding florals by Front Porch Flowers",
  general: "Front Porch Flowers",
};

const WEDDING_ALT_BY_FILE: Record<string, string> = {
  "img_0146.jpg": "Close-up of a garden wedding bouquet with lisianthus and delphinium",
  "img_0210.jpg": "Mixed wedding bouquet in a glass vase on a porch rail",
  "img_0360.jpg": "Wedding arrangement in a white pedestal vase",
  "img_0361.jpg": "Garden-style wedding flowers in a white vase",
  "img_0371.jpg": "Overflowing mixed wedding arrangement with greenery",
  "img_3320.jpg": "Bridal and bridesmaid bouquets lined along a porch railing",
  "img_3325.jpg": "Close-up of wedding flowers with cream, peach, and blue blooms",
  "img_3427.jpg": "Bride and bridesmaids holding Front Porch Flowers bouquets",
  "img_3428.jpg": "Bridal party holding wildflower wedding bouquets",
  "img_3655.jpg": "Bride and groom holding a mixed wedding bouquet",
  "img_3853.jpg": "Mixed wedding bouquet resting on a porch bench",
  "img_3854.jpg": "Wedding bouquet close-up with lisianthus, delphinium, and eucalyptus",
  "img_3855.jpg": "Garden wedding bouquet with mixed seasonal blooms",
  "img_4071.jpg": "Wedding flowers overflowing a wooden crate",
  "img_4072.jpg": "Crate arrangement of mixed wedding flowers",
  "img_4073.jpg": "Wedding crate arrangement with ceremony chairs behind",
  "img_4087.jpg": "Close-up of wedding florals with zinnias and hydrangea",
  "img_4088.jpg": "Close-up of hydrangea, scabiosa, and mixed wedding blooms",
  "img_4090.jpg": "Vertical view of wedding flowers with trailing greenery",
  "img_4091.jpg": "Stacked wooden crates overflowing with wedding flowers",
};

const WEDDING_PHOTO_ORDER = [
  "img_3427.jpg",
  "img_3320.jpg",
  "img_0210.jpg",
  "img_0146.jpg",
  "img_4071.jpg",
  "img_3655.jpg",
  "img_3428.jpg",
  "img_0371.jpg",
  "img_4091.jpg",
  "img_3325.jpg",
  "img_3854.jpg",
  "img_0360.jpg",
  "img_4073.jpg",
  "img_3853.jpg",
  "img_4087.jpg",
  "img_0361.jpg",
  "img_4072.jpg",
  "img_3855.jpg",
  "img_4088.jpg",
  "img_4090.jpg",
] as const;

const IMAGE_EXT = /\.(jpe?g|png|webp)$/i;

function encodeSrc(relativePath: string): string {
  return `/photos/${relativePath.split("/").map(encodeURIComponent).join("/")}`;
}

function altForPhoto(relativePath: string, category: PhotoCategory): string {
  const folder = relativePath.includes("/")
    ? relativePath.split("/")[0]
    : "general";

  if (folder === "hydrangia workshop") {
    return "Hydrangea wreath workshop at Front Porch Flowers";
  }
  if (folder === "wreath workshop") {
    return "Wreath making workshop at Front Porch Flowers";
  }
  if (folder === "bouquet workshop") {
    return "Pick and arrange bouquet workshop at Front Porch Flowers";
  }
  if (folder === "pumpkin workshop") {
    return "Dried floral pumpkin arrangement workshop at Front Porch Flowers";
  }
  if (folder === "rhoda") {
    const filename = relativePath.split("/").pop() || "";
    if (filename === "about.jpg") {
      return "Rhoda gathering flowers beside the greenhouse at Front Porch Flowers";
    }
    return "Rhoda of Front Porch Flowers";
  }
  if (folder === "hero") {
    return "Front Porch Flowers greenhouse and garden in Woodstock, NB";
  }
  if (relativePath.endsWith("gardening/pick-your-own.jpg")) {
    return "Picking zinnias at pick-your-own in the Front Porch Flowers garden";
  }
  if (relativePath.endsWith("gardening/pick-your-own-cutting.jpg")) {
    return "Cutting zinnias in the Front Porch Flowers garden";
  }
  if (folder === "weddings") {
    const filename = relativePath.split("/").pop() || "";
    return WEDDING_ALT_BY_FILE[filename] || ALT_BY_CATEGORY.weddings;
  }

  return ALT_BY_CATEGORY[category];
}

let allPhotosCache: SitePhoto[] | null = null;

export function getAllPhotos(): SitePhoto[] {
  if (allPhotosCache) return allPhotosCache;

  const photosDir = path.join(process.cwd(), "public/photos");
  if (!fs.existsSync(photosDir)) return [];

  const photos: SitePhoto[] = [];

  function walk(dir: string, relativeBase = "") {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;

      const relativePath = relativeBase
        ? `${relativeBase}/${entry.name}`
        : entry.name;

      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), relativePath);
        continue;
      }

      if (!IMAGE_EXT.test(entry.name)) continue;

      const topFolder = relativeBase.split("/")[0] || "";
      const category = topFolder
        ? FOLDER_CATEGORY[topFolder] || "general"
        : "general";

      photos.push({
        src: encodeSrc(relativePath),
        alt: altForPhoto(relativePath, category),
        category,
        subcategory: topFolder || "general",
      });
    }
  }

  walk(photosDir);
  allPhotosCache = photos;
  return photos;
}

export function getPhotosByCategory(category: PhotoCategory): SitePhoto[] {
  return getAllPhotos().filter((photo) => photo.category === category);
}

function bouquetPhotoKey(src: string): string {
  return src.replace(/-1(?=\.[^.]+$)/, "");
}

/** Facebook export pairs: `..._n.jpg` and `..._n-1.jpg` are near-duplicates. */
function galleryDedupeKey(src: string): string {
  if (/_n-1\.[^.]+$/.test(src)) {
    return bouquetPhotoKey(src);
  }
  return src;
}

/** Banner crops and other near-duplicates — keep out of the public gallery. */
const EXCLUDED_FROM_GALLERY = new Set([
  "/photos/boquets/hero-evi3.webp",
  "/photos/boquets/hero-evi4.webp",
  "/photos/boquets/hero-evi4.jpg",
  "/photos/boquets/hero-evi5.webp",
  "/photos/boquets/hero-img-4252.jpg",
  "/photos/boquets/hero-img-4252.webp",
  "/photos/boquets/hero-IMG_4193.jpg",
  "/photos/boquets/hero-IMG_4193.webp",
  "/photos/boquets/bucket-img-3993.jpg",
  "/photos/706d1a0e22bfb79deb54ddb65fb3f1a4.jpg",
  "/photos/hero/banner.jpg",
]);

/** Featured first in the homepage scroll and gallery grid. */
const GALLERY_PINNED_SRCS = [
  "/photos/gardening/pick-your-own.jpg",
] as const;

function photoMtimeMs(src: string): number {
  const relative = decodeURIComponent(src.replace(/^\/photos\//, ""));
  const filePath = path.join(process.cwd(), "public/photos", relative);
  try {
    return fs.statSync(filePath).mtimeMs;
  } catch {
    return 0;
  }
}

function pinPhotosFirst(photos: SitePhoto[], pinnedSrcs: readonly string[]): SitePhoto[] {
  const pinned: SitePhoto[] = [];
  const rest: SitePhoto[] = [];
  const pinSet = new Set(pinnedSrcs);

  for (const src of pinnedSrcs) {
    const match = photos.find((photo) => photo.src === src);
    if (match) pinned.push(match);
  }

  for (const photo of photos) {
    if (!pinSet.has(photo.src)) rest.push(photo);
  }

  return [...pinned, ...rest];
}

export function getGalleryPhotos(): SitePhoto[] {
  const all = getAllPhotos().filter((photo) => !EXCLUDED_FROM_GALLERY.has(photo.src));
  const byKey = new Map<string, SitePhoto>();

  for (const photo of all) {
    const key = galleryDedupeKey(photo.src);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, photo);
      continue;
    }
    // Prefer the non `-1` export when both exist.
    if (/_n-1\.[^.]+$/.test(existing.src) && !/_n-1\.[^.]+$/.test(photo.src)) {
      byKey.set(key, photo);
    }
  }

  const kept = new Set([...byKey.values()].map((photo) => photo.src));
  const deduped = all
    .filter((photo) => kept.has(photo.src))
    .sort((a, b) => photoMtimeMs(b.src) - photoMtimeMs(a.src));

  return pinPhotosFirst(deduped, GALLERY_PINNED_SRCS);
}

export function getDistinctBouquetPhotoSrcs(count: number): string[] {
  const photos = getPhotosByCategory("bouquets");
  const seen = new Set<string>();
  const result: string[] = [];

  for (const photo of photos) {
    const key = bouquetPhotoKey(photo.src);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(photo.src);
    if (result.length >= count) break;
  }

  return result;
}

export function getPhotoAt(index: number, category?: PhotoCategory): SitePhoto | undefined {
  const pool = category ? getPhotosByCategory(category) : getAllPhotos();
  return pool[index % pool.length];
}

const HERO_PHOTO_SRCS = [
  "/photos/hero/banner.jpg",
  WEDDING_BANNER_PHOTO_SRC,
  "/photos/gardening/pick-your-own-cutting.jpg",
  "/photos/boquets/hero-evi4.webp",
  "/photos/boquets/hero-img-4252.webp",
  "/photos/boquets/hero-IMG_4193.webp",
] as const;

const HERO_PHOTO_SRC = HERO_PHOTO_SRCS[0];

const PICK_YOUR_OWN_PHOTO_SRC = "/photos/gardening/pick-your-own.jpg";

/** Flanks the Meet Rhoda card in the about scroll strip. */
const ABOUT_STRIP_LEFT_RHODA_SRC =
  "/photos/rhoda/619307978_122119506213020895_8144851958459755963_n.jpg";
const ABOUT_STRIP_SEED_PACKET_SRC =
  "/photos/gardening/617960987_122119491603020895_7089043428993150415_n.jpg";
const ABOUT_STRIP_RIGHT_GREENHOUSE_SRC = PICK_YOUR_OWN_PHOTO_SRC;

/** Omit from the Meet Rhoda scroll — duplicate seed packs, featured portraits, etc. */
const EXCLUDED_FROM_ABOUT_STRIP = new Set([
  "/photos/gardening/619252661_122119491681020895_5001416612745842382_n.jpg",
  "/photos/gardening/684852749_122131780233020895_5762345005324446283_n.jpg",
  "/photos/gardening/699491262_122132749023020895_4185938830171669844_n.jpg",
  "/photos/706d1a0e22bfb79deb54ddb65fb3f1a4.jpg",
  MEET_RHODA_PHOTO_SRC,
  BUTTON_RHODA_PHOTO_SRC,
]);

function heroPhotoFallback(src: string): SitePhoto {
  return {
    src,
    alt: "Wild whimsical bouquet by Front Porch Flowers",
    category: "general",
    subcategory: "general",
  };
}

export function getHeroPhotos(): SitePhoto[] {
  const bySrc = new Map(getAllPhotos().map((photo) => [photo.src, photo]));
  return HERO_PHOTO_SRCS.map(
    (src) => bySrc.get(src) || heroPhotoFallback(src)
  );
}

export function getHeroPhoto(): SitePhoto {
  return getHeroPhotos()[0] || heroPhotoFallback(HERO_PHOTO_SRC);
}

export function getAboutPhoto(): SitePhoto {
  return (
    getRhodaPhotos()[0] ||
    getPhotosByCategory("gardening")[0] ||
    getPhotoAt(0, "bouquets") ||
    getHeroPhoto()
  );
}

export function getRhodaPhotos(): SitePhoto[] {
  return getAllPhotos()
    .filter((photo) => photo.subcategory === "rhoda")
    .sort((a, b) => a.src.localeCompare(b.src));
}

export function getMeetRhodaPhoto(): SitePhoto {
  return (
    getAllPhotos().find((photo) => photo.src === MEET_RHODA_PHOTO_SRC) ?? {
      src: MEET_RHODA_PHOTO_SRC,
      alt: "Rhoda gathering flowers beside the greenhouse at Front Porch Flowers",
      category: "gardening",
      subcategory: "rhoda",
    }
  );
}

/** Rhoda portraits plus garden photos for the Meet Rhoda scroll strip. */
export function getAboutStripPhotos(): SitePhoto[] {
  const bySrc = new Map(getAllPhotos().map((photo) => [photo.src, photo]));

  const oliveRhoda =
    bySrc.get(ABOUT_STRIP_LEFT_RHODA_SRC) ?? {
      src: ABOUT_STRIP_LEFT_RHODA_SRC,
      alt: "Rhoda working in the garden at Front Porch Flowers",
      category: "gardening" as const,
      subcategory: "rhoda",
    };

  const greenhouse =
    bySrc.get(ABOUT_STRIP_RIGHT_GREENHOUSE_SRC) ?? getPickYourOwnPhoto();

  const seedPacket =
    bySrc.get(ABOUT_STRIP_SEED_PACKET_SRC) ?? {
      src: ABOUT_STRIP_SEED_PACKET_SRC,
      alt: "Flower seed packets from Olive Seed Company",
      category: "gardening" as const,
      subcategory: "gardening",
    };

  const reserved = new Set([
    ...EXCLUDED_FROM_ABOUT_STRIP,
    ABOUT_STRIP_LEFT_RHODA_SRC,
    ABOUT_STRIP_SEED_PACKET_SRC,
    ABOUT_STRIP_RIGHT_GREENHOUSE_SRC,
  ]);

  const pool = getPhotosByCategory("gardening")
    .filter((photo) => !reserved.has(photo.src))
    .sort((a, b) => a.src.localeCompare(b.src));

  const total = pool.length + 3;
  const leftCount = Math.ceil(total / 2);
  const leftFillers = pool.slice(0, leftCount - 2);
  const rightFillers = pool.slice(leftCount - 2);

  return [...leftFillers, seedPacket, oliveRhoda, greenhouse, ...rightFillers];
}

export function getGardenPhoto(): SitePhoto {
  return getPickYourOwnPhoto();
}

export function getPickYourOwnPhoto(): SitePhoto {
  return (
    getAllPhotos().find((photo) => photo.src === PICK_YOUR_OWN_PHOTO_SRC) || {
      src: PICK_YOUR_OWN_PHOTO_SRC,
      alt: "Picking zinnias at pick-your-own in the Front Porch Flowers garden",
      category: "gardening",
      subcategory: "gardening",
    }
  );
}

export function getWorkshopPhotos(): SitePhoto[] {
  return getPhotosByCategory("workshops");
}

/** Wedding photos in a curated order for the weddings page and homepage teaser. */
export function getWeddingBannerPhotos(): SitePhoto[] {
  const bySrc = new Map(getAllPhotos().map((photo) => [photo.src, photo]));
  return WEDDING_BANNER_PHOTO_SRCS.map(
    (src) =>
      bySrc.get(src) ?? {
        src,
        alt: "Wedding florals by Front Porch Flowers",
        category: "weddings" as const,
        subcategory: "weddings",
      }
  );
}

export function getWeddingPhotos(): SitePhoto[] {
  const photos = getPhotosByCategory("weddings");
  const byFile = new Map(
    photos.map((photo) => [decodeURIComponent(photo.src).split("/").pop() || "", photo])
  );

  const ordered: SitePhoto[] = [];
  for (const filename of WEDDING_PHOTO_ORDER) {
    const photo = byFile.get(filename);
    if (photo) {
      ordered.push(photo);
      byFile.delete(filename);
    }
  }

  return [...ordered, ...byFile.values()];
}

function workshopPhotosInFolder(subcategory: string): SitePhoto[] {
  const photos = getAllPhotos()
    .filter((photo) => photo.subcategory === subcategory)
    .sort((a, b) => a.src.localeCompare(b.src));

  // Prefer webp when both jpg and webp exist for the same stem.
  const byStem = new Map<string, SitePhoto>();
  for (const photo of photos) {
    const stem = photo.src.replace(/\.(jpe?g|png|webp)$/i, "");
    const existing = byStem.get(stem);
    if (!existing || photo.src.endsWith(".webp")) {
      byStem.set(stem, photo);
    }
  }
  return Array.from(byStem.values()).sort((a, b) => a.src.localeCompare(b.src));
}

/** Cover + gallery images for the pick-and-arrange bouquet workshop. */
export function getBouquetWorkshopPhotos(): SitePhoto[] {
  return workshopPhotosInFolder("bouquet workshop");
}

/** Cover + gallery images for the dried floral pumpkin workshop. */
export function getPumpkinWorkshopPhotos(): SitePhoto[] {
  return workshopPhotosInFolder("pumpkin workshop");
}

/** Omitted from the winter wreath booking slideshow (1-based slots 4, 6, and 9). */
const EXCLUDED_FROM_WREATH_WORKSHOP = new Set([
  "589025025_122113192131020895_6947044346203922382_n.jpg",
  "590752628_122113192107020895_7718133177270323166_n.jpg",
  "615827668_122118755457020895_6640944669745610152_n.jpg",
]);

/** Photos from the previous evergreen wreath workshop. */
export function getWreathWorkshopPhotos(): SitePhoto[] {
  return workshopPhotosInFolder("wreath workshop").filter((photo) => {
    const filename = decodeURIComponent(photo.src).split("/").pop() || "";
    return !EXCLUDED_FROM_WREATH_WORKSHOP.has(filename);
  });
}

export function getBouquetWorkshopCoverPhoto(): SitePhoto {
  const photos = getBouquetWorkshopPhotos();
  // Prefer the finished vase bouquet as the booking card image
  return (
    photos.find((photo) => photo.src.includes("pick-arrange-1")) ||
    photos[0] ||
    getWorkshopPhotos()[0] ||
    getPickYourOwnPhoto()
  );
}

const INSTAGRAM_ALT_OVERRIDES: Record<string, string> = {
  "/photos/gardening/617960987_122119491603020895_7089043428993150415_n.jpg":
    "Flower seed packets from Olive Seed Company",
  "/photos/706d1a0e22bfb79deb54ddb65fb3f1a4.jpg":
    "Pick-your-own wildflowers in the garden at golden hour",
  "/photos/gardening/718069099_122135379939020895_121722973230796880_n.jpg":
    "Spring garden with broadfork and dandelions",
  "/photos/gardening/684852749_122131780233020895_5762345005324446283_n.jpg":
    "Backyard greenhouse and garden beds at Front Porch Flowers",
  "/photos/gardening/673645159_122131060815020895_5817184588399628538_n.jpg":
    "Seedlings growing in the greenhouse",
  "/photos/gardening/696354920_122132748945020895_5052887044029817087_n.jpg":
    "Young flower seedlings in soil blocks",
  "/photos/gardening/732721084_122137234551020895_5494363713345305957_n.jpg":
    "Honeysuckle blooming on the garden fence",
  "/photos/gardening/734489041_122137234587020895_2543050983266317020_n.jpg":
    "Porch swing tucked among climbing roses",
  "/photos/615466887_122118881559020895_1273262402101944493_n.jpg":
    "Zinnia rows at pick-your-own in the backyard",
};

const INSTAGRAM_FALLBACK_SRCS = [
  "/photos/gardening/617960987_122119491603020895_7089043428993150415_n.jpg",
  "/photos/boquets/547207860_122098033839020895_4924931008274506536_n.jpg",
  "/photos/boquets/548154012_122101069941020895_2761395231491983731_n.jpg",
  "/photos/boquets/549078612_122101069995020895_4047899295859030774_n.jpg",
  "/photos/boquets/557720738_122105077833020895_5943984972730222869_n.jpg",
  "/photos/boquets/729276999_122136899331020895_216954514993060721_n.jpg",
  "/photos/boquets/702847144_122133645861020895_5340008118688049413_n.jpg",
  "/photos/boquets/549421638_122101069953020895_7634103673468493029_n.jpg",
  "/photos/706d1a0e22bfb79deb54ddb65fb3f1a4.jpg",
  "/photos/615466887_122118881559020895_1273262402101944493_n.jpg",
  "/photos/gardening/684852749_122131780233020895_5762345005324446283_n.jpg",
  "/photos/wreath workshop/590752628_122113192107020895_7718133177270323166_n.jpg",
];

export function getInstagramFallbackPhotos(): SitePhoto[] {
  const bySrc = new Map(getAllPhotos().map((photo) => [photo.src, photo]));

  return INSTAGRAM_FALLBACK_SRCS.map((src) => {
    const photo = bySrc.get(src);
    const alt = INSTAGRAM_ALT_OVERRIDES[src] || photo?.alt || "Front Porch Flowers";

    return (
      photo ? { ...photo, alt } : {
        src,
        alt,
        category: "gardening" as const,
        subcategory: "gardening",
      }
    );
  });
}
