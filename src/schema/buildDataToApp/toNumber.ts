export function toNumber(value: string | undefined): number | undefined {
  if (value === undefined) {
    return undefined
  }
  const numValue = Number(value)
  if (Number.isNaN(numValue)) {
    return undefined
  }
  return numValue
}
