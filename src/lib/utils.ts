import { twMerge } from "tailwind-merge";

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Like cn, but later Tailwind classes override earlier conflicting ones
 * (e.g. a page passing "max-w-[860px]" to a component that sets "max-w-[1280px]").
 * Used by the main-site components.
 */
export function tw(...classes: (string | undefined | null | false)[]): string {
  return twMerge(cn(...classes));
}
