/**
 * SERVICE PAGES: route table + lazy content.
 * Page content (from cubix.co, one JSON per page) lives in ./pages/<slug>.json
 * and is only downloaded when that page is opened.
 * The menu (`nav.services` in ../site.js) decides which pages exist: each
 * category's `items` (featured cards) plus its `more` list (compact links).
 */
import { nav } from '../site.js'

const loaders = import.meta.glob('./pages/*.json', { import: 'default' })

export const SERVICES_BASE = '/services'

/** '/services/android-app-development' → 'android-app-development' */
export const slugFromPath = (path) => path.replace(/^\/services\/?/, '').replace(/\/+$/, '')

/** A category's pages: featured items, then the rest. */
export const categoryPages = (cat) => [...cat.items, ...(cat.more ?? [])]

/** Every service page with its category, in menu order (categories first). */
export const servicePages = (() => {
  const pages = new Map()
  for (const cat of nav.services.categories) {
    const catSlug = slugFromPath(cat.href)
    if (!pages.has(catSlug)) pages.set(catSlug, { slug: catSlug, label: cat.label, category: cat.label, categorySlug: catSlug, isCategory: true })
    for (const item of categoryPages(cat)) {
      const slug = slugFromPath(item.href)
      if (!pages.has(slug)) pages.set(slug, { slug, label: item.title, text: item.text, category: cat.label, categorySlug: catSlug, isCategory: false })
    }
  }
  return pages
})()

/** Up to `count` sibling pages in the same category, starting after this one (for "related services"). */
export const relatedPages = (slug, count = 8) => {
  const page = servicePages.get(slug)
  if (!page) return []
  const cat = nav.services.categories.find((c) => c.label === page.category)
  const all = categoryPages(cat)
  const at = all.findIndex((i) => slugFromPath(i.href) === slug)
  return Array.from({ length: Math.min(count, all.length - 1) }, (_, k) => all[(at + 1 + k) % all.length])
}

/** Loads a page's content; resolves to null when there is no such page. */
export const loadServicePage = async (slug) => {
  const load = loaders[`./pages/${slug}.json`]
  return load ? load() : null
}

/** Backdrop tone per category, so each family of pages has its own colour. */
export const categoryTone = {
  'Software Engineering': 'ember',
  'Application Development': 'ocean',
  'Game Studio': 'plum',
  'AI Solutions': 'night',
  Blockchain: 'forest',
  Cloud: 'ocean',
  eCommerce: 'ember',
  Product: 'plum',
}

/** Home / Services / <category> / <page> (a category page has no category crumb). */
export function serviceCrumbs(info) {
  const category = nav.services.categories.find((c) => c.label === info.category)
  return [
    { label: 'Home', href: '/' },
    { label: 'Services', href: SERVICES_BASE },
    ...(info.isCategory ? [] : [{ label: info.category, href: category.href }]),
    { label: info.label },
  ]
}
