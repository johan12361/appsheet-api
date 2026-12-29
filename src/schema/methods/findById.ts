import { makeRequest } from '../../request/request.js'
import { buildDataToApp } from '../buildDataToApp.js'

import type { ObjectData } from '../../types/objectData.js'
import type { Credentials, ClientConfig, Config } from '../../types/client.js'
import type { Row } from '../../types/request.js'

export async function findById<T>(
	credentials: Credentials,
	clientConfig: ClientConfig,
	schemaId: string,
	config: Config,
	dataSchema: ObjectData,
	id: string
): Promise<T | undefined> {
	// key de id en el dataSchema
	const primaryKeyEntry = Object.entries(dataSchema).find(([, value]) => 'primary' in value && value.primary === true)
	if (!primaryKeyEntry) {
		throw new Error('No ID key defined in data schema.')
	}

	const [idKey, idSchema] = primaryKeyEntry

	// construir row para la consulta
	const key = 'key' in idSchema && idSchema.key ? idSchema.key : idKey
	const row: Row = { [key]: id }

	// make request
	const response = await makeRequest(credentials, clientConfig, config, schemaId, 'Find', row)

	// check if response is empty
	const singleItem = response[0]
	if (!singleItem) {
		return undefined
	}

	// return raw data if config.returnRawData is true
	if (config.returnRawData) {
		return singleItem as unknown as T
	}

	// build data
	const result: T = buildDataToApp<T>(config, singleItem, dataSchema)
	return result
}
