import { describe, it, expect } from 'vitest'
import { toNumber } from '../../../src/schema/buildDataToApp/toNumber.js'

describe('buildDataToApp/toNumber', () => {
  it('parses a numeric string', () => {
    expect(toNumber('3.14')).toBe(3.14)
  })

  it('parses an integer string', () => {
    expect(toNumber('42')).toBe(42)
  })

  it('returns undefined for non-numeric string', () => {
    expect(toNumber('abc')).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toNumber(undefined)).toBeUndefined()
  })
})
