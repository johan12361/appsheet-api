export function toString(value: string | undefined): string | undefined {
  if (value === undefined) {
    return undefined
  }
  if (value.trim() === '') {
    return undefined
  }
  return value
}
