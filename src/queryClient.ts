import { QueryClient } from '@tanstack/react-query'
import { HttpError } from './api/fetchJson'

const MAX_RETRIES = 3

function shouldRetry(failureCount: number, error: Error): boolean {
  const isNetworkError = !(error instanceof HttpError)
  const isRateLimited = error instanceof HttpError && error.status === 429
  return failureCount < MAX_RETRIES && (isNetworkError || isRateLimited)
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      retry: shouldRetry,
    },
  },
})
