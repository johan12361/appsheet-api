import type { Data } from '../../types/objectData.js'

export function toInteger(valueSchema: Data, value: unknown): number | undefined {
  const result = convert(value)
  if (result !== undefined) {
    return result
  }

  if ('default' in valueSchema) {
    let defaultValue = valueSchema.default
    if (typeof defaultValue === 'function') {
      defaultValue = defaultValue()
    }
    return convert(defaultValue)
  }

  return undefined
}

function convert(val: unknown): number | undefined {
  const result = Number(val)
  if (Number.isNaN(result) || val === null || val === '') {
    return undefined
  }
  return Math.trunc(result)
}
