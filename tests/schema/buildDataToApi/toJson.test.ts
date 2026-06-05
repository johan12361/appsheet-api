import { describe, it, expect } from 'vitest'
import { toJson } from '../../../src/schema/buildDataToApi/toJson.js'
import type { JsonData } from '../../../src/types/objectData.js'

const schema: JsonData = { type: 'json' }

describe('buildDataToApi/toJson', () => {
  it('converts an object to JSON string', () => {
    expect(toJson(schema, { a: 1, b: 'hello' })).toBe(JSON.stringify({ a: 1, b: 'hello' }, null, 2))
  })

  it('converts an array to JSON string', () => {
    expect(toJson(schema, [1, 2, 3])).toBe(JSON.stringify([1, 2, 3], null, 2))
  })

  it('converts a string value to JSON string', () => {
    expect(toJson(schema, 'hello')).toBe('"hello"')
  })

  it('converts a number value to JSON string', () => {
    expect(toJson(schema, 42)).toBe('42')
  })

  it('converts a boolean value to JSON string', () => {
    expect(toJson(schema, true)).toBe('true')
  })

  it('returns undefined for null', () => {
    expect(toJson(schema, null)).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    expect(toJson(schema, undefined)).toBeUndefined()
  })

  it('converts a nested object to JSON string', () => {
    const nested = { user: { name: 'John', tags: ['admin', 'user'] } }
    expect(toJson(schema, nested)).toBe(JSON.stringify(nested, null, 2))
  })

  it('uses static default when value is undefined', () => {
    const s: JsonData = { type: 'json', default: { theme: 'dark' } }
    expect(toJson(s, undefined)).toBe(JSON.stringify({ theme: 'dark' }, null, 2))
  })

  it('uses function default when value is undefined', () => {
    const s: JsonData = { type: 'json', default: () => ({ generated: true }) }
    // Note: the source JSON.stringify's the function result, then convert() stringifies again
    const inner = JSON.stringify({ generated: true }, null, 2)
    expect(toJson(s, undefined)).toBe(JSON.stringify(inner, null, 2))
  })

  it('does not use default when value is provided', () => {
    const s: JsonData = { type: 'json', default: { fallback: true } }
    expect(toJson(s, { actual: true })).toBe(JSON.stringify({ actual: true }, null, 2))
  })
})
