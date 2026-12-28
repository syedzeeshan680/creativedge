import useSeo from '../seo/useSeo.js'
import { indexSeo } from '../seo/pages.js'
import { pageVisual } from '../content/media.js'
import { nav, servicesIndex } from '../content/site.js'
import { categoryPages } from '../content/services/index.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'
import { pad } from '../utils/format.js'

/** /services: every category with its services (cubix "All Services"). */
export default function ServicesIndex() {
  useSeo(
    indexSeo({
      path: '/services',
      title: servicesIndex.metaTitle,
      description: servicesIndex.text[0],
      label: 'Services',
      items: nav.services.categories.flatMap((c) => categoryPages(c)),
      image: 'services',
    }),
  )

  const { categories } = nav.services
  return (
    <>
      <ServiceHero
        kicker="Services"
        title={servicesIndex.title}
        text={servicesIndex.text}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        visual={pageVisual('index', 'services')}
      />
      {categories.map((cat, i) => (
        <RelatedServices
          key={cat.label}
          index={pad(i + 1)}
          label={cat.label}
          heading={['', cat.label]}
          items={categoryPages(cat)}
          more={{ label: `Explore ${cat.label}`, href: cat.href }}
          tone={i % 2 ? 'dark' : 'light'}
        />
      ))}
    </>
  )
}
