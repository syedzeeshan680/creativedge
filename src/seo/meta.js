/**
 * SEO + GEO core: turns a page's data into its head tags and JSON-LD.
 * Pure functions with no browser or Vite APIs, so the same code runs in the
 * app (useSeo) and at build time (scripts/seo.mjs writes one HTML file per
 * route, so crawlers, social cards and AI engines see the right tags without JS).
 */
import { brand, footer, nav, seo as site } from '../content/site.js'

export const DEFAULT_SITE_URL = 'https://creativedge.digital'

const clean = (t = '') => String(t).replace(/\s+/g, ' ').trim()

/** Trims to ~160 characters at a word boundary (search snippets cut there). */
export function snippet(text, max = 160) {
  const t = clean(text)
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s–—-]+$/, '') + '…'
}

/** A brand suffix left in imported page titles ("… | Cubix", "… - Cubix®"): replaced by the current brand. */
const LEGACY_SUFFIX = /\s*[|–—-]\s*Cubix®?\s*$/i

/** "Foo | Creativedge": every title names the brand once. */
export function withBrand(title) {
  const t = clean(title).replace(LEGACY_SUFFIX, '')
  if (!t) return site.defaultTitle
  return t.toLowerCase().includes(site.siteName.toLowerCase()) ? t : `${t} | ${site.siteName}`
}

const abs = (siteUrl, path) => (/^https?:/.test(path) ? path : siteUrl.replace(/\/+$/, '') + (path.startsWith('/') ? path : '/' + path))

/* ------------------------------------------------------------ JSON-LD */

function organization(siteUrl) {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: site.siteName,
    legalName: site.legalName,
    url: siteUrl + '/',
    logo: abs(siteUrl, site.logo),
    foundingDate: site.foundingDate,
    email: brand.email,
    // Phone, profiles and offices only when filled in (brand, nav.socials, footer.offices in site.js).
    ...(brand.phone ? { telephone: brand.phone } : {}),
    ...(nav.socials.length ? { sameAs: nav.socials.map((s) => s.href) } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', ...(brand.phone ? { telephone: brand.phone } : {}), email: brand.email, availableLanguage: ['English'] }],
    ...(footer.offices.length ? { address: footer.offices.map((o) => ({ '@type': 'PostalAddress', addressLocality: o.city, streetAddress: o.address })) } : {}),
  }
}

function website(siteUrl) {
  return { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl + '/', name: site.siteName, publisher: { '@id': `${siteUrl}/#organization` }, inLanguage: 'en' }
}

function breadcrumbs(siteUrl, crumbs, path) {
  if (crumbs.length < 2) return null
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(siteUrl, c.href ?? path) })),
  }
}

/** FAQ blocks become FAQPage: answer boxes and AI engines quote these directly. */
function faqPage(blocks) {
  const qa = blocks.filter((b) => b.type === 'faq').flatMap((b) => b.items)
  if (!qa.length) return null
  return { '@type': 'FAQPage', mainEntity: qa.map((f) => ({ '@type': 'Question', name: clean(f.q), acceptedAnswer: { '@type': 'Answer', text: clean(f.a) } })) }
}

/** What the page is about, as schema.org sees it. */
function mainEntity({ siteUrl, kind, url, name, description, category, items, blocks }) {
  const provider = { '@id': `${siteUrl}/#organization` }
  switch (kind) {
    case 'service':
    case 'industry':
    case 'solution':
      return {
        '@type': 'Service',
        '@id': `${url}#service`,
        name,
        description,
        url,
        provider,
        areaServed: 'Worldwide',
        serviceType: category || name,
        ...(kind === 'solution' ? { category: 'Software solution' } : kind === 'industry' ? { category: 'Industry solutions' } : {}),
        ...techOffers(blocks),
      }
    case 'caseStudy':
      return { '@type': 'CreativeWork', '@id': `${url}#case-study`, name, headline: description, description, url, creator: provider, genre: 'Case study' }
    case 'index':
      return {
        '@type': 'ItemList',
        name,
        numberOfItems: items.length,
        itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.title, url: abs(siteUrl, it.href) })),
      }
    default:
      return null
  }
}

/** The tech a service page lists, as keywords on the Service. */
function techOffers(blocks = []) {
  const tags = blocks.filter((b) => b.type === 'tags' && /tech|stack|tool|platform|engine/i.test(b.heading || '')).flatMap((b) => b.tags)
  return tags.length ? { keywords: [...new Set(tags)].slice(0, 20).join(', ') } : {}
}

const PAGE_TYPE = { home: 'WebPage', index: 'CollectionPage', about: 'AboutPage', contact: 'ContactPage', notFound: 'WebPage' }

/**
 * Everything the head needs for one page.
 * kind: home | index | service | industry | solution | caseStudy | company | about | contact | notFound
 * crumbs: [{ label, href? }] (last = this page), blocks: page content blocks (for FAQ / tech),
 * items: [{ title, href }] (index pages), image: section name in seo.images,
 * canonicalPath: set when the page duplicates another one (that page's path)
 */
