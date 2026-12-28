/**
 * COMPANY PAGES: About, Process, Careers, Blog, legal pages etc.
 * Content (from cubix.co) is one JSON per page in ./pages/<slug>.json, loaded
 * when the page is opened. The menu decides which pages exist: every link in
 * `nav.company` (../site.js), the footer's legal links, and the contact page.
 * A page's slug is the last part of its path: '/about/process' → 'process'.
 */
import { nav, footer } from '../site.js'

const loaders = import.meta.glob('./pages/*.json', { import: 'default' })

const groups = [
  ...nav.company,
  { title: 'Contact', links: [{ label: 'Contact', href: nav.primary.find((i) => i.id === 'contact').href }] },
  { title: 'Legal', links: footer.legal },
]

/** path → { slug, label, group, siblings } */
export const companyPages = new Map(
  groups.flatMap((g) =>
    g.links.map((l) => [
      l.href,
      {
        slug: l.href.split('/').filter(Boolean).pop(),
        label: l.label,
        group: g.title,
        siblings: g.links.filter((s) => s.href !== l.href).map((s) => ({ title: s.label, href: s.href })),
      },
    ]),
  ),
)

/** Resolves to the page's content, or null when there is no such page. */
export const loadCompanyPage = async (slug) => {
  const load = loaders[`./pages/${slug}.json`]
  return load ? load() : null
}
