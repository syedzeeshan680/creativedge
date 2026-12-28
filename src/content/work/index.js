/**
 * CASE STUDIES (/work): every cubix.co case study, one JSON per page in
 * ./pages/<slug>.json (loaded when opened). ./projects.json lists them in
 * cubix.co order: { title (client), text (one-line summary), href }.
 */
import { createCollection } from '../collection.js'
import projects from './projects.json'

export { workIndex } from '../site.js'

export const caseStudies = createCollection('/work', projects, import.meta.glob('./pages/*.json', { import: 'default' }))

