import { addMonths, getCurrentMonth, getMonthsInRange, isValidMonth } from './months'
import { parsePostcodes } from './parsePostcodes'

export const MAX_MONTHS_IN_RANGE = 12
export const MAX_POSTCODES = 5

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
  const postcodes = parsePostcodes(params.get('postcodes') ?? '').valid.slice(0, MAX_POSTCODES)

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

export function getMonthRangeError(from: string, to: string): string | null {
  if (!isValidMonth(from) || !isValidMonth(to)) {
    return 'Enter both months as YYYY-MM.'
  }
  if (from > to) {
    return 'The start month must not be after the end month.'
  }
  if (getMonthsInRange(from, to).length > MAX_MONTHS_IN_RANGE) {
    return `Choose a range of ${MAX_MONTHS_IN_RANGE} months or less.`
  }
  return null
}