export function pageSeo({ siteUrl = DEFAULT_SITE_URL, path = '/', canonicalPath, title, description, kind = 'company', crumbs = [], blocks = [], items = [], image = 'default', category, name }) {
  const own = canonicalPath ?? path
  const url = abs(siteUrl, own === '/' ? '/' : own.replace(/\/+$/, ''))
  const fullTitle = kind === 'home' ? site.defaultTitle : withBrand(title)
  const desc = snippet(description || site.defaultDescription)
  const img = abs(siteUrl, `/media/og/${site.images[image] ?? site.images.default}.jpg`)
  const pageName = clean(name || title || site.siteName)

  const graph = [
    organization(siteUrl),
    website(siteUrl),
    {
      '@type': PAGE_TYPE[kind] ?? 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: fullTitle,
      description: desc,
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en',
      primaryImageOfPage: { '@type': 'ImageObject', url: img },
    },
    breadcrumbs(siteUrl, crumbs, path),
    mainEntity({ siteUrl, kind, url, name: pageName, description: desc, category, items, blocks }),
    faqPage(blocks),
  ].filter(Boolean)

  return {
    title: fullTitle,
    description: desc,
    canonical: url,
    robots: kind === 'notFound' ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    meta: [
      ['name', 'description', desc],
      ['name', 'robots', kind === 'notFound' ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:type', kind === 'caseStudy' ? 'article' : 'website'],
      ['property', 'og:site_name', site.siteName],
      ['property', 'og:locale', site.locale],
      ['property', 'og:title', fullTitle],
      ['property', 'og:description', desc],
      ['property', 'og:url', url],
      ['property', 'og:image', img],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', pageName],
      ['name', 'twitter:card', 'summary_large_image'],
      ...(site.twitter ? [['name', 'twitter:site', site.twitter]] : []),
      ['name', 'twitter:title', fullTitle],
      ['name', 'twitter:description', desc],
      ['name', 'twitter:image', img],
    ],
    jsonLd: { '@context': 'https://schema.org', '@graph': graph },
  }
}

/* --------------------------------------------------- build-time HTML */

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** JSON for a <script> tag: "</" must not end the script early. */
export const ldJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c')

/** The <head> tags for a page, as HTML (build time). Marked data-seo so useSeo() can take them over. */
export function headHtml(s) {
  return [
    `<title>${esc(s.title)}</title>`,
    ...s.meta.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${esc(value)}" data-seo />`),
    `<link rel="canonical" href="${esc(s.canonical)}" data-seo />`,
    `<script type="application/ld+json" data-seo>${ldJson(s.jsonLd)}</script>`,
  ].join('\n    ')
}

/**
 * Plain HTML of the page's main content for crawlers and AI engines that do not
 * run JavaScript (React replaces it on load): headings, summary, FAQ answers, links.
 */
export function bodyHtml({ title, description, crumbs = [], blocks = [], items = [] }) {
  const out = []
  if (crumbs.length > 1) out.push(`<nav aria-label="Breadcrumb"><ol>${crumbs.map((c) => `<li>${c.href ? `<a href="${esc(c.href)}">${esc(c.label)}</a>` : esc(c.label)}</li>`).join('')}</ol></nav>`)
  out.push(`<h1>${esc(clean(title))}</h1>`)
  if (description) out.push(`<p>${esc(clean(description))}</p>`)
  for (const b of blocks) {
    if (b.type === 'hero') continue
    const parts = []
    if (b.heading) parts.push(`<h2>${esc(clean(b.heading))}</h2>`)
    for (const t of b.text ?? []) parts.push(`<p>${esc(clean(t))}</p>`)
    if (b.type === 'faq') for (const f of b.items) parts.push(`<h3>${esc(clean(f.q))}</h3><p>${esc(clean(f.a))}</p>`)
    else if (b.type === 'stats') parts.push(`<ul>${b.stats.map((s) => `<li>${esc(s.value)} ${esc(s.label)}</li>`).join('')}</ul>`)
    else if (b.type === 'tags') parts.push(`<ul>${b.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`)
    else if (b.type === 'groups') parts.push(...b.items.map((g) => `<h3>${esc(g.title)}</h3><ul>${g.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`))
    else if (b.type === 'doc') parts.push(...b.items.map((p) => `<h3>${esc(p.title)}</h3>${p.text.map((t) => `<p>${esc(t)}</p>`).join('')}`))
    else if (b.type === 'quotes') parts.push(...b.items.map((q) => `<blockquote><p>${esc(clean(q.quote))}</p><cite>${esc(q.name || '')}${q.role ? ', ' + esc(q.role) : ''}</cite></blockquote>`))
    else if (b.items) parts.push(`<ul>${b.items.map((it) => `<li>${it.href ? `<a href="${esc(it.href)}">${esc(it.title)}</a>` : `<strong>${esc(it.title || '')}</strong>`}${it.text ? ' — ' + esc(clean(it.text)) : ''}</li>`).join('')}</ul>`)
    out.push(`<section>${parts.join('')}</section>`)
  }
  if (items.length) out.push(`<ul>${items.map((it) => `<li><a href="${esc(it.href)}">${esc(it.title)}</a>${it.text ? ' — ' + esc(clean(it.text)) : ''}</li>`).join('')}</ul>`)
  return `<main id="main">${out.join('')}</main>`
}
