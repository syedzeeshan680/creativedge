/**
 * INDUSTRY PAGES (/industries/<slug>): content from cubix.co, one JSON per page
 * in ./pages; ./overview.json holds the /industries index page.
 * `nav.industries` in ../site.js decides which pages exist.
 */
import { nav } from '../site.js'
import { createCollection } from '../collection.js'

export const industries = createCollection('/industries', nav.industries.items, import.meta.glob('./pages/*.json', { import: 'default' }))

/** Loads the /industries index content. */
export const loadIndustriesOverview = () => import('./overview.json').then((m) => m.default)
