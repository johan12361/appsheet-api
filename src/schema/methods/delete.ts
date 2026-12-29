import { makeRequest } from '../../request/request.js'
import { buildDataToApp } from '../buildDataToApp.js'
import { buildDataToApi } from '../buildDataToApi.js'

import type { ObjectData } from '../../types/objectData.js'
import type { Credentials, ClientConfig, Config } from '../../types/client.js'
import type { Properties, Row } from '../../types/request.js'

export async function deleteRecord<T>(
	credentials: Credentials,
	clientConfig: ClientConfig,
	schemaId: string,
	config: Config,
	dataSchema: ObjectData,
	data: Partial<T>,
	properties: Properties = {}
): Promise<T> {
	const primaryKeyEntry = Object.entries(dataSchema).find(([, value]) => 'primary' in value && value.primary === true)
	if (!primaryKeyEntry) {
		throw new Error('No primary key found in schema (property with primary: true)')
	}

	const [primaryKeyName] = primaryKeyEntry

	if (!(primaryKeyName in (data as Record<string, unknown>))) {
		throw new Error(`Primary key '${primaryKeyName}' does not exist in the provided object`)
	}

	let row: Row
	if (config.sendRawData) {
		row = data as Row
	} else {
		row = buildDataToApi(config, data as Record<string, unknown>, dataSchema, false)
	}

	const response = await makeRequest(credentials, clientConfig, config, schemaId, 'Delete', row, properties)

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
