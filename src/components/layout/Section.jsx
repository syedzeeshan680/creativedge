import { GridLines } from '../ui/Kit.jsx'
import styles from './Section.module.css'

/**
 * Wrapper for every page section.
 * tone    : 'light' | 'dark' | 'paper'  → switches the semantic colour tokens
 * spacing : 'default' | 'compact' | 'flush' → vertical padding from tokens
 * lines   : show the 4 hairline column lines (default true; 'outer' = edge lines only)
 * container: wrap children in .container (default true)
 */
export default function Section({ id, tone = 'light', spacing = 'default', lines = true, container = true, className = '', children, ...rest }) {
  const classes = [styles.section, spacing !== 'default' && styles[spacing], className].filter(Boolean).join(' ')
  return (
    <section id={id} data-theme={tone} className={classes} {...rest}>
      {lines && <GridLines outer={lines === 'outer'} />}
      {container ? <div className={`container ${styles.inner}`}>{children}</div> : children}
    </section>
  )
}
