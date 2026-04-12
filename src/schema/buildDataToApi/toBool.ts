import type { Data } from '../../types/objectData.js'

export function toBool(valueSchema: Data, value: unknown): boolean | undefined {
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

function convert(val: unknown): boolean | undefined {
  if (val === undefined || val === null) {
    return undefined
  }
  return Boolean(val)
}
