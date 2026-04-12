import { describe, it, expect, vi, beforeEach } from 'vitest'
import { find } from '../../../src/schema/methods/find.js'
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

describe('methods/find', () => {
  it('returns converted array of records', async () => {
    mockMakeRequest.mockResolvedValue([rawUser, rawUser2])

    const result = await find<User>(credentials, clientConfig, 'Users', config, schema)

    expect(result).toHaveLength(2)
    expect(result[0]).toMatchObject({ id: '1', name: 'John', age: 30, active: true })
    expect(result[1]).toMatchObject({ id: '2', name: 'Jane', age: 25, active: false })
  })

  it('calls makeRequest with correct action and properties', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])

    await find<User>(credentials, clientConfig, 'Users', config, schema, { Selector: 'Filter(Users, true)' })

    expect(mockMakeRequest).toHaveBeenCalledWith(
      credentials,
      clientConfig,
      config,
      'Users',
      'Find',
      expect.anything(),
      { Selector: 'Filter(Users, true)' }
    )
  })

  it('returns raw data when returnRawData is true', async () => {
    mockMakeRequest.mockResolvedValue([rawUser])
    const rawConfig: Config = { ...config, returnRawData: true }

    const result = await find<User>(credentials, clientConfig, 'Users', rawConfig, schema)

    expect(result[0]).toEqual(rawUser)
  })

  it('returns empty array when no records found', async () => {
    mockMakeRequest.mockResolvedValue([])

    const result = await find<User>(credentials, clientConfig, 'Users', config, schema)

    expect(result).toEqual([])
  })
})
