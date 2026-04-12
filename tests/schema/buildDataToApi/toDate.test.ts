import { describe, it, expect } from 'vitest'
import { toDate } from '../../../src/schema/buildDataToApi/toDate.js'
import type { DateData } from '../../../src/types/objectData.js'

const schema: DateData = { type: 'date' }

describe('buildDataToApi/toDate', () => {
  it('converts a Date object to YYYY-MM-DD HH:mm:ss', () => {
    const date = new Date('2025-12-08T14:30:45.000Z')
    const result = toDate(schema, date)
    expect(result).toBe('2025-12-08 14:30:45')
  })

  it('returns undefined for a plain string (not a Date instance)', () => {
    expect(toDate(schema, '2025-12-08')).toBeUndefined()
  })

  it('returns undefined for null', () => {
    expect(toDate(schema, null)).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toDate(schema, undefined)).toBeUndefined()
  })

  it('uses static default when value is undefined', () => {
    const fixed = new Date('2025-01-01T00:00:00.000Z')
    const s: DateData = { type: 'date', default: fixed }
    expect(toDate(s, undefined)).toBe('2025-01-01 00:00:00')
  })

  it('uses function default when value is undefined', () => {
    const fixed = new Date('2025-06-15T12:00:00.000Z')
    const s: DateData = { type: 'date', default: () => fixed }
    expect(toDate(s, undefined)).toBe('2025-06-15 12:00:00')
  })
})
