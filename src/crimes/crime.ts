import type { StreetCrime } from '../api/crimes'

export const NO_OUTCOME = 'No outcome recorded'

export interface Crime {
  id: number
  postcode: string
  month: string
  street: string
  category: string
  outcome: string
}

export function toCrime(streetCrime: StreetCrime, postcode: string): Crime {
  return {
    id: streetCrime.id,
    postcode,
    month: streetCrime.month,
    street: streetCrime.location.street.name,
    category: streetCrime.category,
    outcome: streetCrime.outcome_status?.category ?? NO_OUTCOME,
  }
}
