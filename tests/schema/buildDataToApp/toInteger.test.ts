import { describe, it, expect } from 'vitest'
import { toInteger } from '../../../src/schema/buildDataToApp/toInteger.js'

describe('buildDataToApp/toInteger', () => {
  it('parses an integer string', () => {
    expect(toInteger('7')).toBe(7)
  })

  it('truncates a decimal string', () => {
    expect(toInteger('4.9')).toBe(4)
  })

  it('returns undefined for non-numeric string', () => {
    expect(toInteger('abc')).toBeUndefined()
  })

  it('returns undefined for empty string', () => {
    expect(toInteger('')).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toInteger(undefined)).toBeUndefined()
  })
})
