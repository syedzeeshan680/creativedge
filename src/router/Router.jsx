import { useCallback, useEffect, useMemo, useState } from 'react'
import { stripBase, withBase } from '../utils/base.js'
import { RouterContext } from './useRouter.js'

const trim = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
/** App path for a URL pathname: base folder removed, no trailing slash. */
const normalize = (p) => trim(stripBase(p))

const scrollToHash = (hash) => {
  if (!hash) return window.scrollTo(0, 0)
  // Wait a frame so the new page has rendered before looking up the target.
  requestAnimationFrame(() => {
    const el = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  })
}

/**
 * Minimal client-side router (no dependency).
 * - Same-origin <a href="/..."> clicks become pushState navigations.
 * - "#section" links on an inner page go to that section of the home page.
 * - External links and modified clicks (new tab etc.) are left alone.
 */
export default function Router({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname))

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.href)
    if (url.origin !== window.location.origin) {
      window.location.href = url.href
      return
    }
    const next = normalize(url.pathname)
    if (next + url.hash !== normalize(window.location.pathname) + window.location.hash) {
      window.history.pushState({}, '', withBase(next) + url.hash)
    }
    setPath(next)
    scrollToHash(url.hash)
  }, [])

  useEffect(() => {
    const onPop = () => {
      setPath(normalize(window.location.pathname))
      scrollToHash(window.location.hash)
    }
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const href = a.getAttribute('href')
      if (href.startsWith('#')) {
        // In-page anchor: fine on the home page; elsewhere jump home first.
        if (normalize(window.location.pathname) === '/') return
        e.preventDefault()
        navigate('/' + href)
        return
      }
      const url = new URL(a.href)
      if (url.origin !== window.location.origin) return
      e.preventDefault()
      navigate(url.pathname + url.hash)
    }
    window.addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [navigate])

  const value = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}
