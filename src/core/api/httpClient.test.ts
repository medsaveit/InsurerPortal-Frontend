import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/core/config/env', () => ({ env: { apiBaseUrl: 'http://api.test' } }))

import { ApiError } from './apiError'
import { http, setAccessToken, setUnauthorizedHandler } from './httpClient'

function mockFetch(response: Response) {
  const fetchMock = vi.fn().mockResolvedValue(response)
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

afterEach(() => {
  vi.unstubAllGlobals()
  setAccessToken(null)
  setUnauthorizedHandler(null)
})

describe('http', () => {
  it('query params lagata hai aur khaali values chhod deta hai', async () => {
    const fetchMock = mockFetch(Response.json({ ok: true }))
    await http.get('/api/v1/x', { query: { a: 1, b: '', c: undefined } })
    expect(String(fetchMock.mock.calls[0][0])).toContain('/api/v1/x?a=1')
    expect(String(fetchMock.mock.calls[0][0])).not.toContain('b=')
  })

  it('token ho to Authorization header bhejta hai', async () => {
    const fetchMock = mockFetch(Response.json({}))
    setAccessToken('abc')
    await http.get('/api/v1/x')
    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe('Bearer abc')
  })

  it('ProblemDetails ko ApiError mein badalta hai', async () => {
    mockFetch(Response.json({ title: 'Not found', detail: 'Claim nahi mila' }, { status: 404 }))
    const error = await http.get('/api/v1/x').catch((e: unknown) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect((error as ApiError).isNotFound).toBe(true)
    expect((error as ApiError).message).toBe('Claim nahi mila')
  })

  it('token wali request par 401 aaye to unauthorized handler chalta hai', async () => {
    mockFetch(Response.json({ title: 'Unauthorized' }, { status: 401 }))
    const handler = vi.fn()
    setUnauthorizedHandler(handler)
    setAccessToken('expired')
    await expect(http.get('/api/v1/x')).rejects.toBeInstanceOf(ApiError)
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('bina token ke 401 (jaise login ka galat password) par handler nahi chalta', async () => {
    mockFetch(Response.json({ title: 'Unauthorized', detail: 'Invalid' }, { status: 401 }))
    const handler = vi.fn()
    setUnauthorizedHandler(handler)
    await expect(http.post('/api/v1/auth/lic-ho/login', {})).rejects.toBeInstanceOf(ApiError)
    expect(handler).not.toHaveBeenCalled()
  })
})
