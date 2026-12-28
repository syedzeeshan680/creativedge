/**
 * A family of content pages under one base path (/industries, /solutions):
 * the menu items decide which pages exist; each page's content is one JSON
 * file, downloaded only when that page is opened.
 */
const TONES = ['ember', 'ocean', 'forest', 'plum', 'night']

/**
 * @param {string} base      route prefix, e.g. '/industries'
 * @param {Array} items      menu items: { title, text, href: '<base>/<slug>' }
 * @param {object} loaders   import.meta.glob('./pages/*.json', { import: 'default' })
 */
export function createCollection(base, items, loaders) {
  const slugFromPath = (path) => path.slice(base.length).replace(/^\/+|\/+$/g, '')
  const pages = new Map(items.map((item) => [slugFromPath(item.href), { slug: slugFromPath(item.href), label: item.title, text: item.text, href: item.href }]))
  const slugs = [...pages.keys()]

  return {
    base,
    items,
    pages,
    slugFromPath,
    /** The next `count` pages after this one (wrapping), for "explore more". */
    related: (slug, count = 8) => {
      const at = slugs.indexOf(slug)
      return Array.from({ length: Math.min(count, items.length - 1) }, (_, k) => items[(at + 1 + k) % items.length])
    },
    /** Resolves to the page's content, or null when there is no such page. */
    load: async (slug) => {
      const load = loaders[`./pages/${slug}.json`]
      return load ? load() : null
    },
    /** Backdrop tone: the five tones in turn, so neighbours differ. */
    tone: (slug) => TONES[Math.max(0, slugs.indexOf(slug)) % TONES.length],
  }
}
