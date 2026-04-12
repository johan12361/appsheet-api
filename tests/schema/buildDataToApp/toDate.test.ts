import { describe, it, expect } from 'vitest'
import { toDate } from '../../../src/schema/buildDataToApp/toDate.js'
import type { Config } from '../../../src/types/client.js'

const config: Config = { timezone: 'UTC' }

describe('buildDataToApp/toDate', () => {
  it('parses MM/dd/yyyy HH:mm:ss format', () => {
    const result = toDate('12/08/2025 14:30:45', config)
    expect(result).toBeInstanceOf(Date)
    expect(result?.toISOString()).toBe('2025-12-08T14:30:45.000Z')
  })

  it('parses MM/dd/yyyy HH:mm format', () => {
    const result = toDate('12/08/2025 14:30', config)
    expect(result).toBeInstanceOf(Date)
    expect(result?.toISOString()).toBe('2025-12-08T14:30:00.000Z')
  })

  it('parses MM/dd/yyyy format (time at 00:00:00)', () => {
    const result = toDate('12/08/2025', config)
    expect(result).toBeInstanceOf(Date)
    expect(result?.toISOString()).toBe('2025-12-08T00:00:00.000Z')
  })

  it('parses ISO 8601 as fallback', () => {
    const result = toDate('2025-12-08T14:30:45.000Z', config)
    expect(result).toBeInstanceOf(Date)
  })

  it('returns undefined for invalid date string', () => {
    expect(toDate('not-a-date', config)).toBeUndefined()
  })

  it('returns undefined for empty string', () => {
    expect(toDate('', config)).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toDate(undefined, config)).toBeUndefined()
  })

  it('respects configured timezone', () => {
    const nyConfig: Config = { timezone: 'America/New_York' }
    const result = toDate('12/08/2025 00:00:00', nyConfig)
    expect(result).toBeInstanceOf(Date)
    // 00:00:00 in New York = 05:00:00 UTC
    expect(result?.toISOString()).toBe('2025-12-08T05:00:00.000Z')
  })

  it('defaults to UTC when timezone is not set in config', () => {
    const noTzConfig: Config = {} as Config
    const result = toDate('12/08/2025 14:30:00', noTzConfig)
    expect(result).toBeInstanceOf(Date)
    expect(result?.toISOString()).toBe('2025-12-08T14:30:00.000Z')
  })
})
