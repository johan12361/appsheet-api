import { describe, it, expect, vi, beforeEach } from 'vitest'
import { deleteRecord } from '../../../src/schema/methods/delete.js'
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

beforeEach(() => mockMakeRequest.mockReset())

describe('methods/delete', () => {
  it('throws if schema has no primary key', async () => {
    await expect(
      deleteRecord(credentials, clientConfig, 'Users', config, schemaWithoutPrimary, { name: 'John' })
    ).rejects.toThrow('No primary key found in schema')
  })

  it('throws if primary key is missing from data', async () => {
    await expect(deleteRecord(credentials, clientConfig, 'Users', config, schema, { name: 'John' })).rejects.toThrow(
      "Primary key 'id' does not exist in the provided object"
    )
  })

  it('returns the deleted record converted', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    const result = await deleteRecord<User>(credentials, clientConfig, 'Users', config, schema, { id: '1' })

    expect(result).toMatchObject({ id: '1', name: 'John', age: 30, active: true })
  })

  it('calls makeRequest with Delete action', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    await deleteRecord<User>(credentials, clientConfig, 'Users', config, schema, { id: '1' })

    expect(mockMakeRequest).toHaveBeenCalledWith(
      credentials,
      clientConfig,
      config,
      'Users',
      'Delete',
      expect.any(Object),
      {}
    )
  })

  it('returns raw data when returnRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])
    const rawConfig: Config = { ...config, returnRawData: true }

    const result = await deleteRecord<User>(credentials, clientConfig, 'Users', rawConfig, schema, { id: '1' })

    expect(result).toEqual(rawUser)
  })

  it('sends data as-is when sendRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])
    const rawConfig: Config = { ...config, sendRawData: true }

    await deleteRecord<User>(credentials, clientConfig, 'Users', rawConfig, schema, { id: '1' })

    expect(mockMakeRequest).toHaveBeenCalledWith(
      credentials,
      clientConfig,
      rawConfig,
      'Users',
      'Delete',
      { id: '1' },
      {}
    )
  })
})
