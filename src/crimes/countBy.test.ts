import { describe, expect, it } from 'vitest'
import { countBy } from './countBy'

describe('countBy', () => {
  it('counts each value and sorts by count, highest first', () => {
    const values = ['a', 'b', 'b', 'c', 'b', 'a']

    expect(countBy(values, (value) => value)).toEqual([
      { value: 'b', count: 3 },
      { value: 'a', count: 2 },
      { value: 'c', count: 1 },
    ])
  })
})
