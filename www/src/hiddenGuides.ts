/**
 * Guides that are prerendered and reachable by URL, but not linked from the navigation or listed in
 * the sitemap. For features that are not released yet.
 *
 * This module has no imports, so that build scripts can read it outside of Vite.
 */
export const hiddenGuidePages: ReadonlyArray<string> = ['zoom-and-pan', 'panorama'];

/**
 * Routes of the hidden guides, without a locale prefix.
 */
export function getHiddenRoutes(): string[] {
  return hiddenGuidePages.map(slug => `/guide/${slug}/`);
}
