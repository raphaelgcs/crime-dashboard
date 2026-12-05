import { addMonths, getCurrentMonth, isValidMonth } from './months'
import { parsePostcodes } from './parsePostcodes'

export const MAX_MONTHS_IN_RANGE = 12

export interface SearchCriteria {
  postcodes: string[]
  from: string
  to: string
}

function readMonth(params: URLSearchParams, key: string): string | null {
  const value = params.get(key)
  return value && isValidMonth(value) ? value : null
}

export function parseSearchCriteria(params: URLSearchParams): SearchCriteria {
  const postcodes = parsePostcodes(params.get('postcodes') ?? '').valid

  const requestedTo = readMonth(params, 'to') ?? getCurrentMonth()
  const requestedFrom = readMonth(params, 'from') ?? requestedTo
  const [from, to] = [requestedFrom, requestedTo].sort()

  const earliestFrom = addMonths(to, 1 - MAX_MONTHS_IN_RANGE)

  return {
    postcodes,
    from: from < earliestFrom ? earliestFrom : from,
    to,
  }
}

export function toSearchParams(criteria: SearchCriteria): URLSearchParams {
  return new URLSearchParams({
    postcodes: criteria.postcodes.join(','),
    from: criteria.from,
    to: criteria.to,
  })
}
