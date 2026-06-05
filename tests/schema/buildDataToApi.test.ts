import { describe, it, expect } from 'vitest'
import { buildDataToApi } from '../../src/schema/buildDataToApi.js'
import type { Config } from '../../src/types/client.js'
import type { ObjectData } from '../../src/types/objectData.js'

const config: Config = { timezone: 'UTC' }

const schema: ObjectData = {
  id: { type: 'string', primary: true },
  name: { type: 'string' },
  age: { type: 'integer' },
  score: { type: 'number' },
  active: { type: 'boolean' },
  createdAt: { type: 'date' },
  tags: { type: 'array', itemType: 'string' },
  metadata: { type: 'json' }
}

describe('buildDataToApi', () => {
  it('converts all field types correctly', () => {
    const date = new Date('2025-12-08T00:00:00.000Z')
    const result = buildDataToApi(
      config,
      {
        id: 'abc',
        name: 'John',
        age: 30,
        score: 9.5,
        active: true,
        createdAt: date,
        tags: ['a', 'b'],
        metadata: { theme: 'dark', fontSize: 14 }
      },
      schema
    )

    expect(result).toEqual({
      id: 'abc',
      name: 'John',
      age: 30,
      score: 9.5,
      active: true,
      createdAt: '2025-12-08 00:00:00',
      tags: 'a , b',
      metadata: JSON.stringify({ theme: 'dark', fontSize: 14 }, null, 2)
    })
  })

  it('omits fields with undefined value and no default', () => {
    const result = buildDataToApi(config, { id: '1' }, schema)
    expect(Object.keys(result)).toEqual(['id'])
  })

  it('applies defaults when setDefault is true', () => {
    const schemaWithDefault: ObjectData = {
      id: { type: 'string', primary: true },
      status: { type: 'string', default: 'active' }
    }
    const result = buildDataToApi(config, { id: '1' }, schemaWithDefault, true)
    expect(result.status).toBe('active')
  })

  it('does not apply defaults when setDefault is false', () => {
    const schemaWithDefault: ObjectData = {
      id: { type: 'string', primary: true },
      status: { type: 'string', default: 'active' }
    }
    const result = buildDataToApi(config, { id: '1' }, schemaWithDefault, false)
    expect(result.status).toBeUndefined()
  })

  it('flattens nested object fields', () => {
    const nestedSchema: ObjectData = {
      id: { type: 'string', primary: true },
      address: {
        type: 'object',
        properties: {
          city: { type: 'string', key: 'address_city' } as const,
          zip: { type: 'string', key: 'address_zip' } as const
        }
      }
    } as ObjectData
    const result = buildDataToApi(
      config,
      {
        id: '1',
        address: { city: 'Madrid', zip: '28001' }
      },
      nestedSchema
    )

    expect(result).toMatchObject({ id: '1', address_city: 'Madrid', address_zip: '28001' })
  })

  it('uses custom key mapping', () => {
    const keySchema: ObjectData = {
      productName: { type: 'string', key: 'Product Name' }
    }
    const result = buildDataToApi(config, { productName: 'Laptop' }, keySchema)
    expect(result['Product Name']).toBe('Laptop')
    expect(result['productName']).toBeUndefined()
  })
})
