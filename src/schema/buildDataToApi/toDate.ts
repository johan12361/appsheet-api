import type { Data } from '../../types/objectData.js'

export function toDate(valueSchema: Data, value: unknown): string | undefined {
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
  if (val instanceof Date) {
    return buildDateString(val)
  }
  return undefined
}

function buildDateString(date: Date): string {
  return date.toISOString().replace('T', ' ').slice(0, 19)
}
