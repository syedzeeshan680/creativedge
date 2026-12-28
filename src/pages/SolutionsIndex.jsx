import useSeo from '../seo/useSeo.js'
import { indexSeo } from '../seo/pages.js'
import { pageVisual } from '../content/media.js'
import { solutions } from '../content/solutions/index.js'
import { solutionsIndex } from '../content/site.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'

/** /solutions: every ready-to-customise Cubix solution (cubix.co has no index page). */
export default function SolutionsIndex() {
  useSeo(indexSeo({ path: solutions.base, title: solutionsIndex.metaTitle, description: solutionsIndex.text[0], label: 'Solutions', items: solutions.items, image: 'solutions' }))

  return (
    <>
      <ServiceHero
        kicker="Solutions"
        title={solutionsIndex.title}
        text={solutionsIndex.text}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Solutions' }]}
        tone="night"
        visual={pageVisual('index', 'solutions')}
        topic="Ready-to-launch solutions"
      />
      <RelatedServices index="01" label="Platforms" heading={solutionsIndex.gridHeading} items={solutions.items.filter((s) => !s.group)} tone="light" />
      <RelatedServices
        index="02"
        label={solutionsIndex.verticalLabel}
        heading={solutionsIndex.verticalHeading}
        items={solutions.items.filter((s) => s.group === 'vertical')}
        tone="dark"
      />
    </>
  )
}
