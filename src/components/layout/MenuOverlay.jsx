import { useState } from 'react'
import { brand, nav, work, footer, testimonials } from '../../content/site.js'
import { useDialog } from '../../hooks/useDialog.js'
import { useBookCall } from '../../context/useBookCall.js'
import { pad } from '../../utils/format.js'
import Icon from '../ui/Icon.jsx'
import Backdrop from '../ui/Backdrop.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { ArrowLink, GridLines } from '../ui/Kit.jsx'
import styles from './MenuOverlay.module.css'
import { withBase } from '../../utils/base.js'

const DESKTOP = '(min-width: 1280px)'
const isDesktop = () => window.matchMedia(DESKTOP).matches

/* ------------------------------------------------------------- Panels */

function ServicesPanel({ onNavigate }) {
  const { categories, all } = nav.services
  const [cat, setCat] = useState(0)
  const current = categories[cat]

  return (
    <div className={styles.services}>
      <ul className={styles.cats} role="tablist" aria-label="Service categories">
        {categories.map((c, i) => (
          <li key={c.label}>
            <button
              type="button"
              role="tab"
              aria-selected={i === cat}
              className={`${styles.cat} ${i === cat ? styles.catActive : ''}`}
              onMouseEnter={() => setCat(i)}
              onFocus={() => setCat(i)}
              onClick={() => setCat(i)}
            >
              <span className={styles.square} aria-hidden="true" />
              {c.label}
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.catBody} role="tabpanel" key={current.label}>
        <ul className={styles.cards}>
          {current.items.map((item) => (
            <li key={item.title}>
              <a href={withBase(item.href)} className={styles.card} onClick={onNavigate}>
                <span className={styles.cardTitle}>
                  {item.title}
                  <Icon name="arrowUpRight" size={14} />
                </span>
                <span className={styles.cardText}>{item.text}</span>
              </a>
            </li>
          ))}
        </ul>

        {current.more?.length > 0 && (
          <div className={`${styles.tech} ${styles.more}`}>
            <p className={styles.kicker}>More in {current.label}</p>
            <ul className={styles.moreLinks}>
              {current.more.map((item) => (
                <li key={item.href}>
                  <a href={withBase(item.href)} className={styles.moreLink} onClick={onNavigate}>
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.tech}>
          <p className={styles.kicker}>Technology</p>
          <ul className={styles.chips}>
            {current.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className={styles.actions}>
          <BlockButton label={all.label} suffix={all.suffix} href={all.href} onClick={onNavigate} />
          <ArrowLink href={current.href} onClick={onNavigate}>
            {current.label}
          </ArrowLink>
        </div>
      </div>
    </div>
  )
}

function ListPanel({ data, columns = 3, onNavigate }) {
  return (
    <div className={styles.listPanel}>
      <ul className={styles.list} style={{ '--list-cols': columns }}>
        {data.items.map((item, i) => (
          <li key={item.title}>
            <a href={withBase(item.href)} className={styles.listItem} onClick={onNavigate}>
              <span className={styles.listNum}>{pad(i + 1)}</span>
              <span className={styles.listTitle}>{item.title}</span>
              <span className={styles.listText}>{item.text}</span>
            </a>
          </li>
        ))}
      </ul>
      {data.all && (
        <ArrowLink href={data.all.href} onClick={onNavigate}>
          {data.all.label}
        </ArrowLink>
      )}
    </div>
  )
}

function WorkPanel({ onNavigate }) {
  return (
    <div className={styles.work}>
      <ul className={styles.projects}>
        {work.projects.map((p, i) => (
          <li key={p.client}>
            <a href={withBase(p.href ?? nav.workLink.href)} className={styles.project} onClick={onNavigate}>
              <span className={styles.thumb}>
                <Backdrop slot={p.media} tone={p.tone} grain={false} overlay={false} />
              </span>
              <span className={styles.listNum}>{pad(i + 1)}</span>
              <span className={styles.projectName}>{p.client}</span>
              <span className={styles.projectCat}>{p.category}</span>
              <Icon name="arrowUpRight" size={16} />
            </a>
          </li>
        ))}
      </ul>
      <ArrowLink href={nav.workLink.href} onClick={onNavigate}>
        {nav.workLink.label}
      </ArrowLink>
    </div>
  )
}

function CompanyPanel({ onNavigate }) {
  return (
    <div className={styles.company}>
      {nav.company.map((group) => (
        <div key={group.title} className={styles.group}>
          <p className={styles.kicker}>{group.title}</p>
          <ul>
            {group.links.map((l) => (
              <li key={l.label}>
                <a href={withBase(l.href)} className={styles.groupLink} onClick={onNavigate}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className={styles.group}>
        <p className={styles.kicker}>{nav.partners.heading}</p>
        <ul className={styles.partners}>
          {nav.partners.items.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ContactPanel({ onNavigate }) {
  const { open } = useBookCall()
  return (
    <div className={styles.contact}>
      <div className={styles.contactMain}>
        {brand.phone && (
          <a href={`tel:${brand.phone.replace(/\D/g, '')}`} className={styles.bigLink} onClick={onNavigate}>
            {brand.phone}
          </a>
        )}
        <a href={`mailto:${brand.email}`} className={styles.bigLink}>
          {brand.email}
        </a>
        <BlockButton
          label={nav.ctaButton.label}
          suffix={nav.ctaButton.suffix}
          onClick={() => {
            onNavigate()
            open()
          }}
        />
      </div>
      <ul className={styles.offices}>
        <li>
          <ArrowLink href={nav.primary.find((i) => i.id === 'contact').href} onClick={onNavigate}>
            Contact page
          </ArrowLink>
        </li>
        {footer.offices.map((o) => (
          <li key={o.city}>
            <p className={styles.kicker}>{o.city}</p>
            <p className={styles.address}>{o.address}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Panel({ id, onNavigate }) {
  switch (id) {
    case 'services':
      return <ServicesPanel onNavigate={onNavigate} />
    case 'industries':
      return <ListPanel data={nav.industries} columns={4} onNavigate={onNavigate} />
    case 'solutions':
      return <ListPanel data={nav.solutions} columns={3} onNavigate={onNavigate} />
    case 'work':
      return <WorkPanel onNavigate={onNavigate} />
    case 'company':
      return <CompanyPanel onNavigate={onNavigate} />
    case 'contact':
      return <ContactPanel onNavigate={onNavigate} />
    default:
      return null
  }
}

/* -------------------------------------------------------------- Menu */

/**
 * Full-screen mega menu (site navigation, Hanza layout).
 * Desktop: primary list in column 1, the active panel in columns 2–4.
 * Below 1280px: the primary list becomes an accordion with panels inline.
 */
export default function MenuOverlay({ open, onClose, time, active, onActive }) {
  const ref = useDialog(open, onClose)
  const current = active ?? nav.primary[0].id

  const select = (id) => {
    if (isDesktop()) onActive(id)
    else onActive(active === id ? null : id)
  }

  return (
    <div
      id="site-menu"
      ref={ref}
      className={`${styles.overlay} ${open ? styles.open : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      data-theme="dark"
    >
      <GridLines />

      <div className={`container ${styles.top}`}>
        <a href={withBase('/')} className={styles.brand} onClick={onClose}>
          {brand.mark.toUpperCase()}
        </a>
        {brand.phone ? (
          <a href={`tel:${brand.phone.replace(/\D/g, '')}`} className={styles.phone}>
            <Icon name="phone" size={14} />
            {brand.phone}
          </a>
        ) : (
          <a href={`mailto:${brand.email}`} className={styles.phone}>
            {brand.email}
          </a>
        )}
        <p className={styles.time}>
          <span>{time}</span>
          <span className={styles.timeLabel}>Local time</span>
        </p>
        <button type="button" className={styles.close} onClick={onClose}>
          <span className={styles.closeLabel}>Close</span>
          <span className={styles.closeBox} aria-hidden="true">
            <Icon name="close" size={16} strokeWidth={2} />
          </span>
        </button>
      </div>

      <div className={`container ${styles.body}`}>
        <ul className={styles.primary}>
          {nav.primary.map((item, i) => {
            const isOn = current === item.id
            const expanded = active === item.id
            return (
              <li key={item.id} className={styles.primaryItem} style={{ '--i': i }}>
                <button
                  type="button"
                  className={`${styles.primaryBtn} ${isOn ? styles.primaryOn : ''} ${expanded ? styles.expanded : ''}`}
                  aria-expanded={expanded}
                  onMouseEnter={() => isDesktop() && onActive(item.id)}
                  onFocus={() => isDesktop() && onActive(item.id)}
                  onClick={() => select(item.id)}
                >
                  <span className={styles.primaryNum}>{pad(i + 1)}</span>
                  <span className={styles.primaryText}>{item.label}</span>
                  <span className={styles.primaryIcon} aria-hidden="true">
                    <Icon name="plus" size={16} />
                  </span>
                </button>

                {/* Mobile / tablet: panel opens under its item */}
                <div className={`${styles.inline} ${expanded ? styles.inlineOpen : ''}`} inert={!expanded}>
                  <div className={styles.inlineInner}>
                    <Panel id={item.id} onNavigate={onClose} />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Desktop: active panel fills columns 2–4 */}
        <div className={styles.stage} key={current}>
          <Panel id={current} onNavigate={onClose} />
        </div>
      </div>

      <div className={`container ${styles.footer}`}>
        <div className={styles.ratings}>
          <span className={styles.kicker}>{nav.awardsHeading}</span>
          {testimonials.ratings.map((r) => (
            <span key={r.platform} className={styles.rating}>
              {r.platform} <strong>{r.score}</strong>
            </span>
          ))}
        </div>
        {nav.socials.length > 0 && (
          <div className={styles.socials}>
            {nav.socials.map((s) => (
              <a key={s.label} href={withBase(s.href)}>
                {s.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
