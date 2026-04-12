import { describe, it, expect } from 'vitest'
import { toNumber } from '../../../src/schema/buildDataToApi/toNumber.js'
import type { NumberData } from '../../../src/types/objectData.js'

const schema: NumberData = { type: 'number' }

describe('buildDataToApi/toNumber', () => {
  it('converts a number value', () => {
    expect(toNumber(schema, 3.14)).toBe(3.14)
  })

  it('converts a numeric string to number', () => {
    expect(toNumber(schema, '42.5')).toBe(42.5)
  })

  it('returns undefined for NaN', () => {
    expect(toNumber(schema, 'abc')).toBeUndefined()
  })

  it('converts null to 0 (Number(null) === 0)', () => {
    expect(toNumber(schema, null)).toBe(0)
  })

  it('uses static default when value is undefined', () => {
    const s: NumberData = { type: 'number', default: 9.99 }
    expect(toNumber(s, undefined)).toBe(9.99)
  })

  it('uses function default when value is undefined', () => {
    const s: NumberData = { type: 'number', default: () => 1.5 }
    expect(toNumber(s, undefined)).toBe(1.5)
  })
})
