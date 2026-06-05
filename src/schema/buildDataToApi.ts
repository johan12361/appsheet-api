import { toString } from './buildDataToApi/toString.js'
import { toBool } from './buildDataToApi/toBool.js'
import { toInteger } from './buildDataToApi/toInteger.js'
import { toNumber } from './buildDataToApi/toNumber.js'
import { toDate } from './buildDataToApi/toDate.js'
import { toArray } from './buildDataToApi/toArray.js'
import { toJson } from './buildDataToApi/toJson.js'

import type { Row } from '../types/request.js'
import type { Config } from '../types/client.js'
import type { ObjectData, BasicTypes, Data } from '../types/objectData.js'

type BuildValueFunctions = Record<
  BasicTypes,
  (valueSchema: Data, value: unknown) => string | number | boolean | undefined
>

const BUILDS: BuildValueFunctions = {
  string: toString,
  number: toNumber,
  integer: toInteger,
  boolean: toBool,
  array: toArray,
  date: toDate,
  json: toJson
}

export function buildDataToApi(
  config: Config,
  data: Record<string, unknown>,
  schema: ObjectData,
  setDefault: boolean = true
): Row {
  const row: Row = {}

  for (const [key, value] of Object.entries(schema)) {
    const itemKey = 'key' in value && value.key ? value.key : key
    const content = data[key]
    const noValue = content === undefined
    const hasDefault = 'default' in value && value.default !== undefined

    if (noValue && !(setDefault && hasDefault)) {
      continue
    }

    if (value.type === 'object') {
      const subData = buildDataToApi(config, content as Record<string, unknown>, value.properties, setDefault)

      if (Object.keys(subData).length > 0) {
        Object.assign(row, subData)
      }
    } else {
      if (content === null && value.nullable) {
        row[itemKey] = ''
        continue
      }

      const buildFn = BUILDS[value.type]
      if (buildFn) {
        const builtValue = buildFn(value, content)
        if (builtValue !== undefined) {
          row[itemKey] = builtValue
        }
      }
    }
  }

  return row
}
