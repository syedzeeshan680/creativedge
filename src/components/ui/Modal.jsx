import { useDialog } from '../../hooks/useDialog.js'
import Icon from './Icon.jsx'
import styles from './Modal.module.css'

/** Accessible modal: Escape / backdrop click closes, focus is trapped. */
export default function Modal({ open, onClose, labelledBy, children }) {
  const ref = useDialog(open, onClose)

  return (
    <div className={`${styles.root} ${open ? styles.open : ''}`} aria-hidden={!open}>
      <div className={styles.backdrop} onClick={onClose} />
      <div ref={ref} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={labelledBy} data-theme="light">
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          <Icon name="close" size={18} />
        </button>
        {children}
      </div>
    </div>
  )
}
