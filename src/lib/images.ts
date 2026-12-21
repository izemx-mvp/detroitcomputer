/**
 * Every photo in src/assets, resized and converted to WebP at build time by vite-imagetools.
 * Look-ups return undefined when a file is missing so callers can fall back to the SVG
 * illustrations.
 */

type UrlMap = Record<string, string>;

function byName(modules: Record<string, unknown>, strip: RegExp): UrlMap {
  const out: UrlMap = {};
  for (const [path, url] of Object.entries(modules)) {
    const name = path.split("/").pop()?.replace(strip, "");
    if (name && typeof url === "string") out[name] = url;
  }
  return out;
}

const largeModules = import.meta.glob("/src/assets/images/*.jpeg", {
  eager: true,
  import: "default",
  query: { w: "1920", format: "webp", quality: "72" },
});
const mediumModules = import.meta.glob("/src/assets/images/*.jpeg", {
  eager: true,
  import: "default",
  query: { w: "960", format: "webp", quality: "72" },
});
const productModules = import.meta.glob("/src/assets/products/*.webp", {
  eager: true,
  import: "default",
  query: { w: "900", format: "webp", quality: "80" },
});
const brandModules = import.meta.glob("/src/assets/brands/*.webp", {
  eager: true,
  import: "default",
  query: { h: "120", format: "webp" },
});

const large = byName(largeModules, /\.jpeg$/);
const medium = byName(mediumModules, /\.jpeg$/);
const productPhotos = byName(productModules, /\.webp$/);
const brandLogos = byName(brandModules, /-logo\.webp$/);

export type PhotoName =
  | "hero-devices"
  | "hero-bg-mobile"
  | "about-store"
  | "b2b-office"
  | "b2b-retail"
  | "b2b-school"
  | "b2b-server-room"
  | "bg-blue-mesh"
  | "delivery-boxes"
  | "services-support"
  | "warehouse";

/** A photo from src/assets/images. `size: "md"` is ~960px wide for cards and tiles. */
export function photo(name: PhotoName, size: "lg" | "md" = "lg"): string {
  return (size === "lg" ? large[name] : medium[name]) ?? "";
}

/** Pixel-square pattern used as a light texture. */
export const pixelPattern: string = large["Gemini_Generated_Image_fd4df7b3d2aa25e0"] ?? "";

export function categoryPhoto(slug: string, size: "lg" | "md" = "md"): string | undefined {
  return (size === "lg" ? large : medium)[`cat-${slug}`];
}

export function productPhoto(slug: string): string | undefined {
  return productPhotos[slug];
}

export function brandLogo(slug: string): string | undefined {
  return brandLogos[slug];
}
