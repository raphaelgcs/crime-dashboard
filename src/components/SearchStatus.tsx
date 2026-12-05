import type { CrimeSearchResult } from '../crimes/useCrimeSearch'

interface SearchStatusProps {
  result: CrimeSearchResult
}

export function SearchStatus({ result }: SearchStatusProps) {
  const {
    crimes,
    unknownPostcodes,
    loadedRequests,
    totalRequests,
    isLoading,
    hasError,
    retryFailed,
  } = result
  const isEmpty = !isLoading && !hasError && totalRequests > 0 && crimes.length === 0

  return (
    <div role="status" className="flex flex-col gap-1 text-sm">
      {isLoading && (
        <p className="text-slate-500 dark:text-slate-400">
          Loading crime data
          {totalRequests > 0 && ` (${loadedRequests} of ${totalRequests} months loaded)`}...
        </p>
      )}

      {hasError && !isLoading && (
        <p className="text-red-600 dark:text-red-400">
          Some data failed to load, so any results shown are incomplete.{' '}
          <button
            type="button"
            onClick={retryFailed}
            className="cursor-pointer font-medium underline underline-offset-2"
          >
            Try again
          </button>
        </p>
      )}

      {unknownPostcodes.length > 0 && (
        <p className="text-red-600 dark:text-red-400">
          Postcodes not found: {unknownPostcodes.join(', ')}
        </p>
      )}

      {isEmpty && (
        <p className="text-slate-500 dark:text-slate-400">
          No crimes found for this period. Police data only covers about the last three years and is
          published two to three months after each month ends.
        </p>
      )}
    </div>
  )
}
