export function toJson(value: string | undefined): unknown {
	if (value === undefined) {
		return undefined
	}
	if (value.trim() === '') {
		return undefined
	}

	return JSON.parse(value)
}
