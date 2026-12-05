import type { Crime } from './crime'

export interface CrimeFilters {
  postcode?: string
  category?: string
  outcome?: string
}

export function filterCrimes(crimes: Crime[], filters: CrimeFilters): Crime[] {
  return crimes.filter(
    (crime) =>
      (!filters.postcode || crime.postcode === filters.postcode) &&
      (!filters.category || crime.category === filters.category) &&
      (!filters.outcome || crime.outcome === filters.outcome),
  )
}
