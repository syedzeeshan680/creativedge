import Backdrop from '../ui/Backdrop.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { ArrowLink, GridLines, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import { useBookCall, usePageTopic } from '../../context/useBookCall.js'
import { brand, cro } from '../../content/site.js'
import { splitTitle } from './blockUtils.js'
import styles from './ServiceHero.module.css'
import { withBase } from '../../utils/base.js'

/**
 * Inner-page hero: dark, full-bleed backdrop (the page's topic visual over its
 * tone), breadcrumb, big two-tone title (cols 1–3) and, in col 4, the summary,
 * the primary action (book a consultation), a secondary link and proof cues.
 * crumbs: [{ label, href? }] · visual: image URL (see pageVisual in media.js)
 * topic: what the page is about, sent with any lead started here
 */
export default function ServiceHero({ kicker, title, text = [], crumbs = [], tone = 'ember', secondary, visual, topic }) {
  const { open } = useBookCall()
  usePageTopic(topic)
  return (
    <section className={styles.hero} data-theme="dark">
      <Backdrop tone={tone} zoom="intro" src={visual} className={styles.backdrop} priority />
      <GridLines />
      <div className={`container ${styles.inner}`}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <ol>
            {crumbs.map((c, i) => (
              <li key={c.label}>
                {c.href && i < crumbs.length - 1 ? <a href={withBase(c.href)}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className={`grid-4 ${styles.grid}`}>
          <div className={styles.main}>
            <SectionLabel>{kicker}</SectionLabel>
            <h1>
              <TwoTone parts={splitTitle(title)} className={`t-title ${styles.title}`} block />
            </h1>
          </div>
          <div className={styles.aside}>
            {text.map((t) => (
              <p key={t} className={styles.text}>
                {t}
              </p>
            ))}
            <div className={styles.actions}>
              <BlockButton label={cro.heroCta.label} suffix={cro.heroCta.suffix} variant="accent" onClick={() => open(topic)} />
              {secondary && <ArrowLink href={secondary.href}>{secondary.label}</ArrowLink>}
            </div>
            <ul className={styles.proof} aria-label={`Why ${brand.name}`}>
              {cro.proof.map((p) => (
                <li key={p.label}>
                  <strong>{p.value}</strong>
                  <span>{p.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
