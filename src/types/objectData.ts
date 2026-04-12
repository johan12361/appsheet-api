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

export type Data = StringData | NumberData | IntegerData | BooleanData | ArrayData | DateData | ObjectDataType

export type BasicTypes = 'string' | 'number' | 'integer' | 'boolean' | 'array' | 'date'

export interface ObjectData {
  [key: string]: Data
}
