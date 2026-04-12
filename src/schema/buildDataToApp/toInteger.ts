export function toInteger(value: string | undefined): number | undefined {
  if (value === undefined) {
    return undefined
  }

  const result = Number(value)
  if (Number.isNaN(result) || value === null || value === '') {
    return undefined
  }
  return Math.trunc(result)
}
