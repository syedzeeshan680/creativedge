import { useEffect } from 'react'
import { DEFAULT_SITE_URL, pageSeo, ldJson } from './meta.js'

/** Public site URL for canonical links and social cards: VITE_SITE_URL in .env. */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')

function apply(s) {
  document.title = s.title
  const head = document.head
  // Drop tags the previous page set but this one does not (e.g. robots noindex on 404).
  const keep = new Set(s.meta.map(([attr, key]) => `${attr}=${key}`))
  for (const el of head.querySelectorAll('meta[data-seo]')) {
    const attr = el.hasAttribute('property') ? 'property' : 'name'
    if (!keep.has(`${attr}=${el.getAttribute(attr)}`)) el.remove()
  }
  for (const [attr, key, value] of s.meta) {
    let el = head.querySelector(`meta[${attr}="${key}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      head.appendChild(el)
    }
    el.setAttribute('content', value)
    el.setAttribute('data-seo', '')
  }
  let link = head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    head.appendChild(link)
  }
  link.href = s.canonical
  let ld = head.querySelector('script[type="application/ld+json"][data-seo]')
  if (!ld) {
    ld = document.createElement('script')
    ld.type = 'application/ld+json'
    ld.setAttribute('data-seo', '')
    head.appendChild(ld)
  }
  ld.textContent = ldJson(s.jsonLd)
}

/**
 * Sets the page's title, meta description, Open Graph / Twitter tags,
 * canonical URL and JSON-LD. `input` is one of the builders in ./pages.js
 * (null while the page's content is still loading).
 */
export default function useSeo(input) {
  const json = input ? JSON.stringify(pageSeo({ siteUrl: SITE_URL, ...input })) : null
  useEffect(() => {
    if (json) apply(JSON.parse(json))
  }, [json])
}
