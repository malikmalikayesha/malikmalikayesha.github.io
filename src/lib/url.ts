// Prefix internal links with the site's base path, so the site still works
// if it is ever served from a sub-folder (for example a project page).
// Attributes that open a link to another site in a new tab. Empty for own pages, mailto: and #anchors.
export function ext(href: string): { target?: string; rel?: string } {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export function url(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}
