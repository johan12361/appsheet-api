import { describe, it, expect } from 'vitest'
import { toInteger } from '../../../src/schema/buildDataToApi/toInteger.js'
import type { IntegerData } from '../../../src/types/objectData.js'

const schema: IntegerData = { type: 'integer' }

describe('buildDataToApi/toInteger', () => {
  it('converts an integer value', () => {
    expect(toInteger(schema, 5)).toBe(5)
  })

  it('truncates decimal numbers', () => {
    expect(toInteger(schema, 4.9)).toBe(4)
  })

  it('converts a numeric string', () => {
    expect(toInteger(schema, '7')).toBe(7)
  })

  it('returns undefined for NaN string', () => {
    expect(toInteger(schema, 'abc')).toBeUndefined()
  })

  it('returns undefined for null', () => {
    expect(toInteger(schema, null)).toBeUndefined()
  })

  it('returns undefined for empty string', () => {
    expect(toInteger(schema, '')).toBeUndefined()
  })

  it('uses static default when value is undefined', () => {
    const s: IntegerData = { type: 'integer', default: 0 }
    expect(toInteger(s, undefined)).toBe(0)
  })

  it('uses function default when value is undefined', () => {
    const s: IntegerData = { type: 'integer', default: () => 10 }
    expect(toInteger(s, undefined)).toBe(10)
  })
})
