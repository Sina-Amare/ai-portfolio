import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes with conflict resolution. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * `sizes` for a screenshot, from the widths it is shown at. A browser blurs small text when it
 * shrinks a picture only slightly, and stays sharp from about 1.5 to 2 times the shown pixels, so
 * this asks for that much. (Measured in Chrome at 100–200% scaling and on phones.)
 */
export function screenSizes(shown: string) {
  return shown.replace(/(\d+)(px|vw)(?=,|$)/g, (_, n, unit) => `${Math.round(n * 1.55)}${unit}`);
}
