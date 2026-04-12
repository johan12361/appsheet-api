import { makeRequest } from '../../request/request.js'
import { buildDataToApp } from '../buildDataToApp.js'

import type { ObjectData } from '../../types/objectData.js'
import type { Credentials, ClientConfig, Config } from '../../types/client.js'
import type { Row, Properties } from '../../types/request.js'

export async function find<T>(
  credentials: Credentials,
  clientConfig: ClientConfig,
  schemaId: string,
  config: Config,
  dataSchema: ObjectData,
  properties: Properties = {},
  rows: Row | Row[] = []
): Promise<T[]> {
  // make request
  const response = await makeRequest(credentials, clientConfig, config, schemaId, 'Find', rows, properties)

  // return raw data if config.returnRawData is true
  if (config.returnRawData) {
    return response as unknown as T[]
  }

  // build data
  const result: T[] = response.map((item) => buildDataToApp<T>(config, item, dataSchema))

  return result
}
