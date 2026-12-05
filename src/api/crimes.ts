import pLimit from 'p-limit'
import { fetchJson, HttpError } from './fetchJson'
import type { Coordinates } from './postcodes'

const STREET_CRIMES_URL = 'https://data.police.uk/api/crimes-street/all-crime'
const MAX_CONCURRENT_REQUESTS = 4

const limitRequests = pLimit(MAX_CONCURRENT_REQUESTS)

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
    return await limitRequests(() =>
      fetchJson<StreetCrime[]>(`${STREET_CRIMES_URL}?${params}`, signal),
    )
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return []
    }
    throw error
  }
}
