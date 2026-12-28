import { loadCompanyPage } from '../content/company/index.js'
import useLazyContent from '../hooks/useLazyContent.js'
import useSeo from '../seo/useSeo.js'
import { companyKind, contentSeo } from '../seo/pages.js'
import { pageVisual } from '../content/media.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import Blocks from '../components/service/Blocks.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'
import { pad } from '../utils/format.js'
import NotFound from './NotFound.jsx'
import styles from './Page.module.css'

const TONES = { Company: 'ember', Resources: 'ocean', Contact: 'night', Legal: 'forest' }

/**
 * One company page (About, Careers, Blog, Privacy Policy...): hero + content
 * blocks + links to the other pages of its menu group.
 * `page`: { slug, label, group, siblings } from companyPages.
 */
export default function CompanyPage({ page, path }) {
  const data = useLazyContent(loadCompanyPage, page.slug)
  const crumbs = [{ label: 'Home', href: '/' }, { label: page.label }]

  useSeo(data ? contentSeo({ path, kind: companyKind(page.slug), label: page.label, data, crumbs, image: 'company' }) : null)

  if (data === undefined) return <div className={styles.loading} aria-busy="true" />
  if (!data) return <NotFound />

  const [hero, ...blocks] = data.blocks[0]?.type === 'hero' ? data.blocks : [{ heading: page.label, text: [] }, ...data.blocks]
  const contentCount = blocks.filter((b) => b.type !== 'cta').length

  return (
    <>
      <ServiceHero
        kicker={page.group === page.label ? page.label : `${page.group} · ${page.label}`}
        title={hero.heading || page.label}
        text={hero.text}
        crumbs={crumbs}
        tone={TONES[page.group] ?? 'ember'}
        visual={pageVisual('company', page.slug)}
      />
      <Blocks blocks={blocks} />
      {page.siblings.length > 0 && (
        <RelatedServices index={pad(contentCount + 1)} label={page.group} heading={['More from ', page.group]} items={page.siblings} />
      )}
    </>
  )
}
