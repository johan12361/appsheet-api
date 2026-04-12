import { DateTime } from 'luxon'
import type { Config } from '../../types/client.js'

const DATE_FORMATS = ['MM/dd/yyyy HH:mm:ss', 'MM/dd/yyyy HH:mm', 'MM/dd/yyyy']

export function toDate(value: string | undefined, config: Config): Date | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }

  let timezone = config.timezone
  if (!timezone) {
    timezone = 'UTC'
  }

  for (const format of DATE_FORMATS) {
    const dt = DateTime.fromFormat(value, format, { zone: timezone })
    if (dt.isValid) {
      return dt.toJSDate()
    }
  }

  const isoDt = DateTime.fromISO(value, { zone: timezone })
  if (isoDt.isValid) {
    return isoDt.toJSDate()
  }

  return undefined
}
