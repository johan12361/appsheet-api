import { describe, it, expect, vi } from 'vitest'
import { toArray } from '../../../src/schema/buildDataToApi/toArray.js'
import type { ArrayData } from '../../../src/types/objectData.js'

describe('buildDataToApi/toArray', () => {
  it('joins string array with " , " separator', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(toArray(schema, ['a', 'b', 'c'])).toBe('a , b , c')
  })

  it('joins number array', () => {
    const schema: ArrayData = { type: 'array', itemType: 'number' }
    expect(toArray(schema, [1.5, 2.5, 3])).toBe('1.5 , 2.5 , 3')
  })

  it('joins integer array and truncates decimals', () => {
    const schema: ArrayData = { type: 'array', itemType: 'integer' }
    expect(toArray(schema, [1, 2.9, 3])).toBe('1 , 2 , 3')
  })

  it('wraps a non-array value in an array', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(toArray(schema, 'single')).toBe('single')
  })

  it('returns empty string for undefined value without default', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(toArray(schema, undefined)).toBe('')
  })

  it('returns empty string for empty array', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(toArray(schema, [])).toBe('')
  })

  it('uses static default when value is undefined', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string', default: 'fallback' }
    expect(toArray(schema, undefined)).toBe('fallback')
  })

  it('returns undefined when schema type is not array', () => {
    const schema = { type: 'string' } as any
    expect(toArray(schema, ['a', 'b'])).toBeUndefined()
  })

  it('filters out items that cannot be converted (undefined result)', () => {
    // toDate returns undefined for invalid strings, so those items are filtered
    const dateSchema: ArrayData = { type: 'array', itemType: 'date' }
    expect(toArray(dateSchema, ['notadate', 'alsoinvalid'])).toBe('')
  })

  it('returns undefined for unhandled itemType (e.g. boolean)', () => {
    // HANDLED does not contain 'boolean', so convert() returns undefined → toArray returns undefined
    const schema = { type: 'array', itemType: 'boolean' } as unknown as ArrayData
    expect(toArray(schema, ['true', 'false'])).toBeUndefined()
  })

  it('reaches function default block when itemType is unhandled', () => {
    // With unhandled itemType, convert() returns undefined, triggering the default block
    const defaultFn = vi.fn().mockReturnValue(['x', 'y'])
    const schema = { type: 'array', itemType: 'boolean', default: defaultFn } as unknown as ArrayData
    toArray(schema, undefined)
    expect(defaultFn).toHaveBeenCalled()
  })
})
