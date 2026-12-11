import type { ImageLoader } from "next/image";

/**
 * Hero photos are pre-made WebP files, served as they are (no /_next/image processing).
 * Phones get the 828px copy saved beside each one (name-828.webp); larger screens the full file.
 */
export const heroLoader: ImageLoader = ({ src, width }) => (width <= 828 ? src.replace(/\.webp$/, "-828.webp") : src);

/** Atmospheric Ink placeholder shown until the photo arrives. */
export const HERO_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc4JyBoZWlnaHQ9JzgnPjxyZWN0IHdpZHRoPSc4JyBoZWlnaHQ9JzgnIGZpbGw9JyMxQTE2MTgnLz48L3N2Zz4=";
