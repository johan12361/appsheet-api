import { describe, it, expect } from 'bun:test'
import { toStr } from '../../../src/schema/buildDataToApi/toString.js'
import type { StringData } from '../../../src/types/objectData.js'

const schema: StringData = { type: 'string' }

describe('buildDataToApi/toString', () => {
	it('converts a string value', () => {
		expect(toStr(schema, 'hello')).toBe('hello')
	})

	it('converts a number to string', () => {
		expect(toStr(schema, 42)).toBe('42')
	})

	it('converts a boolean to string', () => {
		expect(toStr(schema, true)).toBe('true')
	})

	it('returns undefined for null', () => {
		expect(toStr(schema, null)).toBeUndefined()
	})

	it('returns undefined for undefined', () => {
		expect(toStr(schema, undefined)).toBeUndefined()
	})

	it('returns undefined for empty object', () => {
		expect(toStr(schema, {})).toBeUndefined()
	})

	it('uses static default when value is undefined', () => {
		const s: StringData = { type: 'string', default: 'fallback' }
		expect(toStr(s, undefined)).toBe('fallback')
	})

	it('uses function default when value is undefined', () => {
		const s: StringData = { type: 'string', default: () => 'dynamic' }
		expect(toStr(s, undefined)).toBe('dynamic')
	})

	it('JSON.stringify a non-empty object', () => {
		expect(toStr(schema, { a: 1 })).toBe('{"a":1}')
	})

	it('returns undefined for a symbol (unhandled type)', () => {
		expect(toStr(schema, Symbol('x'))).toBeUndefined()
	})
})
