/* Helpers shared by the service page components. */
import { brand } from '../../content/site.js'

/** "Our Software Development Process" → ['Our Software ', 'Development Process'] */
export function splitTitle(text = '') {
  const words = text.split(' ')
  if (words.length < 3) return [text]
  const cut = Math.max(1, Math.round(words.length * 0.4))
  return [words.slice(0, cut).join(' ') + ' ', words.slice(cut).join(' ')]
}

/** Short section label from a heading, for the ■ 03 LABEL marker. */
export function labelFor(block) {
  const h = (block.heading || '').toLowerCase()
  const rules = [
    [/frequently|faq|question/, 'FAQ'],
    [/testimonial|client|say|review/, 'Testimonials'],
    [/case|success|result|project|portfolio/, 'Case Studies'],
    [/process|stage|lifecycle|journey|how we|approach|takes to build/, 'Process'],
    [/pricing|cost/, 'Pricing'],
    [/technolog|tech |stack|tools|engines?|platforms?/, 'Technology'],
    [/security|compliance|standards|regulat/, 'Compliance'],
    [/industr/, 'Industries'],
    [/why|choose|trust|stand/, `Why ${brand.name}`],
    [/engagement|model|hire|augmentation|team/, 'Engagement'],
    [/benefit|growth|advantage|impact|business/, 'Benefits'],
    [/challenge|problem/, 'Challenges'],
    [/support|maintenance/, 'Support'],
    [/service|solution|offer|expertise|capabilit/, 'Services'],
  ]
  if (block.type === 'stats') return 'In Numbers'
  const hit = rules.find(([re]) => re.test(h))
  return hit ? hit[1] : 'Overview'
}

/** Stable anchor for a section heading ("Our Process" → "our-process"), so a section can be linked and cited. */
export const anchorId = (text = '') =>
  text
    .toLowerCase()
    .replace(/[’'"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
