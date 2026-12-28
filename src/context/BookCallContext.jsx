import { useCallback, useMemo, useState } from 'react'
import BookCallModal from '../components/ui/BookCallModal.jsx'
import { track } from '../utils/campaign.js'
import { BookCallContext } from './useBookCall.js'

/**
 * Provides the "Book a call" modal to the whole app, plus the current page's
 * topic (set by inner-page heroes) so the modal and the contact form know what
 * the visitor was reading about (sent with the lead, shown as "Regarding …").
 */
export function BookCallProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [pageTopic, setPageTopic] = useState(null)
  const [callTopic, setCallTopic] = useState(null)

  const open = useCallback(
    (topic) => {
      const t = typeof topic === 'string' ? topic : pageTopic
      setCallTopic(t)
      setIsOpen(true)
      track('book_call_open', { topic: t || undefined })
    },
    [pageTopic],
  )
  const close = useCallback(() => setIsOpen(false), [])
  const value = useMemo(() => ({ open, topic: pageTopic, setPageTopic }), [open, pageTopic])

  return (
    <BookCallContext.Provider value={value}>
      {children}
      <BookCallModal open={isOpen} onClose={close} topic={callTopic} />
    </BookCallContext.Provider>
  )
}
