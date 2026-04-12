export type Row = Record<string, string | number | boolean>

export interface Properties {
  Selector?: string
  UserSettings?: Record<string, string>
  [key: string]: unknown
}

// formato transformado de los datos desde Appsheet
export type AppsheetData = {
  [key: string]: string | undefined
}
