import type { Data } from '../../types/objectData.js'

export function toString(valueSchema: Data, value: unknown): string | undefined {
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

function convert(val: unknown): string | undefined {
  if (val === null || val === undefined) {
    return undefined
  }

  if (typeof val === 'object') {
    if (Object.keys(val).length === 0) {
      return undefined
    }
    return JSON.stringify(val, null, 0)
  }

  if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
    return String(val)
  }

  return undefined
}
