import type { CrimeSearchResult } from '../crimes/useCrimeSearch'

interface SearchStatusProps {
  result: CrimeSearchResult
}

export function SearchStatus({ result }: SearchStatusProps) {
  const { crimes, unknownPostcodes, isLoading, hasError } = result
  const isEmpty = !isLoading && !hasError && crimes.length === 0

  return (
    <div role="status" className="flex flex-col gap-1 text-sm">
      {isLoading && <p className="text-neutral-500">Loading crime data...</p>}

      {hasError && (
        <p className="text-red-600">Some data could not be loaded. Please try again shortly.</p>
      )}

      {unknownPostcodes.length > 0 && (
        <p className="text-red-600">Postcodes not found: {unknownPostcodes.join(', ')}</p>
      )}

      {isEmpty && (
        <p className="text-neutral-500">
          No crimes found for this period. Police data is usually published two to three months
          after the month ends.
        </p>
      )}
    </div>
  )
}
