import { brand, why } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import { pad } from '../../utils/format.js'
import Section from '../layout/Section.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import Icon from '../ui/Icon.jsx'
import { Dots, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './WhyUs.module.css'

/** Why choose us: staggered numbered cards + sticky orange CTA card. */
export default function WhyUs() {
  const { open } = useBookCall()
  const r = why.readyCard

  return (
    <Section id="why" tone="dark">
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.side}>
          <div className={styles.sticky}>
            <SectionLabel index={why.index}>{why.label}</SectionLabel>
            <Reveal className={styles.ready} effect="scale">
              <TwoTone parts={r.heading} as="h3" className={styles.readyHeading} block />
              <p className={`t-small ${styles.readyText}`}>{r.text}</p>
              <p className={styles.readyListLabel}>{r.listLabel}</p>
              <ul className={styles.readyList}>
                {r.list.map((item) => (
                  <li key={item}>
                    <span className={styles.check}>
                      <Icon name="check" size={12} strokeWidth={2.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <BlockButton label={r.cta} suffix={`/${brand.name}`} full onClick={open} />
            </Reveal>
          </div>
        </div>

        <div className={styles.head}>
          <Reveal as="h2" effect="mask">
            <TwoTone parts={why.heading} className="t-title" block />
          </Reveal>
          <TwoTone parts={why.intro} as="p" className={`t-caps ${styles.intro}`} />
        </div>

        <ol className={styles.cards}>
          {why.reasons.map((reason, i) => (
            <Reveal as="li" key={reason.title} index={i % 3} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.num}>{pad(i + 1)}</span>
                <Dots total={why.reasons.length} filled={i + 1} />
              </div>
              <div className={styles.cardBody}>
                <span className={styles.tag}>{reason.tag}</span>
                <h3 className="t-h4">{reason.title}</h3>
                <p className={`t-small ${styles.cardText}`}>{reason.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
