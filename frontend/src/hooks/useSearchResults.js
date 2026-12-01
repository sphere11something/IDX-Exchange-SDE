import { useEffect, useState } from 'react'
import { fetchProperties } from '../api/client.js'

/** Loads one page of listings for a URLSearchParams query. Resets to "loading" on every change. */
export default function useSearchResults(query) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setData(null)
    setError(null)
    fetchProperties(Object.fromEntries(query))
      .then((d) => !cancelled && setData(d))
      .catch((e) => !cancelled && setError(e.message))
    return () => {
      cancelled = true
    }
  }, [query])

  return { data, error }
}
