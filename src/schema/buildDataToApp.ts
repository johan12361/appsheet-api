import { toString } from './buildDataToApp/toString.js'
import { toBool } from './buildDataToApp/toBool.js'
import { toNumber } from './buildDataToApp/toNumber.js'
import { toInteger } from './buildDataToApp/toInteger.js'
import { ToArray } from './buildDataToApp/buildArray.js'
import { toDate } from './buildDataToApp/toDate.js'
import { toJson } from './buildDataToApp/toJson.js'

import type { Config } from '../types/client.js'
import type { ObjectData, Data, BasicTypes } from '../types/objectData.js'
import type { AppsheetData } from '../types/request.js'

type BuildValueFunctions = Record<
  BasicTypes,
  (
    value: string | undefined,
    config: Config,
    valueSchema: Data
  ) => string | number | boolean | Array<unknown> | Date | undefined
>

const BUILDS: BuildValueFunctions = {
  string: toString,
  number: toNumber,
  integer: toInteger,
  boolean: toBool,
  date: toDate,
  array: ToArray,
  json: toJson
}

export function buildDataToApp<T>(config: Config, item: AppsheetData, schema: ObjectData): T {
  const data: Partial<T> = {}

  for (const [key, valueSchema] of Object.entries(schema)) {
    const itemKey = 'key' in valueSchema && valueSchema.key ? valueSchema.key : key

    if (valueSchema.type === 'object') {
      const subData = buildDataToApp<T>(config, item, valueSchema.properties)
      data[key as keyof T] = subData as T[keyof T]
    } else {
      const itemValue = item[itemKey]
      if (itemValue === undefined) {
        continue
      }

      const value = getStringValue(itemValue)
      const buildFn = BUILDS[valueSchema.type]
      if (buildFn) {
        const builtValue = buildFn(value, config, valueSchema)
        if (builtValue !== undefined) {
          data[key as keyof T] = builtValue as T[keyof T]
        }

        //conversion is undefined but field is nullable, set to null
        else if (builtValue === undefined && valueSchema.nullable) {
          data[key as keyof T] = null as T[keyof T]
        }
      }
    }
  }

  return data as T
}

// Helper function to handle special case where value is a JSON string containing Url and LinkText
function getStringValue(value: string): string | undefined {
  let result = value

  if (value.includes('Url') && value.includes('LinkText')) {
    try {
      const json = JSON.parse(value)
      result = json.Url
    } catch {
      return value
    }
  }

  return result.trim() || undefined
}
