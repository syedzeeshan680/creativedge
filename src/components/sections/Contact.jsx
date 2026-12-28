import { useState } from 'react'
import { brand, contact, cro, footer } from '../../content/site.js'
import { useBookCall } from '../../context/useBookCall.js'
import { submitLead } from '../../utils/leads.js'
import Section from '../layout/Section.jsx'
import BlockButton from '../ui/BlockButton.jsx'
import { Dots, SectionLabel, TwoTone } from '../ui/Kit.jsx'
import Reveal from '../ui/Reveal.jsx'
import CompanyCard from './CompanyCard.jsx'
import styles from './Contact.module.css'
import { withBase } from '../../utils/base.js'

const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)

/**
 * Contact form: the site's one central conversion point (every page).
 * Leads go through submitLead() (src/utils/leads.js) with the page topic and
 * the visit's campaign data.
 */
export default function Contact() {
  const { form } = contact
  const [values, setValues] = useState({})
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  const { topic } = useBookCall()

  const complete = form.fields.every((f) => !f.required || (values[f.name] ?? '').trim()) && isEmail(values.email ?? '')

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!complete) return
    const res = await submitLead('contact', values, topic)
    setFailed(!res.ok)
    if (res.ok) setSent(true)
  }

  return (
    <Section id="contact" tone="dark" className={styles.section}>
      <div className={`grid-4 ${styles.grid}`}>
        <div className={styles.side}>
          <div className={styles.sticky}>
            <CompanyCard />
            <p className={styles.wordmark} aria-hidden="true">
              {brand.mark}
            </p>
            <div className={styles.awards}>
              <p className={styles.awardsLabel}>{contact.awardsLabel}</p>
              <ul className={styles.awards}>
                {contact.awards.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.main}>
          <SectionLabel>{contact.label}</SectionLabel>
          <Reveal as="h2" effect="mask">
            <TwoTone parts={contact.heading} className={`t-title ${styles.title}`} block />
          </Reveal>

          <div className={styles.introRow}>
            <TwoTone parts={contact.intro} as="p" className="t-caps" />
            <p className={styles.slots}>
              <Dots total={contact.availability.total} filled={contact.availability.filled} />
              {contact.availability.label}
              <small>{contact.availability.note}</small>
            </p>
          </div>

          {sent ? (
            <p className={`t-body-lg ${styles.success}`} role="status">
              {form.success}
            </p>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              {topic && (
                <p className={styles.topic}>
                  {cro.topicLabel}: <strong>{topic}</strong>
                </p>
              )}
              <div className={styles.fields}>
                {form.fields.map((f) => {
                  const Input = f.type === 'textarea' ? 'textarea' : 'input'
                  return (
                    <label key={f.name} className={`${styles.field} ${f.type === 'textarea' ? styles.full : ''}`}>
                      <span className={styles.fieldLabel}>{f.label}</span>
                      <Input
                        className={styles.input}
                        name={f.name}
                        type={f.type === 'textarea' ? undefined : f.type}
                        placeholder={f.placeholder}
                        autoComplete={f.autoComplete}
                        required={f.required}
                        value={values[f.name] ?? ''}
                        onChange={onChange}
                      />
                    </label>
                  )
                })}
              </div>
              <div className={styles.submitRow}>
                <BlockButton type="submit" label={complete ? form.submit : form.incomplete} variant="accent" full aria-disabled={!complete} />
                <p className={styles.privacy}>
                  {form.privacy} <a href={withBase(footer.legal[0].href)}>privacy policy</a>.
                </p>
              </div>
              {failed && (
                <p className={styles.error} role="alert">
                  {form.error}
                </p>
              )}
              <ul className={styles.assurance}>
                {cro.assurance.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </form>
          )}
        </div>
      </div>
    </Section>
  )
}
