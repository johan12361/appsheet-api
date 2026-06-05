import { describe, it, expect } from 'vitest'
import { toJson } from '../../../src/schema/buildDataToApp/toJson.js'

describe('buildDataToApp/toJson', () => {
  it('parses a JSON object string', () => {
    expect(toJson('{"a":1,"b":"hello"}')).toEqual({ a: 1, b: 'hello' })
  })

  it('parses a JSON array string', () => {
    expect(toJson('[1,2,3]')).toEqual([1, 2, 3])
  })

  it('parses a JSON string value', () => {
    expect(toJson('"hello"')).toBe('hello')
  })

  it('parses a JSON number value', () => {
    expect(toJson('42')).toBe(42)
  })

  it('parses a JSON boolean value', () => {
    expect(toJson('true')).toBe(true)
  })

  it('parses a JSON null value', () => {
    expect(toJson('null')).toBeNull()
  })

  it('parses a nested JSON object', () => {
    const json = '{"user":{"name":"John","tags":["admin","user"]}}'
    expect(toJson(json)).toEqual({ user: { name: 'John', tags: ['admin', 'user'] } })
  })

  it('returns undefined for undefined', () => {
    expect(toJson(undefined)).toBeUndefined()
  })

  it('returns undefined for empty string', () => {
    expect(toJson('')).toBeUndefined()
  })

  it('returns undefined for whitespace-only string', () => {
    expect(toJson('   ')).toBeUndefined()
  })
})
