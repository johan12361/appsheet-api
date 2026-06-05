import { describe, it, expect } from 'vitest'
import { buildDataToApp } from '../../src/schema/buildDataToApp.js'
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

describe('buildDataToApp', () => {
  it('converts all field types from AppSheet format', () => {
    const result = buildDataToApp<Record<string, unknown>>(
      config,
      {
        id: 'abc',
        name: 'John',
        age: '30',
        score: '9.5',
        active: 'true',
        createdAt: '12/08/2025 14:30:00',
        tags: 'a , b , c',
        metadata: '{"theme":"dark","fontSize":14}'
      },
      schema
    )

    expect(result.id).toBe('abc')
    expect(result.name).toBe('John')
    expect(result.age).toBe(30)
    expect(result.score).toBe(9.5)
    expect(result.active).toBe(true)
    expect(result.createdAt).toBeInstanceOf(Date)
    expect(result.tags).toEqual(['a', 'b', 'c'])
    expect(result.metadata).toEqual({ theme: 'dark', fontSize: 14 })
  })

  it('omits fields not present in the AppSheet response', () => {
    const result = buildDataToApp<Record<string, unknown>>(config, { id: '1' }, schema)
    expect(Object.keys(result)).toEqual(['id'])
  })

  it('sets field to null when nullable is true and value is empty', () => {
    const nullableSchema: ObjectData = {
      id: { type: 'string', primary: true },
      nickname: { type: 'string', nullable: true }
    }
    const result = buildDataToApp<Record<string, unknown>>(config, { id: '1', nickname: '' }, nullableSchema)
    expect(result.nickname).toBeNull()
  })

  it('uses custom key mapping when reading', () => {
    const keySchema: ObjectData = {
      productName: { type: 'string', key: 'Product Name' }
    }
    const result = buildDataToApp<Record<string, unknown>>(config, { 'Product Name': 'Laptop' }, keySchema)
    expect(result.productName).toBe('Laptop')
  })

  it('builds nested object from flat AppSheet response', () => {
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
    const result = buildDataToApp<Record<string, unknown>>(
      config,
      {
        id: '1',
        address_city: 'Madrid',
        address_zip: '28001'
      },
      nestedSchema
    )

    expect(result.address).toEqual({ city: 'Madrid', zip: '28001' })
  })

  it('sets field to null when nullable is true and buildValue returns undefined', () => {
    const nullableSchema: ObjectData = {
      id: { type: 'string', primary: true },
      createdAt: { type: 'date', nullable: true }
    }
    // 'invalid-date' → toDate returns undefined → nullable → null
    const result = buildDataToApp<Record<string, unknown>>(
      config,
      { id: '1', createdAt: 'invalid-date' },
      nullableSchema
    )
    expect(result.createdAt).toBeNull()
  })
})
