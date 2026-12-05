import { describe, expect, it } from 'vitest'
import { parsePostcodes } from './parsePostcodes'

describe('parsePostcodes', () => {
  it('normalises case and spacing and removes duplicates', () => {
    expect(parsePostcodes(' sw1a1aa, SW1A 1AA ,e1 6an')).toEqual({
      valid: ['SW1A 1AA', 'E1 6AN'],
      invalid: [],
    })
  })

  it('separates invalid entries and ignores empty ones', () => {
    expect(parsePostcodes('SW1A 1AA,, SW1A, hello')).toEqual({
      valid: ['SW1A 1AA'],
      invalid: ['SW1A', 'HELLO'],
    })
  })
})
