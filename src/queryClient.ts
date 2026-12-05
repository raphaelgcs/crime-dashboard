import { QueryClient } from '@tanstack/react-query'
import { HttpError } from './api/fetchJson'

const MAX_RETRIES = 3
const MAX_RETRY_DELAY_MS = 30_000

function shouldRetry(failureCount: number, error: Error): boolean {
  const isNetworkError = !(error instanceof HttpError)
  const isRateLimited = error instanceof HttpError && error.status === 429
  return failureCount < MAX_RETRIES && (isNetworkError || isRateLimited)
}

function retryDelay(failureCount: number): number {
  const exponentialDelay = Math.min(1000 * 2 ** failureCount, MAX_RETRY_DELAY_MS)
  const jitter = Math.random() * 1000
  return exponentialDelay + jitter
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      retry: shouldRetry,
      retryDelay,
    },
  },
})
