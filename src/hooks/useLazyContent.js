import { useEffect, useState } from 'react'

/**
 * Loads page content with `load(key)` and reloads when `key` changes.
 * Returns undefined while loading, null when there is no such content.
 */
export default function useLazyContent(load, key) {
  const [loaded, setLoaded] = useState({ key: null, data: null })

  useEffect(() => {
    let alive = true
    load(key).then((data) => alive && setLoaded({ key, data: data ?? null }))
    return () => {
      alive = false
    }
  }, [load, key])

  return loaded.key === key ? loaded.data : undefined
}
