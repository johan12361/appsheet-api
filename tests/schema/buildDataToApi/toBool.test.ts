import { describe, it, expect } from 'vitest'
import { toBool } from '../../../src/schema/buildDataToApi/toBool.js'
import type { BooleanData } from '../../../src/types/objectData.js'

const schema: BooleanData = { type: 'boolean' }

describe('buildDataToApi/toBool', () => {
  it('returns true for true', () => {
    expect(toBool(schema, true)).toBe(true)
  })

  it('returns false for false', () => {
    expect(toBool(schema, false)).toBe(false)
  })

  it('returns true for truthy string', () => {
    expect(toBool(schema, 'yes')).toBe(true)
  })

  it('returns false for empty string', () => {
    expect(toBool(schema, '')).toBe(false)
  })

  it('returns undefined for null', () => {
    expect(toBool(schema, null)).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toBool(schema, undefined)).toBeUndefined()
  })

  it('uses static default when value is undefined', () => {
    const s: BooleanData = { type: 'boolean', default: true }
    expect(toBool(s, undefined)).toBe(true)
  })

  it('uses function default when value is undefined', () => {
    const s: BooleanData = { type: 'boolean', default: () => false }
    expect(toBool(s, undefined)).toBe(false)
  })
})
