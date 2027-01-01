import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/projects/**/*.{webp,png,jpg,jpeg,avif}',
  { eager: true },
);

/** Resolve a path relative to src/assets/projects (e.g. "assetcare/admin-dashboard.webp"). */
export function projectImage(path: string | undefined): ImageMetadata | undefined {
  if (!path) return undefined;
  const entry = files[`/src/assets/projects/${path}`];
  if (!entry) {
    console.warn(`[images] missing project image: ${path}`);
    return undefined;
  }
  return entry.default;
}
