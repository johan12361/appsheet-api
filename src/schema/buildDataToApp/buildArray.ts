import { toInteger } from './toInteger.js'
import { toNumber } from './toNumber.js'
import { toString } from './toString.js'
import { toDate } from './toDate.js'

import type { Config } from '../../types/client.js'
import type { Data } from '../../types/objectData.js'

const HANDLED = {
  string: toString,
  number: toNumber,
  integer: toInteger,
  date: toDate
}

export function ToArray(
  value: string | undefined,
  config: Config,
  valueSchema: Data
): (string | number | boolean | Date)[] {
  if (value === undefined || value === null || value === '') {
    return []
  }

  const items = value
    .split(' , ')
    .map((item) => processItem(item, config, valueSchema))
    .filter((v) => v !== undefined)

  return items
}

function processItem(
  value: string | undefined,
  config: Config,
  valueSchema: Data
): string | number | boolean | Date | undefined {
  if (valueSchema.type !== 'array' || value === undefined) {
    return undefined
  }
  const buildValueFunction = HANDLED[valueSchema.itemType]

  if (buildValueFunction) {
    return buildValueFunction(value.trim(), config)
  }

  return undefined
}
