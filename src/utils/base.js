/**
 * Base path support, so the site also works under a sub-folder
 * (e.g. GitHub Pages at /creativedge/). Vite sets BASE_URL from `base`
 * in vite.config.js; it is '/' for a normal domain, so nothing changes there.
 * Content keeps root paths ('/services/x', '/media/…'); components pass them
 * through withBase() when rendering, and the router strips the base again.
 */
const RAW = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'
/** '' for a root deploy, '/creativedge' for a sub-folder one. */
export const BASE = RAW.replace(/\/+$/, '')

/** Prefix a root-relative path ('/x') with the base; leaves '#x', 'mailto:', 'https://…' alone. */
export function withBase(p) {
  if (!BASE || typeof p !== 'string' || !p.startsWith('/') || p.startsWith('//')) return p
  if (p === BASE || p.startsWith(BASE + '/')) return p
  return BASE + p
}

/** Remove the base from a location pathname, giving the app's own path. */
export function stripBase(pathname) {
  if (!BASE) return pathname
  if (pathname === BASE) return '/'
  return pathname.startsWith(BASE + '/') ? pathname.slice(BASE.length) : pathname
}
