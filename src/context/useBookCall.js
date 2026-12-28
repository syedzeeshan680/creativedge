import { createContext, useContext, useEffect } from 'react'

export const BookCallContext = createContext({ open: () => {}, topic: null, setPageTopic: () => {} })

/**
 * useBookCall().open(topic?) shows the "Book a call" modal from any component
 * (topic defaults to the current page's). useBookCall().topic is the page topic.
 */
export const useBookCall = () => useContext(BookCallContext)

/** Declares what the current page is about (cleared when the page unmounts). */
export function usePageTopic(topic) {
  const { setPageTopic } = useContext(BookCallContext)
  useEffect(() => {
    setPageTopic(topic || null)
    return () => setPageTopic(null)
  }, [topic, setPageTopic])
}
