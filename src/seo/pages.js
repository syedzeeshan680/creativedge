/**
 * SEO input for each kind of page, shared by the app (useSeo) and the build
 * script (scripts/seo.mjs), so a page's tags are the same with or without JS.
 * Pure: no browser or Vite APIs.
 */
import { seo } from '../content/site.js'

const heroOf = (data) => data?.blocks?.find((b) => b.type === 'hero')

/** The page's one-line answer: its meta description, or its hero intro when that is too thin. */
export function summaryOf(data) {
  const hero = heroOf(data)
  const desc = (data?.description || '').trim()
  const intro = hero?.text?.find((t) => t.length > 40)
  return desc.length >= 60 || !intro ? desc || intro || hero?.heading || '' : intro
}

export const homeSeo = () => ({ path: '/', kind: 'home', title: seo.defaultTitle, description: seo.defaultDescription, image: 'default' })

/** An index page (/services, /industries…): lists its pages as an ItemList. */
export const indexSeo = ({ path, title, description, label, items, image }) => ({
  path,
  kind: 'index',
  title,
  description,
  name: label,
  crumbs: [{ label: 'Home', href: '/' }, { label }],
  items,
  image,
})

/**
 * A content page (service, industry, solution, case study, company page).
 * kind: service | industry | solution | caseStudy | company | about | contact
 */
export const contentSeo = ({ path, kind, label, data, crumbs, image, category }) => ({
  path,
  // A page that repeats another page's content points search engines at that page.
  ...(data.canonical ? { canonicalPath: data.canonical } : {}),
  kind,
  title: data.metaTitle || label,
  description: summaryOf(data),
  name: label,
  crumbs,
  blocks: data.blocks,
  image,
  category,
})

/** Company pages that have their own schema.org page type. */
export const companyKind = (slug) => (slug === 'about' ? 'about' : slug === 'contact' ? 'contact' : 'company')
