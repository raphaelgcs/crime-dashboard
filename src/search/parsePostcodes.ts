const POSTCODE_PATTERN = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/

export interface ParsedPostcodes {
  valid: string[]
  invalid: string[]
}

export function parsePostcodes(input: string): ParsedPostcodes {
  const valid = new Set<string>()
  const invalid = new Set<string>()

  for (const entry of input.split(',')) {
    const trimmed = entry.trim().toUpperCase()
    if (trimmed === '') continue

    const compact = trimmed.replace(/\s+/g, '')
    if (POSTCODE_PATTERN.test(compact)) {
      valid.add(`${compact.slice(0, -3)} ${compact.slice(-3)}`)
    } else {
      invalid.add(trimmed)
    }
  }

  return { valid: [...valid], invalid: [...invalid] }
}
