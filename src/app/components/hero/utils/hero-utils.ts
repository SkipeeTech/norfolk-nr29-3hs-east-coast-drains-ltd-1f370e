/**
 * Utility functions for Hero components
 */

import { resolveScrapedImageUrl } from "../../../utils/scraped-image-url";

const DECORATIVE_HERO_RE =
  /\.svg(\?|$)|arrow[_-]?button|\/icons\/|galleryloader|placeholder|favicon|site-icon|\/runtime-img\//i;

/**
 * Returns hero image URL when scraped data has a real photo; no Unsplash fallback.
 */
export function getHeroImageSrc(heroImageUrl?: string): string | undefined {
  const resolved = resolveScrapedImageUrl(heroImageUrl, "atf");
  if (!resolved) return undefined;
  if (DECORATIVE_HERO_RE.test(resolved)) return undefined;
  return resolved;
}

/**
 * Calculates typography size with multiplier
 */
export function calculateTypographySize(baseSize: string, multiplier: number): string {
  const match = baseSize.match(/(\d+(?:\.\d+)?)/);
  if (!match) return baseSize;

  const unit = baseSize.replace(match[1], "");
  const calculated = parseFloat(match[1]) * multiplier;

  return `calc(${baseSize} * ${multiplier})`;
}
