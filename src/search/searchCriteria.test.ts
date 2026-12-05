import { describe, expect, it } from 'vitest'
import { getCurrentMonth } from './months'
import { MAX_POSTCODES, parseSearchCriteria, toSearchParams } from './searchCriteria'

describe('parseSearchCriteria', () => {
  it('defaults to the current month with no postcodes', () => {
    const currentMonth = getCurrentMonth()

    expect(parseSearchCriteria(new URLSearchParams())).toEqual({
      postcodes: [],
      from: currentMonth,
      to: currentMonth,
    })
  })

  it('swaps the months when from is after to', () => {
    const criteria = parseSearchCriteria(new URLSearchParams('from=2026-09&to=2026-06'))

    expect(criteria.from).toBe('2026-06')
    expect(criteria.to).toBe('2026-09')
  })

  it('limits the range to 12 months', () => {
    const criteria = parseSearchCriteria(new URLSearchParams('from=2020-01&to=2026-09'))

    expect(criteria.from).toBe('2025-10')
  })

  it('keeps at most the maximum number of postcodes', () => {
    const params = new URLSearchParams('postcodes=E1 1AA,E1 2AA,E1 3AA,E1 4AA,E1 5AA,E1 6AA')

    expect(parseSearchCriteria(params).postcodes).toHaveLength(MAX_POSTCODES)
  })

  it('reads back what toSearchParams writes', () => {
    const criteria = { postcodes: ['SW1A 1AA', 'E1 6AN'], from: '2026-07', to: '2026-09' }

    expect(parseSearchCriteria(toSearchParams(criteria))).toEqual(criteria)
  })
})
