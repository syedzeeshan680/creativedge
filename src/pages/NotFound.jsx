import Section from '../components/layout/Section.jsx'
import { ArrowLink, SectionLabel, TwoTone } from '../components/ui/Kit.jsx'
import useSeo from '../seo/useSeo.js'
import styles from './Page.module.css'

export default function NotFound() {
  useSeo({ path: window.location.pathname, kind: 'notFound', title: 'Page not found', description: "This page doesn't exist. Explore Cubix services, industries, solutions and case studies." })
  return (
    <Section tone="dark" className={styles.notFound}>
      <SectionLabel index="404">Page not found</SectionLabel>
      <h1>
        <TwoTone parts={["This page ", "doesn't exist."]} className="t-title" block />
      </h1>
      <ArrowLink href="/">Back to home</ArrowLink>
    </Section>
  )
}
