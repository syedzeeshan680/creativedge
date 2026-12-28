import Section from '../layout/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Accordion from '../ui/Accordion.jsx'
import Backdrop from '../ui/Backdrop.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import Icon from '../ui/Icon.jsx'
import { SectionLabel, TwoTone, Stars } from '../ui/Kit.jsx'
import { useBookCall } from '../../context/useBookCall.js'
import { brand } from '../../content/site.js'
import { pad } from '../../utils/format.js'
import { anchorId, labelFor, splitTitle } from './blockUtils.js'
import RelatedServices from './RelatedServices.jsx'
import styles from './Blocks.module.css'

const toneCycle = ['ember', 'ocean', 'forest', 'plum', 'night']

/** Label + two-tone title (cols 1–2) and intro (cols 3–4). */
function Head({ block, index, intro = true }) {
  return (
    <div className={`grid-4 ${styles.head}`}>
      <div className={styles.headMain}>
        <SectionLabel index={pad(index)}>{block.label || labelFor(block)}</SectionLabel>
        {block.heading && (
          <Reveal as="h2" effect="mask" id={anchorId(block.heading)}>
            <TwoTone parts={splitTitle(block.heading)} className={`t-title ${styles.title}`} block />
          </Reveal>
        )}
      </div>
      {intro && block.text?.length > 0 && (
        <div className={styles.headAside}>
          {block.text.map((t) => (
            <p key={t} className={styles.intro}>
              {t}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------- blocks */

function Cards({ block, index, tone }) {
  const cols = block.items.length === 4 || block.items.length >= 8 ? 4 : block.items.length === 2 ? 2 : 3
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <ul className={styles.cells} style={{ '--cells': cols }}>
        {block.items.map((item, i) => (
          <Reveal as="li" key={item.title + i} index={i % cols} className={styles.cell}>
            <span className={styles.cellNum}>{pad(i + 1)}</span>
            <h3 className={styles.cellTitle}>{item.title}</h3>
            {item.text && <p className={styles.cellText}>{item.text}</p>}
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Steps({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <ol className={styles.steps}>
        {block.items.map((item, i) => (
          <Reveal as="li" key={item.title + i} className={`grid-4 ${styles.step}`}>
            <span className={styles.stepNum}>{item.num || pad(i + 1)}</span>
            <h3 className={styles.stepTitle}>{item.title}</h3>
            <p className={styles.stepText}>{item.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Stats({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <ul className={styles.stats}>
        {block.stats.map((s, i) => (
          <Reveal as="li" key={s.label} index={i} className={styles.stat}>
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Groups({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <ul className={styles.groups}>
        {block.items.map((g, i) => (
          <Reveal as="li" key={g.title} index={i % 4} className={styles.group}>
            <p className={styles.groupTitle}>
              <span className={styles.square} aria-hidden="true" />
              {g.title}
            </p>
            <ul className={styles.groupList}>
              {g.list.map((t) => (
                <li key={t}>
                  <Icon name="check" size={14} strokeWidth={2.25} />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Tags({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <Reveal as="ul" className={styles.tags}>
        {block.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </Reveal>
    </Section>
  )
}

function Cases({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <ul className={styles.cases}>
        {block.items.map((c, i) => {
          const [name, ...rest] = c.title.split(/\s*[|:]\s*/)
          return (
            <Reveal as="li" key={c.title} className={`grid-4 ${styles.case}`}>
              <div className={styles.caseThumb}>
                <Backdrop tone={toneCycle[i % toneCycle.length]} grain={false} />
                <span className={styles.caseIndex}>{pad(i + 1)}</span>
              </div>
              <div className={styles.caseBody}>
                {c.category && <p className={styles.caseCat}>{c.category}</p>}
                <h3 className={styles.caseTitle}>{name}</h3>
                {rest.length > 0 && <p className={styles.caseSub}>{rest.join(' · ')}</p>}
              </div>
              <p className={styles.caseText}>{c.text}</p>
            </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}

function Quotes({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      <ul className={styles.quotes}>
        {block.items.map((q, i) => (
          <Reveal as="li" key={q.name + i} index={i % 3} className={styles.quote}>
            <Stars />
            {q.title && <p className={styles.quoteTitle}>“{q.title}”</p>}
            <p className={styles.quoteText}>{q.quote}</p>
            <div className={styles.quoteWho}>
              <p className={styles.quoteName}>{q.name}</p>
              {q.role && <p className={styles.quoteRole}>{q.role}</p>}
              {(q.project || q.country) && (
                <p className={styles.quoteMeta}>{[q.project, q.country].filter(Boolean).join(' · ')}</p>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

function Pricing({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} />
      {block.rows.length > 0 && (
        <ul className={styles.priceRows}>
          {block.rows.map((r) => (
            <Reveal as="li" key={r.label} className={`grid-4 ${styles.priceRow}`}>
              <span className={styles.priceLabel}>{r.label}</span>
              <span className={styles.priceValue}>{r.value}</span>
            </Reveal>
          ))}
        </ul>
      )}
      {block.items.length > 0 && (
        <ul className={styles.cells} style={{ '--cells': 3 }}>
          {block.items.map((item, i) => (
            <Reveal as="li" key={item.title} index={i % 3} className={styles.cell}>
              <span className={styles.cellNum}>{pad(i + 1)}</span>
              <h3 className={styles.cellTitle}>{item.title}</h3>
              <p className={styles.cellText}>{item.text}</p>
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  )
}

function Faq({ block, index, tone }) {
  const { open } = useBookCall()
  const items = block.items.map((f) => ({ title: f.q, body: <p className={styles.faqAnswer}>{f.a}</p> }))
  return (
    <Section tone={tone}>
      <div className={`grid-4 ${styles.faq}`}>
        <div className={styles.faqSide}>
          <div className={styles.sticky}>
            <SectionLabel index={pad(index)}>FAQ</SectionLabel>
            <Reveal as="h2" effect="mask" id={anchorId(block.heading)}>
              <TwoTone parts={splitTitle(block.heading)} className={`t-title ${styles.title}`} block />
            </Reveal>
            {block.text?.map((t, k) => (
              <p key={t} className={k === 0 && block.text.length > 1 ? styles.faqLead : styles.intro}>
                {t}
              </p>
            ))}
            <BlockButton label="Talk to the Team" suffix={`/${brand.name}`} variant={tone === 'dark' ? 'accent' : 'dark'} onClick={open} />
          </div>
        </div>
        <Reveal className={styles.faqList}>
          <Accordion items={items} accent />
        </Reveal>
      </div>
    </Section>
  )
}

function Cta({ block }) {
  const { open } = useBookCall()
  return (
    <Section tone="dark" spacing="compact" className={styles.ctaSection}>
      <div className={`grid-4 ${styles.cta}`}>
        <Reveal as="h2" effect="mask" className={styles.ctaTitleWrap} id={anchorId(block.heading)}>
          <TwoTone parts={splitTitle(block.heading)} className={`t-title ${styles.ctaTitle}`} block />
        </Reveal>
        <div className={styles.ctaAside}>
          {block.text?.map((t) => (
            <p key={t} className={styles.intro}>
              {t}
            </p>
          ))}
          <BlockButton label="Let's Talk" suffix={`/${brand.name}`} variant="accent" onClick={open} />
        </div>
      </div>
    </Section>
  )
}

function Text({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} intro={false} />
      <div className={`grid-4 ${styles.textGrid}`}>
        <div className={styles.textBody}>
          {block.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </div>
    </Section>
  )
}

/** A long-form document (legal pages): items [{ title, text: [] }] under one heading. */
function Doc({ block, index, tone }) {
  return (
    <Section tone={tone}>
      <Head block={block} index={index} intro={false} />
      <div className={`grid-4 ${styles.textGrid}`}>
        <div className={`${styles.textBody} ${styles.doc}`}>
          {block.text?.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {block.items.map((part) => (
            <div key={part.title} className={styles.docPart}>
              <h3 className={styles.docTitle}>{part.title}</h3>
              {part.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

/** A grid of links (case studies, articles): items [{ title, text, href }]. */
function Links({ block, index, tone }) {
  return <RelatedServices index={pad(index)} label={block.label || labelFor(block)} heading={splitTitle(block.heading)} items={block.items} tone={tone} />
}

const renderers = { cards: Cards, steps: Steps, stats: Stats, groups: Groups, tags: Tags, cases: Cases, quotes: Quotes, pricing: Pricing, faq: Faq, cta: Cta, text: Text, links: Links, doc: Doc }

/**
 * Renders a page's content blocks in order, alternating light / dark.
 * `start`: how many numbered sections come before these (keeps numbers and light/dark in step).
 */
export default function Blocks({ blocks, start = 0 }) {
  let n = start
  return blocks.map((block, i) => {
    const Block = renderers[block.type]
    if (!Block) return null
    if (block.type !== 'cta') n += 1
    const tone = n % 2 === 0 ? 'dark' : 'light'
    return <Block key={i} block={block} index={n} tone={tone} />
  })
}
