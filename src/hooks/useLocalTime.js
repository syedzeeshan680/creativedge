import { useEffect, useState } from 'react'

const format = (timeZone) =>
  new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone,
  }).format(new Date())

/** Live HH:MM clock for a given IANA time zone, updated every 30s. */
export function useLocalTime(timeZone) {
  const [time, setTime] = useState(() => format(timeZone))

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 30_000)
    return () => clearInterval(id)
  }, [timeZone])

  return time
}
