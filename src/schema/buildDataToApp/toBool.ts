const TRUE_VALUES = new Set(['true', '1', 'yes', 'on', 'y'])

export function toBool(value: string | undefined): boolean | undefined {
  if (value === undefined) {
    return undefined
  }
  return TRUE_VALUES.has(value.toLowerCase())
}
