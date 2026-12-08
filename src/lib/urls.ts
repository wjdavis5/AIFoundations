export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Resolve an internal route or public asset path safely under the configured Astro base path.
 */
export function withBase(path: string): string {
  const cleaned = path.replace(/^\/+/, '');
  if (!cleaned) {
    return `${BASE}/`;
  }
  return `${BASE}/${cleaned}`;
}
