import useSeo from '../seo/useSeo.js'
import { indexSeo } from '../seo/pages.js'
import { pageVisual } from '../content/media.js'
import { caseStudies, workIndex } from '../content/work/index.js'
import ServiceHero from '../components/service/ServiceHero.jsx'
import RelatedServices from '../components/service/RelatedServices.jsx'

/** /work: every case study (cubix.co "Case Studies"). */
export default function WorkIndex() {
  useSeo(indexSeo({ path: caseStudies.base, title: workIndex.metaTitle, description: workIndex.text[0], label: 'Work', items: caseStudies.items, image: 'work' }))

  return (
    <>
      <ServiceHero
        kicker="Work"
        title={workIndex.title}
        text={workIndex.text}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Work' }]}
        tone="plum"
        visual={pageVisual('index', 'work')}
      />
      <RelatedServices index="01" label={workIndex.label} heading={workIndex.heading} items={caseStudies.items} tone="light" />
    </>
  )
}
