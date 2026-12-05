import { useEffect, useState } from 'react'
import { parseSearchCriteria, toSearchParams, type SearchCriteria } from './searchCriteria'

function readCriteriaFromUrl(): SearchCriteria {
  return parseSearchCriteria(new URLSearchParams(window.location.search))
}

export function useSearchCriteria() {
  const [criteria, setCriteria] = useState(readCriteriaFromUrl)

  useEffect(() => {
    const handlePopState = () => setCriteria(readCriteriaFromUrl())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const updateCriteria = (next: SearchCriteria) => {
    window.history.pushState(null, '', `?${toSearchParams(next)}`)
    setCriteria(next)
  }

  return [criteria, updateCriteria] as const
}
