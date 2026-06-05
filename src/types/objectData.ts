export interface StringData {
  type: 'string'
  key?: string
  nullable?: boolean
  primary?: true
  default?: string | (() => string)
}

export interface NumberData {
  type: 'number'
  key?: string
  nullable?: boolean
  primary?: true
  default?: number | (() => number)
}

export interface IntegerData {
  type: 'integer'
  key?: string
  nullable?: boolean
  primary?: true
  default?: number | (() => number)
}

export interface BooleanData {
  type: 'boolean'
  key?: string
  nullable?: boolean
  primary?: true
  default?: boolean | (() => boolean)
}

export interface DateData {
  type: 'date'
  key?: string
  nullable?: boolean
  primary?: true
  default?: Date | (() => Date)
}

type JSONArray = Array<JSONValue>
type JSONObject = { [key: string]: JSONValue }
type JSONValue = string | number | boolean | null | JSONObject | JSONArray

export interface JsonData {
  type: 'json'
  key?: string
  nullable?: boolean
  default?: JSONValue | (() => JSONValue)
}

export interface ArrayData {
  type: 'array'
  key?: string
  nullable?: boolean
  itemType: 'string' | 'number' | 'integer' | 'date'
  default?:
    | StringData['default']
    | NumberData['default']
    | IntegerData['default']
    | BooleanData['default']
    | DateData['default']
}

export interface ObjectDataType {
  type: 'object'
  properties: { [key: string]: DistributiveOmit<Data, 'primary'> }
  nullable?: boolean
}

export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

export type Data =
  | StringData
  | NumberData
  | IntegerData
  | BooleanData
  | ArrayData
  | DateData
  | ObjectDataType
  | JsonData

export type BasicTypes = 'string' | 'number' | 'integer' | 'boolean' | 'array' | 'date' | 'json'

export interface ObjectData {
  [key: string]: Data
}
