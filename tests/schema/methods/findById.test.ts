import { describe, it, expect, vi, beforeEach } from 'vitest'
import { findById } from '../../../src/schema/methods/findById.js'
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

const schemaWithoutPrimary: ObjectData = {
  name: { type: 'string' }
}

type User = { id: string; name: string; age: number; active: boolean }

const rawUser = { id: '1', name: 'John', age: '30', active: 'true' }

beforeEach(() => mockMakeRequest.mockReset())

describe('methods/findById', () => {
  it('throws if schema has no primary key', async () => {
    await expect(findById(credentials, clientConfig, 'Users', config, schemaWithoutPrimary, '1')).rejects.toThrow(
      'No ID key defined in data schema.'
    )
  })

  it('returns converted record when found', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    const result = await findById<User>(credentials, clientConfig, 'Users', config, schema, '1')

    expect(result).toMatchObject({ id: '1', name: 'John', age: 30, active: true })
  })

  it('returns undefined when record not found', async () => {
    mockMakeRequest.mockResolvedValue([])

    const result = await findById<User>(credentials, clientConfig, 'Users', config, schema, '999')

    expect(result).toBeUndefined()
  })

  it('calls makeRequest with the id as a row', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    await findById<User>(credentials, clientConfig, 'Users', config, schema, '1')

    expect(mockMakeRequest).toHaveBeenCalledWith(credentials, clientConfig, config, 'Users', 'Find', {}, { id: '1' })
  })

  it('returns raw data when returnRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])
    const rawConfig: Config = { ...config, returnRawData: true }

    const result = await findById<User>(credentials, clientConfig, 'Users', rawConfig, schema, '1')

    expect(result).toEqual(rawUser)
  })

  it('uses custom key property for primary key when defined', async () => {
    const schemaWithKey = {
      id: { type: 'string' as const, primary: true, key: 'Row ID' },
      name: { type: 'string' as const }
    }
    mockMakeRequest.mockResolvedValue([{ 'Row ID': '42', name: 'Alice' }])

    await findById(credentials, clientConfig, 'Users', config, schemaWithKey as any, '42')

    expect(mockMakeRequest).toHaveBeenCalledWith(
      credentials,
      clientConfig,
      config,
      'Users',
      'Find',
      {},
      { 'Row ID': '42' }
    )
  })
})
