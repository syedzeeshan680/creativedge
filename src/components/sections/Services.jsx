import { services } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import Section from '../layout/Section.jsx'
import Accordion from '../ui/Accordion.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { ArrowLink, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import MediaFrame from '../ui/MediaFrame.jsx'
import Reveal from '../ui/Reveal.jsx'
import Tag from '../ui/Tag.jsx'
import styles from './Services.module.css'

/** "What we create": sticky label, big title, contact card, numbered accordion. */
export default function Services() {
  const { open } = useBookCall()
  const c = services.contactCard

  const items = services.items.map((s) => ({
    title: s.title,
    body: (
      <div className={styles.body}>
        <p className="t-body-lg">{s.text}</p>
        <div className={styles.tags}>
          {s.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div className={styles.actions}>
          <BlockButton label={services.cta.label} suffix={services.cta.suffix} onClick={open} />
          {s.href && <ArrowLink href={s.href}>View service</ArrowLink>}
        </div>
      </div>
    ),
  }))

  return (
    <Section id="services" tone="dark">
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.labelCell}>
          <div className={styles.sticky}>
            <SectionLabel index={services.index}>{services.label}</SectionLabel>
          </div>
        </div>

        <div className={styles.head}>
          <Reveal as="h2" effect="mask">
            <TwoTone parts={services.heading} className="t-title" block />
          </Reveal>
          <TwoTone parts={services.intro} as="p" className={`t-caps ${styles.intro}`} />
        </div>

        <Reveal className={styles.contact} delay={150}>
          <SectionLabel>{c.label}</SectionLabel>
          <TwoTone parts={c.heading} as="p" className="t-h5" />
          <div className={styles.contactCard}>
            <MediaFrame slot={c.media} showLabel={false} />
            <div className={styles.contactBody}>
              <p className={styles.note}>{c.note}</p>
              <ArrowLink onClick={open}>{c.cta}</ArrowLink>
            </div>
          </div>
        </Reveal>

        <Reveal className={styles.list}>
          <Accordion items={items} defaultOpen={0} />
        </Reveal>
      </div>
    </Section>
  )
}
