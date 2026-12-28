import { faq } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import Section from '../layout/Section.jsx'
import Accordion from '../ui/Accordion.jsx'
import { ArrowLink, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './Faq.module.css'

export default function Faq() {
  const { open } = useBookCall()
  const items = faq.items.map((f) => ({ title: f.q, body: <p className="t-body-lg">{f.a}</p> }))

  return (
    <Section id="faq" tone="light">
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.side}>
          <div className={styles.sticky}>
            <SectionLabel index={faq.index}>{faq.label}</SectionLabel>
            <Reveal as="h2" effect="mask">
              <TwoTone parts={faq.heading} className="t-title" block />
            </Reveal>
            <TwoTone parts={faq.intro} as="p" className="t-caps" startStrong />
            <ArrowLink onClick={open}>{faq.cta}</ArrowLink>
          </div>
        </div>
        <Reveal className={styles.list}>
          <Accordion items={items} accent />
        </Reveal>
      </div>
    </Section>
  )
}
