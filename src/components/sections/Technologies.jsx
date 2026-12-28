import { useId, useRef, useState } from 'react'
import { consult, technologies } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import Section from '../layout/Section.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import Icon from '../ui/Icon.jsx'
import { ArrowLink, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import MediaFrame from '../ui/MediaFrame.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './Technologies.module.css'

/** Tech stack in the reference's pricing-card layout, switched by tabs. */
export default function Technologies() {
  const id = useId()
  const { open } = useBookCall()
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])
  const tab = technologies.tabs[active]

  const onKeyDown = (e) => {
    const count = technologies.tabs.length
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + count) % count
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section id="technologies" tone="light" lines={false} container={false} className={styles.section}>
      <div className={styles.lines3} aria-hidden="true">
        <div className="container">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className={`container ${styles.inner}`}>
      <div className={styles.head}>
        <SectionLabel index={technologies.index}>{technologies.label}</SectionLabel>
        <Reveal as="h2" effect="mask">
          <TwoTone parts={technologies.heading} className="t-title" block />
        </Reveal>
        <TwoTone parts={technologies.intro} as="p" className="t-caps" startStrong />
      </div>

      <div className={styles.tabs} role="tablist" aria-label={technologies.label} onKeyDown={onKeyDown}>
        {technologies.tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => (tabRefs.current[i] = el)}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div
        key={active}
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className={styles.cards}
        data-count={tab.groups.length}
        style={{ '--tech-cols': tab.groups.length }}
      >
        {tab.groups.map((g, i) => {
          const featured = tab.groups.length === 1 || i === 1
          return (
            <article key={g.title} className={`${styles.card} ${featured ? styles.featured : ''}`}>
              <div className={styles.cardHead}>
                <div className={styles.cardTitleRow}>
                  <h3 className={styles.cardTitle}>{g.title}</h3>
                  {featured && <span className={styles.badge}>Core</span>}
                </div>
                <p className={styles.count}>
                  {String(g.items.length).padStart(2, '0')}
                  <small>/TOOLS</small>
                </p>
              </div>
              <div className={styles.cardBody}>
                <p className={styles.listLabel}>What we use</p>
                <ul className={styles.list}>
                  {g.items.map((item) => (
                    <li key={item}>
                      <span className={styles.check}>
                        <Icon name="check" size={12} strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <BlockButton label={technologies.cta.label} suffix={technologies.cta.suffix} variant={featured ? 'dark' : 'light'} full onClick={open} />
              </div>
            </article>
          )
        })}
      </div>

      <Reveal className={styles.consult} data-theme="dark">
        <MediaFrame slot={consult.media} showLabel={false} />
        <div className={styles.consultBody}>
          <p className={styles.consultKicker}>{consult.kicker}</p>
          <p className={styles.consultHeading}>
            {consult.heading[0]}
            <br />
            {consult.heading[1]}
          </p>
          <ArrowLink onClick={open}>{consult.cta}</ArrowLink>
        </div>
      </Reveal>
      </div>
    </Section>
  )
}
