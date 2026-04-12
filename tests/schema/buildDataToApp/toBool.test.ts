import { describe, it, expect } from 'vitest'
import { toBool } from '../../../src/schema/buildDataToApp/toBool.js'

describe('buildDataToApp/toBool', () => {
  it.each(['true', '1', 'yes', 'on', 'y'])('returns true for "%s"', (val) => {
    expect(toBool(val)).toBe(true)
  })

  it.each(['TRUE', 'YES', 'ON', 'Y'])('returns true for uppercase "%s"', (val) => {
    expect(toBool(val)).toBe(true)
  })

  it.each(['false', '0', 'no', 'off', 'n', ''])('returns false for "%s"', (val) => {
    expect(toBool(val)).toBe(false)
  })

  it('returns undefined for undefined', () => {
    expect(toBool(undefined)).toBeUndefined()
  })
})
