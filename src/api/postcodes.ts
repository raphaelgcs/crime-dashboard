import { fetchJson } from './fetchJson'

const POSTCODE_API_URL = 'https://api.getthedata.com/postcode'

export interface Coordinates {
  latitude: number
  longitude: number
}

type PostcodeResponse =
  | { status: 'match'; data: { latitude?: string; longitude?: string } }
  | { status: 'no_match'; error: string }

export async function fetchPostcodeCoordinates(
  postcode: string,
  signal?: AbortSignal,
): Promise<Coordinates | null> {
  const url = `${POSTCODE_API_URL}/${encodeURIComponent(postcode)}`
  const response = await fetchJson<PostcodeResponse>(url, signal)

  if (response.status === 'no_match' || !response.data.latitude || !response.data.longitude) {
    return null
  }

  return {
    latitude: Number(response.data.latitude),
    longitude: Number(response.data.longitude),
  }
}
