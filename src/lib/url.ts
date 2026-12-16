// Prefix internal links with the site's base path, so the site still works
// if it is ever served from a sub-folder (for example a project page).
export function url(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
