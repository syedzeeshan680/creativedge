/**
 * SOLUTION PAGES (/solutions/<slug>): content from cubix.co, one JSON per page
 * in ./pages. cubix.co has no solutions index page; ours is built from the menu.
 * `nav.solutions` in ../site.js decides which pages exist.
 */
import { nav } from '../site.js'
import { createCollection } from '../collection.js'

export const solutions = createCollection('/solutions', nav.solutions.items, import.meta.glob('./pages/*.json', { import: 'default' }))
