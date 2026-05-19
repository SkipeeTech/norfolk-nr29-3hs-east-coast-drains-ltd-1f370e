import { resolveImageUrl } from "./resolveImageUrl";
import type { UnsplashOptimizeTier } from "./optimizeUnsplashUrl";

const DECORATIVE_RE =
  /\.svg(\?|$)|arrow[_-]?button|\/icons\/|galleryloader|placeholder|favicon|site-icon|\/runtime-img\//i;

/** Resolve a scraped CMS image URL, or undefined when missing / decorative / Unsplash. */
export function resolveScrapedImageUrl(
  url: string | undefined,
  tier: UnsplashOptimizeTier = "below"
): string | undefined {
  if (!url?.trim()) return undefined;
  const u = url.trim();
  if (/images\.unsplash\.com/i.test(u)) return undefined;
  if (DECORATIVE_RE.test(u)) return undefined;
  return resolveImageUrl(u, tier);
}
