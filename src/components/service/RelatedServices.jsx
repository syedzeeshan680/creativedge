import Section from '../layout/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Icon from '../ui/Icon.jsx'
import { ArrowLink, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import { pad } from '../../utils/format.js'
import styles from './RelatedServices.module.css'
import { withBase } from '../../utils/base.js'

/**
 * Grid of service links: "more in this category" on a service page,
 * or a whole category on the services index.
 * items: [{ title, text, href }]
 */
export default function RelatedServices({ index, label = 'Related Services', heading, items, more, tone = 'dark' }) {
  if (!items.length) return null
  return (
    <Section tone={tone}>
      <div className={`grid-4 ${styles.head}`}>
        <div className={styles.headMain}>
          <SectionLabel index={index}>{label}</SectionLabel>
          <h2>
            <TwoTone parts={heading} className={`t-title ${styles.title}`} block />
          </h2>
        </div>
        {more && (
          <div className={styles.more}>
            <ArrowLink href={more.href}>{more.label}</ArrowLink>
          </div>
        )}
      </div>
      <ul className={styles.list}>
        {items.map((item, i) => (
          <Reveal as="li" key={item.href + item.title} index={i % 4}>
            <a href={withBase(item.href)} className={styles.link}>
              <span className={styles.top}>
                <span className={styles.num}>{pad(i + 1)}</span>
                <Icon name="arrowUpRight" size={18} />
              </span>
              <span className={styles.name}>{item.title}</span>
              {item.text && <span className={styles.text}>{item.text}</span>}
            </a>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
