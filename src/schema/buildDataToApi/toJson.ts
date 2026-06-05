import type { Data } from '../../types/objectData.js'

export function toJson(valueSchema: Data, value: unknown): string | undefined {
  const result = convert(value)
  if (result !== undefined) {
    return result
  }

  if ('default' in valueSchema) {
    let defaultValue = valueSchema.default

    if (typeof defaultValue === 'function') {
      defaultValue = JSON.stringify(defaultValue(), null, 2)
    }

    return convert(defaultValue)
  }

  return undefined
}

function convert(val: unknown): string | undefined {
  if (val === null || val === undefined) {
    return undefined
  }

  return JSON.stringify(val, null, 2)
}
