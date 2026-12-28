import { compliance } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import { pad } from '../../utils/format.js'
import Section from '../layout/Section.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './Compliance.module.css'

/** Security & compliance: header + 4-column grid of standard cells. */
export default function Compliance() {
  const { open } = useBookCall()

  return (
    <Section id="compliance" tone="dark">
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.head}>
          <SectionLabel index={compliance.index}>{compliance.label}</SectionLabel>
          <Reveal as="h2" effect="mask">
            <TwoTone parts={compliance.heading} className="t-title" block />
          </Reveal>
        </div>
        <div className={styles.aside}>
          <TwoTone parts={compliance.intro} as="p" className="t-caps" />
          <BlockButton label={compliance.cta.label} suffix={compliance.cta.suffix} onClick={open} />
        </div>

        <ul className={styles.cells}>
          {compliance.items.map((item, i) => (
            <Reveal as="li" key={item.title} index={i % 4} className={styles.cell}>
              <span className={styles.cellTop}>{pad(i + 1)}</span>
              <h3 className={styles.cellTitle}>{item.title}</h3>
              <p className={`t-small ${styles.cellText}`}>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
