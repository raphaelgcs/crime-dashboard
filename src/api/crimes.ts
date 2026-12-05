import { fetchJson, HttpError } from './fetchJson'
import type { Coordinates } from './postcodes'

const STREET_CRIMES_URL = 'https://data.police.uk/api/crimes-street/all-crime'

export interface StreetCrime {
  id: number
  category: string
  month: string
  location: {
    street: { name: string }
  }
  outcome_status: { category: string; date: string } | null
}

export async function fetchStreetCrimes(
  coordinates: Coordinates,
  month: string,
  signal?: AbortSignal,
): Promise<StreetCrime[]> {
  const params = new URLSearchParams({
    lat: String(coordinates.latitude),
    lng: String(coordinates.longitude),
    date: month,
  })

  try {
    return await fetchJson<StreetCrime[]>(`${STREET_CRIMES_URL}?${params}`, signal)
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return []
    }
    throw error
  }
}
