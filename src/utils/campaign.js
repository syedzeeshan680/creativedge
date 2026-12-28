/**
 * PAID SEARCH / CAMPAIGN HOOKS (no third-party scripts).
 *
 * - captureCampaign(): on first load, keeps the visit's UTM tags and click IDs
 *   (gclid, msclkid, fbclid…), landing page and referrer for the session, so a
 *   lead sent from any later page still carries its campaign.
 * - track(event, params): pushes to window.dataLayer when a tag manager put one
 *   there (GTM, GA4…); does nothing otherwise.
 * - Landing mode: `?lp=1` (or a paid-search visit: utm_medium cpc/ppc/paid)
 *   turns on a distraction-free header for the session; `?lp=0` turns it off.
 */
const KEY = 'ce:campaign'
const LP_KEY = 'ce:landing'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid', 'li_fat_id']
const PAID = /^(cpc|ppc|paid|paidsearch|paid_search|sem)$/i

const session = () => {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

export function captureCampaign() {
  const store = session()
  const q = new URLSearchParams(window.location.search)
  const found = Object.fromEntries(PARAMS.filter((p) => q.get(p)).map((p) => [p, q.get(p)]))
  if (Object.keys(found).length && store) {
    store.setItem(KEY, JSON.stringify({ ...found, landing_page: window.location.pathname, referrer: document.referrer || '', first_seen: new Date().toISOString() }))
  }
  const lp = q.get('lp')
  if (store && (lp === '1' || PAID.test(found.utm_medium || ''))) store.setItem(LP_KEY, '1')
  if (store && lp === '0') store.removeItem(LP_KEY)
}

/** The visit's campaign data ({} for direct / organic visits). */
export function getCampaign() {
  try {
    return JSON.parse(session()?.getItem(KEY) || '{}')
  } catch {
    return {}
  }
}

/** True when the visit came from a paid campaign or ?lp=1 (simplified header). */
export const isLandingMode = () => session()?.getItem(LP_KEY) === '1'

/** Analytics event: forwarded to the tag manager's dataLayer if there is one. */
export function track(event, params = {}) {
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, page_path: window.location.pathname, ...params })
}
