"use client";

import Image, { type ImageProps } from "next/image";

/**
 * An editorial WebP photo served as it is (no /_next/image processing). Phones get the 828px
 * copy saved beside it (name-828.webp); larger screens get the full file. Use only for photos
 * that have an -828 copy.
 */
export function EditorialImage({ alt, ...props }: Omit<ImageProps, "loader" | "unoptimized">) {
  return <Image alt={alt} {...props} loader={({ src, width }) => (width <= 828 ? src.replace(/\.webp$/, "-828.webp") : src)} />;
}
