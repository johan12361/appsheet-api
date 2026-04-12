import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createMany } from '../../../src/schema/methods/createMany.js'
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

type User = { id: string; name: string; age: number; active: boolean }

const rawUser = { id: '1', name: 'John', age: '30', active: 'true' }
const rawUser2 = { id: '2', name: 'Jane', age: '25', active: 'false' }

beforeEach(() => mockMakeRequest.mockReset())

describe('methods/createMany', () => {
  it('returns array of created records converted', async () => {
    mockMakeRequest.mockResolvedValue([rawUser, rawUser2])

    const result = await createMany<User>(credentials, clientConfig, 'Users', config, schema, [
      { name: 'John', age: 30, active: true },
      { name: 'Jane', age: 25, active: false }
    ])

    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ id: '1', name: 'John', age: 30, active: true })
    expect(result[1]).toMatchObject({ id: '2', name: 'Jane', age: 25, active: false })
  })

  it('calls makeRequest with Add action and array of rows', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    await createMany<User>(credentials, clientConfig, 'Users', config, schema, [
      { name: 'John', age: 30, active: true }
    ])

    expect(mockMakeRequest).toHaveBeenCalledWith(
      credentials,
      clientConfig,
      config,
      'Users',
      'Add',
      expect.any(Array),
      {}
    )
  })

  it('sends raw data when sendRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])
    const rawConfig: Config = { ...config, sendRawData: true }
    const data = [{ id: '1', name: 'John', age: 30, active: true }]

    await createMany<User>(credentials, clientConfig, 'Users', rawConfig, schema, data)

    expect(mockMakeRequest).toHaveBeenCalledWith(credentials, clientConfig, rawConfig, 'Users', 'Add', data, {})
  })

  it('returns raw data when returnRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser, rawUser2])
    const rawConfig: Config = { ...config, returnRawData: true }

    const result = await createMany<User>(credentials, clientConfig, 'Users', rawConfig, schema, [
      { name: 'John' },
      { name: 'Jane' }
    ])

    expect(result).toEqual([rawUser, rawUser2])
  })
})
