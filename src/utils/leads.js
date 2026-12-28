import { getCampaign, track } from './campaign.js'

/** Where leads are sent: VITE_LEAD_ENDPOINT in .env (your CRM / form backend / serverless function). */
const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || ''

/**
 * Sends a lead from the contact form or the book-a-call modal.
 * The payload carries the form fields, the page and topic it came from, and
 * the visit's campaign (UTM tags, click IDs) for paid-search attribution.
 * Resolves to { ok, sent }: `sent` is false when no endpoint is configured yet.
 */
export async function submitLead(form, fields, topic) {
  const payload = { form, fields, topic: topic || null, page: window.location.pathname, campaign: getCampaign(), submitted_at: new Date().toISOString() }
  track('generate_lead', { form, topic: topic || undefined, ...getCampaign() })
  if (!ENDPOINT) return { ok: true, sent: false }
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
    return { ok: res.ok, sent: res.ok }
  } catch {
    return { ok: false, sent: false }
  }
}
