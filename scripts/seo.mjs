/**
 * SEO build step. Uses the same page data and tag builders as the app
 * (src/seo/meta.js, src/seo/pages.js), so the HTML a crawler gets without JS
 * matches what the app sets in the browser.
 *
 *   node scripts/seo.mjs public   → public/sitemap.xml, robots.txt, llms.txt   (prebuild)
 *   node scripts/seo.mjs dist     → dist/<route>/index.html for every route,   (postbuild)
 *                                   each with its own title, meta, Open Graph,
 *                                   canonical, JSON-LD and readable main content;
 *                                   dist/404.html (noindex)
 *
 * Site URL: VITE_SITE_URL (environment, .env.production or .env), else https://creativedge.digital
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import { ROOT, getRoutes } from './routes.mjs'

const { pageSeo, headHtml, bodyHtml, DEFAULT_SITE_URL } = await import(pathToFileURL(path.join(ROOT, 'src/seo/meta.js')).href)
const { seo, nav, brand } = await import(pathToFileURL(path.join(ROOT, 'src/content/site.js')).href)

function envValue(name) {
  if (process.env[name]) return process.env[name]
  for (const file of ['.env.production.local', '.env.local', '.env.production', '.env']) {
    const p = path.join(ROOT, file)
    if (!existsSync(p)) continue
    const m = readFileSync(p, 'utf8').match(new RegExp(`^\\s*${name}\\s*=\\s*["']?([^"'\\r\\n]*)`, 'm'))
    if (m?.[1]) return m[1]
  }
  return null
}
const SITE_URL = (envValue('VITE_SITE_URL') || DEFAULT_SITE_URL).replace(/\/+$/, '')
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const routes = getRoutes()
const seoOf = (r) => pageSeo({ siteUrl: SITE_URL, ...r.seo })
/** Pages that point at another page as canonical stay reachable but are left out of the sitemap, llms.txt and the duplicate check. */
const indexed = routes.filter((r) => !r.seo.canonicalPath)

/* ---------- checks: every page needs its own title and description ---------- */
function checkUnique() {
  const problems = []
  for (const field of ['title', 'description']) {
    const seen = new Map()
    for (const r of indexed) {
      const v = seoOf(r)[field]
      if (!v) problems.push(`${r.path}: empty ${field}`)
      else if (seen.has(v)) problems.push(`${r.path}: same ${field} as ${seen.get(v)}`)
      else seen.set(v, r.path)
    }
  }
  if (problems.length) {
    console.error(`seo: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`)
    process.exit(1)
  }
}

/* ---------- public/: sitemap, robots, llms.txt ---------- */
const PRIORITY = { home: '1.0', index: '0.9', services: '0.8', solutions: '0.8', industries: '0.8', work: '0.6', company: '0.5' }

function sitemap() {
  const today = new Date().toISOString().slice(0, 10)
  const urls = indexed.map((r) => {
    const s = seoOf(r)
    return `  <url>\n    <loc>${esc(s.canonical)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${PRIORITY[r.group] ?? '0.5'}</priority>\n  </url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

const robots = () => `# ${seo.siteName}: every page may be crawled, including by AI search and answer engines.
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`

/** llms.txt (llmstxt.org): a plain summary of the site and its key pages for AI assistants. */
function llms() {
  const line = (r) => `- [${r.label}](${SITE_URL}${r.path === '/' ? '/' : r.path}): ${seoOf(r).description}`
  const section = (title, group) => [`## ${title}`, '', ...indexed.filter((r) => r.group === group).map(line), ''].join('\n')
  const indexes = routes.filter((r) => r.group === 'index')
  return [
    `# ${seo.siteName}`,
    '',
    `> ${seo.defaultDescription}`,
    '',
    `${seo.legalName ?? seo.siteName} builds custom software, mobile apps, games, AI and blockchain products. Founded ${seo.foundingDate}. Contact: ${brand.email}${brand.phone ? `, ${brand.phone}` : ''}. Every page below has a direct summary, FAQ answers where relevant, and schema.org data.`,
    '',
    '## Overview pages',
    '',
    ...indexes.map(line),
    '',
    section('Services', 'services'),
    section('Industries', 'industries'),
    section('Solutions', 'solutions'),
    section('Case studies', 'work'),
    section('Company', 'company'),
  ].join('\n')
}

/* ---------- dist/: one HTML file per route ---------- */
const SITE_NAV = `<nav aria-label="Site"><ul>${[{ label: 'Home', href: '/' }, ...nav.primary].map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul></nav>`

function render(template, s, body) {
  const head = template
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace('</head>', `  ${headHtml(s)}\n  </head>`)
  // Readable copy for crawlers without JS; visually hidden so it never flashes, React replaces it on load.
  return head.replace('<div id="root"></div>', `<div id="root"><div class="visually-hidden" data-prerender>${SITE_NAV}${body}</div></div>`)
}

function pageBody(r, s) {
  const blocks = r.seo.blocks ?? []
  const hero = blocks.find((b) => b.type === 'hero')
  if (r.group === 'home') {
    const items = [
      ...nav.services.categories.map((c) => ({ title: c.label, href: c.href })),
      ...routes.filter((x) => x.group === 'index').map((x) => ({ title: x.label, href: x.path })),
    ]
    return bodyHtml({ title: s.title, description: s.description, items })
  }
  return bodyHtml({ title: hero?.heading || r.label, description: s.description, crumbs: r.seo.crumbs, blocks, items: r.seo.items ?? [] })
}

function buildDist() {
  const dist = path.join(ROOT, 'dist')
  const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
  if (template.includes('data-prerender')) throw new Error('dist/index.html is already prerendered: run vite build first')
  for (const r of routes) {
    const s = seoOf(r)
    const file = r.path === '/' ? path.join(dist, 'index.html') : path.join(dist, r.path, 'index.html')
    mkdirSync(path.dirname(file), { recursive: true })
    writeFileSync(file, render(template, s, pageBody(r, s)))
  }
  const nf = pageSeo({ siteUrl: SITE_URL, path: '/404', kind: 'notFound', title: 'Page not found', description: `This page does not exist. Find software, app and game development services, industries, solutions and case studies from ${seo.siteName}.` })
  writeFileSync(path.join(dist, '404.html'), render(template, nf, bodyHtml({ title: 'Page not found', description: nf.description, items: routes.filter((x) => x.group === 'index') .map((x) => ({ title: x.label, href: x.path })) })))
  console.log(`seo: prerendered ${routes.length} pages + 404.html for ${SITE_URL}`)
}

/* ---------- run ---------- */
const mode = process.argv[2]
checkUnique()
if (mode === 'public') {
  const pub = path.join(ROOT, 'public')
  writeFileSync(path.join(pub, 'sitemap.xml'), sitemap())
  writeFileSync(path.join(pub, 'robots.txt'), robots())
  writeFileSync(path.join(pub, 'llms.txt'), llms())
  console.log(`seo: sitemap.xml (${indexed.length} urls), robots.txt, llms.txt for ${SITE_URL}`)
} else if (mode === 'dist') {
  buildDist()
} else {
  console.error('usage: node scripts/seo.mjs public|dist')
  process.exit(1)
}
