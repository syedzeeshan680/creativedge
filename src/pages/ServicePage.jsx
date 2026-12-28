import { loadServicePage, relatedPages, categoryPages, serviceCrumbs, servicePages, categoryTone, SERVICES_BASE } from '../content/services/index.js'
import { nav } from '../content/site.js'
import { pageVisual } from '../content/media.js'
import useSeo from '../seo/useSeo.js'
import { contentSeo } from '../seo/pages.js'
import useLazyContent from '../hooks/useLazyContent.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import Blocks from '../components/service/Blocks.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'
import { pad } from '../utils/format.js'
import NotFound from './NotFound.jsx'
import styles from './Page.module.css'

/** One service page: hero + cubix content blocks + related services. */
export default function ServicePage({ slug }) {
  const info = servicePages.get(slug)
  const data = useLazyContent(loadServicePage, slug)
  const crumbs = info && serviceCrumbs(info)
  useSeo(info && data ? contentSeo({ path: `${SERVICES_BASE}/${slug}`, kind: 'service', label: info.label, data, crumbs, image: 'services', category: info.category }) : null)

  if (!info) return <NotFound />
  if (data === undefined) return <div className={styles.loading} aria-busy="true" />
  if (!data) return <NotFound />

  const [hero, ...blocks] = data.blocks[0]?.type === 'hero' ? data.blocks : [{ heading: info.label, text: [] }, ...data.blocks]
  const category = nav.services.categories.find((c) => c.label === info.category)
  const related = info.isCategory ? categoryPages(category).filter((i) => i.href !== `${SERVICES_BASE}/${slug}`) : relatedPages(slug)
  const contentCount = blocks.filter((b) => b.type !== 'cta').length

  return (
    <>
      <ServiceHero
        kicker={info.isCategory ? 'Services' : info.category}
        title={hero.heading || info.label}
        text={hero.text}
        crumbs={crumbs}
        tone={categoryTone[info.category]}
        visual={pageVisual('services', slug)}
        topic={info.label}
        secondary={info.isCategory ? null : { label: `All ${info.category}`, href: category.href }}
      />
      <Blocks blocks={blocks} />
      <RelatedServices
        index={pad(contentCount + 1)}
        label={info.isCategory ? 'In this category' : 'Related Services'}
        heading={info.isCategory ? ['Explore ', info.label] : ['More in ', info.category]}
        items={related}
        more={{ label: 'All Services', href: SERVICES_BASE }}
      />
    </>
  )
}
