import { describe, it, expect } from 'vitest'
import catchError from '../../src/utils/catchError.js'

describe('catchError', () => {
  it('returns [null, data] when promise resolves', async () => {
    const [error, data] = await catchError(Promise.resolve('ok'))
    expect(error).toBeNull()
    expect(data).toBe('ok')
  })

  it('returns [Error, null] when promise rejects', async () => {
    const err = new Error('something went wrong')
    const [error, data] = await catchError(Promise.reject(err))
    expect(error).toBe(err)
    expect(data).toBeNull()
  })

  it('wraps non-Error rejections as Error', async () => {
    const [error, data] = await catchError(Promise.reject('string error'))
    expect(error).toBe('string error')
    expect(data).toBeNull()
  })
})
