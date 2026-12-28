import { useEffect, useId, useState } from 'react'
import { bookCall, cro } from '../../content/site.js'
import { submitLead } from '../../utils/leads.js'
import Modal from './Modal.jsx'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import styles from './BookCallModal.module.css'

/** Pre-selects the project type that matches what the visitor was reading about. */
const TYPE_HINTS = [
  [/game|unity|unreal|casino|slot|poker|metaverse|nft game|esport|igaming/i, 'Game'],
  [/\bai\b|artificial|machine learning|llm|nlp|chatbot|chat bot|generative|agent/i, 'AI'],
  [/web|website|ecommerce|e-commerce|shop|magento|shopify|woocommerce|react|angular|node|python/i, 'Web'],
  [/app|mobile|ios|android|flutter|wearable|delivery|taxi|fitness|telemedicine|rental/i, 'App'],
]
const typeFor = (topic = '') => TYPE_HINTS.find(([re]) => re.test(topic))?.[1] ?? 'Software'

/**
 * Book-a-call form inside a modal. Sends the lead (fields + page topic +
 * campaign) through submitLead(); see src/utils/leads.js for the endpoint.
 */
export default function BookCallModal({ open, onClose, topic }) {
  const id = useId()
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setSent(false), 400)
      return () => clearTimeout(t)
    }
  }, [open])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    const res = await submitLead('book_call', Object.fromEntries(new FormData(e.currentTarget)), topic)
    setBusy(false)
    setFailed(!res.ok)
    if (res.ok) setSent(true)
  }

  const f = bookCall.fields
  const type = typeFor(topic ?? '')

  return (
    <Modal open={open} onClose={onClose} labelledBy={`${id}-title`}>
      <h2 id={`${id}-title`} className={`${styles.heading} t-h4`}>
        {bookCall.heading}
      </h2>
      <p className={styles.text}>{bookCall.text}</p>
      {topic && (
        <p className={`t-label ${styles.topic}`}>
          {cro.topicLabel}: <strong>{topic}</strong>
        </p>
      )}

      {sent ? (
        <p className={`${styles.success} t-body-lg`} role="status">
          <Icon name="check" size={22} /> {bookCall.success}
        </p>
      ) : (
        <form key={topic ?? ''} className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span className="t-label t-muted">{f.name}</span>
            <input className={styles.input} name="name" autoComplete="name" required />
          </label>
          <label className={styles.field}>
            <span className="t-label t-muted">{f.email}</span>
            <input className={styles.input} name="email" type="email" autoComplete="email" required />
          </label>
          <fieldset className={`${styles.field} ${styles.fieldset}`}>
            <legend className={`${styles.legend} t-label t-muted`}>
              {f.budget}
            </legend>
            <div className={styles.budgets}>
              {bookCall.budgets.map((b) => (
                <label key={b} className={styles.budget}>
                  <input type="radio" name="budget" value={b} defaultChecked={b === type} />
                  <span>{b}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className={styles.field}>
            <span className="t-label t-muted">{f.message}</span>
            <textarea className={styles.input} name="message" rows={4} />
          </label>
          {failed && (
            <p className={`t-label ${styles.error}`} role="alert">
              {bookCall.error}
            </p>
          )}
          <Button type="submit" variant="dark" block disabled={busy} aria-busy={busy}>
            {bookCall.submit}
          </Button>
          <ul className={`t-label t-muted ${styles.assurance}`}>
            {cro.assurance.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </form>
      )}
    </Modal>
  )
}
