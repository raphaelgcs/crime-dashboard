import { describe, expect, it } from 'vitest'
import { getMonthsInRange } from './months'

describe('getMonthsInRange', () => {
  it('includes both ends and crosses the year boundary', () => {
    expect(getMonthsInRange('2025-11', '2026-02')).toEqual([
      '2025-11',
      '2025-12',
      '2026-01',
      '2026-02',
    ])
  })
})
