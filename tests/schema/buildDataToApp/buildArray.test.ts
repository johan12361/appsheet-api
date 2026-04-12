import { describe, it, expect } from 'vitest'
import { ToArray } from '../../../src/schema/buildDataToApp/buildArray.js'
import type { Config } from '../../../src/types/client.js'
import type { ArrayData } from '../../../src/types/objectData.js'

const config: Config = { timezone: 'UTC' }

describe('buildDataToApp/buildArray', () => {
  it('splits string array by " , " separator', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(ToArray('a , b , c', config, schema)).toEqual(['a', 'b', 'c'])
  })

  it('splits and converts number array', () => {
    const schema: ArrayData = { type: 'array', itemType: 'number' }
    expect(ToArray('1.5 , 2.5 , 3', config, schema)).toEqual([1.5, 2.5, 3])
  })

  it('splits and converts integer array', () => {
    const schema: ArrayData = { type: 'array', itemType: 'integer' }
    expect(ToArray('1 , 2 , 3', config, schema)).toEqual([1, 2, 3])
  })

  it('omits items that cannot be converted', () => {
    const schema: ArrayData = { type: 'array', itemType: 'number' }
    expect(ToArray('1 , abc , 3', config, schema)).toEqual([1, 3])
  })

  it('returns undefined for empty string', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(ToArray('', config, schema)).toBeUndefined()
  })

  it('returns undefined for undefined', () => {
    const schema: ArrayData = { type: 'array', itemType: 'string' }
    expect(ToArray(undefined, config, schema)).toBeUndefined()
  })

  it('filters items that return undefined when valueSchema.type is not array', () => {
    // processItem returns undefined when schema.type !== 'array', so all items are filtered → empty array
    const nonArraySchema = { type: 'string' } as unknown as ArrayData
    const result = ToArray('a , b , c', config, nonArraySchema)
    expect(result).toEqual([])
  })

  it('filters items when itemType has no handler (e.g. boolean)', () => {
    // 'boolean' is not in HANDLED map, so processItem returns undefined for all items
    const boolArraySchema = { type: 'array', itemType: 'boolean' } as unknown as ArrayData
    const result = ToArray('true , false', config, boolArraySchema)
    // all items filtered out → empty array → still returned (length 0)
    expect(result).toEqual([])
  })
})
