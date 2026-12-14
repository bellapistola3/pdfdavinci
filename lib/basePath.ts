/** Empty in the production build. Set to `/pdfdavinci` for the GitHub Pages preview. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${basePath}${path}`;
}
