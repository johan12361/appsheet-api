import { describe, it, expect, vi, beforeEach } from 'vitest'
import { updateMany } from '../../../src/schema/methods/updateMany.js'
import type { Credentials, ClientConfig, Config } from '../../../src/types/client.js'
import type { ObjectData } from '../../../src/types/objectData.js'

const mockMakeRequest = vi.fn()

vi.mock('../../../src/request/request.js', () => ({
  makeRequest: (...args: unknown[]) => mockMakeRequest(...args)
}))

const credentials: Credentials = { appId: 'app123', apiKey: 'key123' }
const clientConfig: ClientConfig = { url: 'https://www.appsheet.com', locale: 'en-GB' }
const config: Config = { timezone: 'UTC' }

const schema: ObjectData = {
  id: { type: 'string', primary: true },
  name: { type: 'string' },
  age: { type: 'integer' },
  active: { type: 'boolean' }
}

const schemaWithoutPrimary: ObjectData = { name: { type: 'string' } }

type User = { id: string; name: string; age: number; active: boolean }

const rawUser = { id: '1', name: 'John', age: '30', active: 'true' }
const rawUser2 = { id: '2', name: 'Jane', age: '25', active: 'false' }

beforeEach(() => mockMakeRequest.mockReset())

describe('methods/updateMany', () => {
  it('throws if schema has no primary key', async () => {
    await expect(
      updateMany(credentials, clientConfig, 'Users', config, schemaWithoutPrimary, [{ name: 'John' }])
    ).rejects.toThrow('No primary key found in schema')
  })

  it('throws if an item is missing the primary key', async () => {
    await expect(
      updateMany(credentials, clientConfig, 'Users', config, schema, [
        { id: '1', name: 'John' },
        { name: 'Jane' }
      ] as Partial<Record<string, unknown>>[])
    ).rejects.toThrow("Primary key 'id' does not exist in object at index 1")
  })

  it('returns array of updated records converted', async () => {
    mockMakeRequest.mockResolvedValue([rawUser, rawUser2])

    const result = await updateMany<User>(credentials, clientConfig, 'Users', config, schema, [
      { id: '1', name: 'John' },
      { id: '2', name: 'Jane' }
    ])

    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ id: '1', name: 'John', age: 30, active: true })
    expect(result[1]).toMatchObject({ id: '2', name: 'Jane', age: 25, active: false })
  })

  it('calls makeRequest with Edit action and array of rows', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    await updateMany<User>(credentials, clientConfig, 'Users', config, schema, [{ id: '1' }])

    expect(mockMakeRequest).toHaveBeenCalledWith(
      credentials,
      clientConfig,
      config,
      'Users',
      'Edit',
      expect.any(Array),
      {}
    )
  })

  it('returns raw data when returnRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser, rawUser2])
    const rawConfig: Config = { ...config, returnRawData: true }

    const result = await updateMany<User>(credentials, clientConfig, 'Users', rawConfig, schema, [
      { id: '1' },
      { id: '2' }
    ])

    expect(result).toEqual([rawUser, rawUser2])
  })

  it('sends data as-is when sendRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])
    const rawConfig: Config = { ...config, sendRawData: true }
    const rawRows = [{ id: '1', name: 'Raw' }]

    await updateMany<User>(credentials, clientConfig, 'Users', rawConfig, schema, rawRows)

    expect(mockMakeRequest).toHaveBeenCalledWith(credentials, clientConfig, rawConfig, 'Users', 'Edit', rawRows, {})
  })
})
