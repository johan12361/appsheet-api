import { describe, it, expect } from 'bun:test'
import { toStr } from '../../../src/schema/buildDataToApp/toString.js'

describe('buildDataToApp/toString', () => {
	it('returns the string value', () => {
		expect(toStr('hello')).toBe('hello')
	})

	it('returns undefined for empty string', () => {
		expect(toStr('')).toBeUndefined()
	})

	it('returns undefined for whitespace-only string', () => {
		expect(toStr('   ')).toBeUndefined()
	})

	it('returns undefined for undefined', () => {
		expect(toStr(undefined)).toBeUndefined()
	})
})
