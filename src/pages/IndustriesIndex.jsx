import { nav } from '../content/site.js'
import { loadIndustriesOverview } from '../content/industries/index.js'
import useLazyContent from '../hooks/useLazyContent.js'
import useSeo from '../seo/useSeo.js'
import { indexSeo, summaryOf } from '../seo/pages.js'
import { pageVisual } from '../content/media.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import Blocks from '../components/service/Blocks.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'
import styles from './Page.module.css'

/** /industries: every industry we serve, then the cubix overview content. */
export default function IndustriesIndex() {
  const data = useLazyContent(loadIndustriesOverview, 'overview')

  useSeo(
    data === undefined
      ? null
      : indexSeo({ path: '/industries', title: data?.metaTitle || 'Industries', description: summaryOf(data), label: 'Industries', items: nav.industries.items, image: 'industries' }),
  )

  if (data === undefined) return <div className={styles.loading} aria-busy="true" />

  const blocks = data?.blocks ?? []
  const [hero, ...rest] = blocks[0]?.type === 'hero' ? blocks : [{ heading: 'Industries We Empower & Support', text: [] }, ...blocks]

  return (
    <>
      <ServiceHero
        kicker="Industries"
        title={hero.heading}
        text={hero.text}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries' }]}
        visual={pageVisual('index', 'industries')}
        topic="Industry solutions"
      />
      <RelatedServices
        index="01"
        label="Industries"
        heading={['Trusted by ', 'Leading Industries']}
        items={nav.industries.items}
        tone="light"
      />
      <Blocks blocks={rest} start={1} />
    </>
  )
}
