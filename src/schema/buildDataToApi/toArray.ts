import { toString } from './toString.js'
import { toDate } from './toDate.js'
import { toInteger } from './toInteger.js'
import { toNumber } from './toNumber.js'

import type { ArrayData, Data } from '../../types/objectData.js'

const HANDLED = {
  string: toString,
  number: toNumber,
  integer: toInteger,
  date: toDate
}

export function toArray(valueSchema: Data, value: unknown): string | undefined {
  if (valueSchema.type !== 'array') {
    return undefined
  }

  const result = convert(valueSchema, value)
  if (result !== undefined) {
    return result
  }

  if ('default' in valueSchema) {
    let defaultValue = valueSchema.default
    if (typeof defaultValue === 'function') {
      defaultValue = defaultValue()
    }
    return convert(valueSchema, defaultValue)
  }

  return undefined
}

function convert(valueSchema: ArrayData, value: unknown): string | undefined {
  const revertValueFunction = HANDLED[valueSchema.itemType]
  if (!revertValueFunction) {
    return undefined
  }

  const items = (Array.isArray(value) ? value : [value])
    .map((item) => {
      const revertedValue = revertValueFunction(valueSchema, item)
      if (revertedValue === undefined || revertedValue === null) {
        return undefined
      }
      return String(revertedValue)
    })
    .filter((item) => item !== undefined)

  return items.join(' , ')
}
