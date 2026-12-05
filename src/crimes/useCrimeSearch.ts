import { useQueries, useQueryClient, type UseQueryResult } from '@tanstack/react-query'
import { fetchStreetCrimes } from '../api/crimes'
import { fetchPostcodeCoordinates } from '../api/postcodes'
import { getMonthsInRange } from '../search/months'
import type { SearchCriteria } from '../search/searchCriteria'
import { toCrime, type Crime } from './crime'

export interface CrimeSearchResult {
  crimes: Crime[]
  unknownPostcodes: string[]
  loadedRequests: number
  totalRequests: number
  isLoading: boolean
  hasError: boolean
  retryFailed: () => void
}

function combineCrimeResults(results: UseQueryResult<Crime[]>[]) {
  return {
    crimes: results.flatMap((result) => result.data ?? []),
    loadedRequests: results.filter((result) => result.isSuccess).length,
    totalRequests: results.length,
    isLoading: results.some((result) => result.isPending),
    hasError: results.some((result) => result.isError),
  }
}

export function useCrimeSearch(criteria: SearchCriteria): CrimeSearchResult {
  const queryClient = useQueryClient()

  const locationQueries = useQueries({
    queries: criteria.postcodes.map((postcode) => ({
      queryKey: ['coordinates', postcode],
      queryFn: ({ signal }) => fetchPostcodeCoordinates(postcode, signal),
    })),
  })

  const locatedPostcodes = criteria.postcodes.flatMap((postcode, index) => {
    const coordinates = locationQueries[index].data
    return coordinates ? [{ postcode, coordinates }] : []
  })

  const unknownPostcodes = criteria.postcodes.filter(
    (_, index) => locationQueries[index].data === null,
  )

  const months = getMonthsInRange(criteria.from, criteria.to)

  const crimeResults = useQueries({
    queries: locatedPostcodes.flatMap(({ postcode, coordinates }) =>
      months.map((month) => ({
        queryKey: ['crimes', postcode, month],
        queryFn: async ({ signal }) => {
          const streetCrimes = await fetchStreetCrimes(coordinates, month, signal)
          return streetCrimes.map((streetCrime) => toCrime(streetCrime, postcode))
        },
      })),
    ),
    combine: combineCrimeResults,
  })

  const retryFailed = () => {
    queryClient.resetQueries({ predicate: (query) => query.state.status === 'error' })
  }

  return {
    crimes: crimeResults.crimes,
    unknownPostcodes,
    loadedRequests: crimeResults.loadedRequests,
    totalRequests: crimeResults.totalRequests,
    isLoading: locationQueries.some((query) => query.isPending) || crimeResults.isLoading,
    hasError: locationQueries.some((query) => query.isError) || crimeResults.hasError,
    retryFailed,
  }
}
