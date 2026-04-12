import { describe, it, expect } from 'vitest'
import { toString } from '../../../src/schema/buildDataToApp/toString.js'

describe('buildDataToApp/toString', () => {
  it('returns the string value', () => {
    expect(toString('hello')).toBe('hello')
  })

  it('returns undefined for empty string', () => {
    expect(toString('')).toBeUndefined()
  })

  it('returns undefined for whitespace-only string', () => {
    expect(toString('   ')).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toString(undefined)).toBeUndefined()
  })
})
