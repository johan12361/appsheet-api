import { makeRequest } from '../../request/request.js'
import { buildDataToApp } from '../buildDataToApp.js'
import { buildDataToApi } from '../buildDataToApi.js'

import type { ObjectData } from '../../types/objectData.js'
import type { Credentials, ClientConfig, Config } from '../../types/client.js'
import type { Properties, Row } from '../../types/request.js'

export async function create<T>(
	credentials: Credentials,
	clientConfig: ClientConfig,
	schemaId: string,
	config: Config,
	dataSchema: ObjectData,
	data: Partial<T>,
	properties: Properties = {}
): Promise<T> {
	let row: Row
	if (config.sendRawData) {
		row = data as Row
	} else {
		row = buildDataToApi(config, data as Record<string, unknown>, dataSchema)
	}

	const response = await makeRequest(credentials, clientConfig, config, schemaId, 'Add', row, properties)

	const singleItem = response[0]
	if (!singleItem) {
		throw new Error('AppSheet response returned no records')
	}

	if (config.returnRawData) {
		return singleItem as unknown as T
	}

	const result: T = buildDataToApp<T>(config, singleItem, dataSchema)
	return result
}
