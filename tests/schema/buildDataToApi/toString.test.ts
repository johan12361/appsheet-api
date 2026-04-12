import { describe, it, expect } from 'vitest'
import { toString } from '../../../src/schema/buildDataToApi/toString.js'
import type { StringData } from '../../../src/types/objectData.js'

const schema: StringData = { type: 'string' }

describe('buildDataToApi/toString', () => {
  it('converts a string value', () => {
    expect(toString(schema, 'hello')).toBe('hello')
  })

  it('converts a number to string', () => {
    expect(toString(schema, 42)).toBe('42')
  })

  it('converts a boolean to string', () => {
    expect(toString(schema, true)).toBe('true')
  })

  it('returns undefined for null', () => {
    expect(toString(schema, null)).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toString(schema, undefined)).toBeUndefined()
  })

  it('returns undefined for empty object', () => {
    expect(toString(schema, {})).toBeUndefined()
  })

  it('uses static default when value is undefined', () => {
    const s: StringData = { type: 'string', default: 'fallback' }
    expect(toString(s, undefined)).toBe('fallback')
  })

  it('uses function default when value is undefined', () => {
    const s: StringData = { type: 'string', default: () => 'dynamic' }
    expect(toString(s, undefined)).toBe('dynamic')
  })

  it('JSON.stringify a non-empty object', () => {
    expect(toString(schema, { a: 1 })).toBe('{"a":1}')
  })

  it('returns undefined for a symbol (unhandled type)', () => {
    expect(toString(schema, Symbol('x'))).toBeUndefined()
  })
})
