/**
 * Every route of the site with its SEO input, read the same way the app reads
 * it (menu in src/content/site.js decides which pages exist, page content from
 * the JSON files). Used by scripts/seo.mjs and scripts/visuals.mjs.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const CONTENT = path.join(ROOT, 'src/content')

const site = await import(pathToFileURL(path.join(CONTENT, 'site.js')).href)
const { homeSeo, indexSeo, contentSeo, companyKind } = await import(pathToFileURL(path.join(ROOT, 'src/seo/pages.js')).href)
const { nav, footer, servicesIndex, solutionsIndex, workIndex } = site

const json = (file) => JSON.parse(readFileSync(file, 'utf8'))
const page = (dir, slug) => {
  const file = path.join(CONTENT, dir, 'pages', `${slug}.json`)
  return existsSync(file) ? json(file) : null
}
const lastPart = (href) => href.split('/').filter(Boolean).pop()

/** Service category → backdrop tone (same as categoryTone in src/content/services/index.js). */
function categoryTones() {
  const src = readFileSync(path.join(CONTENT, 'services/index.js'), 'utf8')
  const block = src.slice(src.indexOf('export const categoryTone'))
  return Object.fromEntries([...block.matchAll(/^\s+'?([^':\n]+?)'?:\s*'(\w+)'/gm)].map((m) => [m[1], m[2]]))
}
const TONES = ['ember', 'ocean', 'forest', 'plum', 'night']
const COMPANY_TONES = { Company: 'ember', Resources: 'ocean', Contact: 'night', Legal: 'forest' }

/**
 * [{ path, group, slug, label, tone, seo (input for pageSeo), keywords (for the visual) }]
 * group: home | index | services | industries | solutions | work | company
 */
export function getRoutes() {
  const routes = []
  const add = (r) => routes.push(r)

  add({ path: '/', group: 'home', slug: 'home', label: 'Home', tone: 'ember', seo: homeSeo(), keywords: 'software apps games' })

  /* Services */
  const tones = categoryTones()
  const categories = nav.services.categories
  const allServices = categories.flatMap((c) => [...c.items, ...(c.more ?? [])])
  add({
    path: '/services',
    group: 'index',
    slug: 'services',
    label: 'Services',
    tone: 'ember',
    seo: indexSeo({ path: '/services', title: servicesIndex.metaTitle, description: servicesIndex.text[0], label: 'Services', items: allServices, image: 'services' }),
    keywords: 'software services',
  })
  const seen = new Set()
  for (const cat of categories) {
    const catSlug = lastPart(cat.href)
    const entries = [{ slug: catSlug, label: cat.label, isCategory: true }, ...[...cat.items, ...(cat.more ?? [])].map((i) => ({ slug: lastPart(i.href), label: i.title }))]
    for (const e of entries) {
      if (seen.has(e.slug)) continue
      seen.add(e.slug)
      const data = page('services', e.slug)
      if (!data) continue
      const crumbs = [{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, ...(e.isCategory ? [] : [{ label: cat.label, href: cat.href }]), { label: e.label }]
      const p = `/services/${e.slug}`
      add({
        path: p,
        group: 'services',
        slug: e.slug,
        label: e.label,
        tone: tones[cat.label] ?? 'ember',
        seo: contentSeo({ path: p, kind: 'service', label: e.label, data, crumbs, image: 'services', category: cat.label }),
        keywords: `${e.slug} ${e.label} ${cat.label}`,
      })
    }
  }

  /* Industries, solutions, case studies */
  const collections = [
    { base: '/industries', dir: 'industries', name: 'Industries', kind: 'industry', items: nav.industries.items },
    { base: '/solutions', dir: 'solutions', name: 'Solutions', kind: 'solution', items: nav.solutions.items },
    { base: '/work', dir: 'work', name: 'Work', kind: 'caseStudy', items: json(path.join(CONTENT, 'work/projects.json')) },
  ]
  const overview = json(path.join(CONTENT, 'industries/overview.json'))
  const indexInput = {
    '/industries': { title: overview.metaTitle, description: overview.description },
    '/solutions': { title: solutionsIndex.metaTitle, description: solutionsIndex.text[0] },
    '/work': { title: workIndex.metaTitle, description: workIndex.text[0] },
  }
  for (const c of collections) {
    add({
      path: c.base,
      group: 'index',
      slug: c.dir,
      label: c.name,
      tone: 'night',
      seo: indexSeo({ path: c.base, ...indexInput[c.base], label: c.name, items: c.items, image: c.dir }),
      keywords: c.dir,
    })
    c.items.forEach((item, i) => {
      const slug = lastPart(item.href)
      const data = page(c.dir, slug)
      if (!data) return
      const crumbs = [{ label: 'Home', href: '/' }, { label: c.name, href: c.base }, { label: item.title }]
      add({
        path: item.href,
        group: c.dir,
        slug,
        label: item.title,
        tone: TONES[i % TONES.length],
        seo: contentSeo({ path: item.href, kind: c.kind, label: item.title, data, crumbs, image: c.dir, category: c.name }),
        keywords: `${slug} ${item.title} ${item.text ?? ''} ${data.blocks.find((b) => b.type === 'hero')?.heading ?? ''}`,
      })
    })
  }

  /* Company, resources, contact, legal (same groups as src/content/company/index.js) */
  const groups = [...nav.company, { title: 'Contact', links: [{ label: 'Contact', href: nav.primary.find((i) => i.id === 'contact').href }] }, { title: 'Legal', links: footer.legal }]
  for (const g of groups) {
    for (const l of g.links) {
      const slug = lastPart(l.href)
      const data = page('company', slug)
      if (!data) continue
      add({
        path: l.href,
        group: 'company',
        slug,
        label: l.label,
        tone: COMPANY_TONES[g.title] ?? 'ember',
        seo: contentSeo({ path: l.href, kind: companyKind(slug), label: l.label, data, crumbs: [{ label: 'Home', href: '/' }, { label: l.label }], image: 'company' }),
        keywords: `${slug} ${l.label}`,
      })
    }
  }
  return routes
}

export const listDir = (dir) => (existsSync(dir) ? readdirSync(dir) : [])
