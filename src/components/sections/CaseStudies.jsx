import { nav, work } from '../../content/site.js'
import { pad } from '../../utils/format.js'
import Section from '../layout/Section.jsx'
import Backdrop from '../ui/Backdrop.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { ArrowLink, GridLines, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import styles from './CaseStudies.module.css'

function Panel({ project, index }) {
  return (
    <article className={styles.panel} data-theme="dark" aria-label={project.client}>
      <Backdrop slot={project.media} tone={project.tone} />
      <GridLines />
      <div className={`container ${styles.panelInner}`}>
        <div className={`grid-4 ${styles.metaRow}`}>
          <span className={styles.metaItem}>
            <span className={styles.square} />
            {pad(index + 1)}
          </span>
          <span className={`${styles.metaItem} ${styles.metaClient}`}>
            Client <strong>{project.client}</strong>
          </span>
          <span className={`${styles.metaItem} ${styles.metaCat}`}>
            Category <strong>{project.category}</strong>
          </span>
        </div>

        <div className={`grid-4 ${styles.bottomRow}`}>
          <div className={`${styles.thumbCell} ${styles.desktopOnly}`}>
            <div className={styles.thumb}>
              <Backdrop slot={project.media} tone={project.tone} grain={false} />
              <BlockButton label="View Project" className={styles.thumbCta} href={project.href} />
            </div>
          </div>
          <Reveal className={styles.info}>
            <h3 className={styles.client}>{project.client}</h3>
            <p className={`t-caps ${styles.desc}`}>{project.description}</p>
            <span className={styles.marker} aria-hidden="true" />
          </Reveal>
          <Reveal className={`${styles.tags} t-caps tone-muted`} delay={120}>
            {project.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
            <span className={styles.marker} aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </article>
  )
}

/** Header + stacked full-screen project panels (each sticks, the next slides over). */
export default function CaseStudies() {
  return (
    <>
      <Section id="work" tone="light" className={styles.header}>
        <div className={`grid-4 ${styles.headGrid}`}>
          <div className={styles.headMain}>
            <SectionLabel index={work.index}>{work.label}</SectionLabel>
            <Reveal as="h2" effect="mask">
              <TwoTone parts={work.heading} className="t-title" block />
            </Reveal>
            <TwoTone parts={work.intro} as="p" className="t-caps" />
          </div>
          <div className={styles.headLink}>
            <ArrowLink href={nav.workLink.href} outline>
              {work.linkLabel}
            </ArrowLink>
          </div>
        </div>
      </Section>

      <div>
        {work.projects.map((p, i) => (
          <Panel key={p.client} project={p} index={i} />
        ))}
      </div>
    </>
  )
}
