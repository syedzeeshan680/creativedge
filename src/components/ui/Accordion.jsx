import { useId, useState } from 'react'
import { pad } from '../../utils/format.js'
import Icon from './Icon.jsx'
import styles from './Accordion.module.css'

/**
 * Numbered uppercase accordion (reference style).
 * items: [{ title, body }] where body is text or JSX.
 * accent: orange top border. multiple: allow several open panels.
 */
export default function Accordion({ items, defaultOpen = 0, multiple = false, accent = false, className = '' }) {
  const baseId = useId()
  const [open, setOpen] = useState(() => new Set(defaultOpen === null ? [] : [defaultOpen]))

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(multiple ? prev : [])
      if (prev.has(i)) next.delete(i)
      else next.add(i)
      return next
    })

  return (
    <div className={`${styles.list} ${accent ? styles.accent : ''} ${className}`}>
      {items.map((item, i) => {
        const isOpen = open.has(i)
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={item.title} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <h3>
              <button type="button" className={styles.trigger} aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(i)}>
                <span className={styles.num}>{pad(i + 1)}</span>
                <span className={styles.title}>{item.title}</span>
                <Icon name="plus" size={20} strokeWidth={1.5} className={styles.icon} />
              </button>
            </h3>
            <div id={panelId} role="region" className={styles.panel} inert={!isOpen}>
              <div className={styles.panelInner}>
                <div className={styles.body}>{item.body}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
