import useLazyContent from '../hooks/useLazyContent.js'
import useSeo from '../seo/useSeo.js'
import { contentSeo } from '../seo/pages.js'
import { pageVisual } from '../content/media.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import Blocks from '../components/service/Blocks.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'
import { pad } from '../utils/format.js'
import NotFound from './NotFound.jsx'
import styles from './Page.module.css'

/**
 * One page of a collection (an industry, a solution): hero + cubix content
 * blocks + "explore more" links to the rest of the collection.
 * `name` is the collection's plural name, e.g. 'Industries'; `kind` its
 * schema.org kind for SEO: 'industry' | 'solution' | 'caseStudy'.
 */
export default function CollectionPage({ collection, slug, name, kind }) {
  const info = collection.pages.get(slug)
  const data = useLazyContent(collection.load, slug)

  const group = collection.base.slice(1)
  const crumbs = info && [{ label: 'Home', href: '/' }, { label: name, href: collection.base }, { label: info.label }]
  useSeo(info && data ? contentSeo({ path: `${collection.base}/${slug}`, kind, label: info.label, data, crumbs, image: group, category: name }) : null)

  if (!info) return <NotFound />
  if (data === undefined) return <div className={styles.loading} aria-busy="true" />
  if (!data) return <NotFound />

  const [hero, ...blocks] = data.blocks[0]?.type === 'hero' ? data.blocks : [{ heading: info.label, text: [] }, ...data.blocks]
  const contentCount = blocks.filter((b) => b.type !== 'cta').length
  const all = { label: `All ${name}`, href: collection.base }

  return (
    <>
      <ServiceHero
        kicker={`${name} · ${info.label}`}
        title={hero.heading || info.label}
        text={hero.text}
        crumbs={crumbs}
        tone={collection.tone(slug)}
        visual={pageVisual(group, slug)}
        topic={info.label}
        secondary={all}
      />
      <Blocks blocks={blocks} />
      <RelatedServices
        index={pad(contentCount + 1)}
        label={`Other ${name}`}
        heading={['Explore More ', name]}
        items={collection.related(slug)}
        more={all}
      />
    </>
  )
}
