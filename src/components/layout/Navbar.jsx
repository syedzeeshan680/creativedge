import { useCallback, useEffect, useState } from 'react'
import { brand, nav } from '../../content/site.js'
import { motion } from '../../config/motion.js'
import { useLocalTime } from '../../hooks/useLocalTime.js'
import { useBookCall } from '../../context/useBookCall.js'
import { isLandingMode } from '../../utils/campaign.js'
import SoftButton from '../ui/SoftButton.jsx'
import MenuOverlay from './MenuOverlay.jsx'
import styles from './Navbar.module.css'
import { withBase } from '../../utils/base.js'

/** Text that rolls up on hover (two stacked copies). */
function Roll({ children }) {
  return (
    <span className={styles.roll}>
      <span className={styles.rollInner}>{children}</span>
      <span className={styles.rollInner} aria-hidden="true">
        {children}
      </span>
    </span>
  )
}

/**
 * Site header. In landing mode (paid-search visits, ?lp=1) it is
 * distraction-free: brand, phone and the call-to-action only.
 */
export default function Navbar() {
  const time = useLocalTime(brand.timeZone)
  const { open: openBookCall } = useBookCall()
  const [menuOpen, setMenuOpen] = useState(false)
  const [panel, setPanel] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [landing] = useState(isLandingMode)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const openMenu = (id = null) => {
    setPanel(id)
    setMenuOpen(true)
  }
  const inlineLinks = nav.primary.filter((item) => nav.inline.includes(item.id))
  const cta = nav.ctaButton

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 8)
      if (motion.navbar.hideOnScroll) setHidden(y > motion.navbar.offset && y > lastY)
      lastY = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const classes = [styles.nav, scrolled && styles.scrolled, hidden && !menuOpen && styles.hidden].filter(Boolean).join(' ')

  return (
    <>
      <header className={classes} data-theme="dark">
        <nav className={`container ${styles.inner}`} aria-label="Main">
          <div className={styles.left}>
            {!landing && (
              <button
                type="button"
                className={styles.menuBtn}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                onClick={() => openMenu()}
              >
                <span className={styles.dots} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                <Roll>Menu</Roll>
              </button>
            )}
            {!landing && <span className={styles.dash} aria-hidden="true" />}
            <a href={withBase('/')} className={styles.brand}>
              {brand.mark.toUpperCase()}
            </a>
          </div>

          <ul className={styles.links}>
            {landing && (
              <li>
                <a href={brand.phone ? `tel:${brand.phone.replace(/\D/g, '')}` : `mailto:${brand.email}`} className={styles.link}>
                  <Roll>{brand.phone ?? brand.email}</Roll>
                </a>
              </li>
            )}
            {!landing && inlineLinks.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.link}
                  aria-haspopup="dialog"
                  aria-controls="site-menu"
                  onClick={() => openMenu(item.id)}
                >
                  <Roll>{item.label}</Roll>
                </button>
              </li>
            ))}
          </ul>


          <span className={styles.cta}>
            <SoftButton arrow onClick={() => openBookCall()}>
              {cta.label}
            </SoftButton>
          </span>
        </nav>
      </header>
      <MenuOverlay open={menuOpen} onClose={closeMenu} time={time} active={panel} onActive={setPanel} />
    </>
  )
}
