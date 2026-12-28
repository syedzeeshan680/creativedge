import { brand, studios } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import { pad } from '../../utils/format.js'
import Backdrop from '../ui/Backdrop.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { ArrowLink, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './Studios.module.css'

/** Game / AI / Apps: split panels (content + full-height visual), alternating sides. */
export default function Studios() {
  const { open } = useBookCall()

  return (
    <div id="studios">
      {studios.items.map((s, i) => (
        <section key={s.kicker} className={`${styles.studio} ${i % 2 ? styles.reverse : ''}`} data-theme="dark" aria-label={s.kicker}>
          <div className={styles.content}>
            <div>
              <SectionLabel index={`${studios.index}.${pad(i + 1)}`}>{s.kicker}</SectionLabel>
              <Reveal as="h2" effect="mask" className={`t-h3 ${styles.quote}`}>
                <TwoTone parts={s.heading} startStrong />
              </Reveal>
            </div>

            <div>
              <Reveal as="p" effect="fade" className={`t-body-lg ${styles.text}`}>
                {s.text}
              </Reveal>
              <ul className={styles.list}>
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.actions}>
              <BlockButton label={s.cta} suffix={`/${brand.name}`} href={s.href ?? '#contact'} />
              <ArrowLink onClick={open}>{studios.secondaryCta}</ArrowLink>
            </div>
          </div>

          <div className={styles.visual}>
            <Backdrop slot={s.media} tone={s.tone} />
            <div className={styles.badge}>
              <p>
                <span className={styles.badgeKicker}>{s.kicker}</span>
                <span className={styles.badgeSub}>{s.badge}</span>
              </p>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
