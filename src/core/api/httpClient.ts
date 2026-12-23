import { env } from '@/core/config/env'
import { ApiError, type ValidationErrors } from './apiError'

type Query = Record<string, string | number | boolean | undefined | null>

type RequestOptions = {
  query?: Query
  body?: unknown
  signal?: AbortSignal
}

type ProblemDetails = {
  title?: string
  detail?: string
  errors?: ValidationErrors
}

let accessToken: string | null = null
let onUnauthorized: (() => void) | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler
}

function buildUrl(path: string, query?: Query) {
  const url = new URL(path, env.apiBaseUrl)
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value))
    }
  }
  return url.toString()
}

async function toApiError(response: Response) {
  const problem = (await response.json().catch(() => null)) as ProblemDetails | null
  return new ApiError(
    response.status,
    problem?.title ?? 'Request failed',
    problem?.detail,
    problem?.errors,
  )
}

async function request<T>(method: string, path: string, options: RequestOptions = {}) {
  const headers: Record<string, string> = { Accept: 'application/json' }
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`

  const sentWithToken = accessToken !== null
  const response = await fetch(buildUrl(path, options.query), {
    method,
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
  })

  if (response.status === 401 && sentWithToken) onUnauthorized?.()
  if (!response.ok) throw await toApiError(response)
  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}

async function requestBlob(method: string, path: string, options: RequestOptions = {}) {
  const headers: Record<string, string> = {}
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`

  const sentWithToken = accessToken !== null
  const response = await fetch(buildUrl(path, options.query), {
    method,
    headers,
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
  })

  if (response.status === 401 && sentWithToken) onUnauthorized?.()
  if (!response.ok) throw await toApiError(response)
  return response.blob()
}

export const http = {
  get: <T>(path: string, options?: Omit<RequestOptions, 'body'>) => request<T>('GET', path, options),
  post: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>('POST', path, { ...options, body }),
  put: <T>(path: string, body?: unknown, options?: RequestOptions) =>
    request<T>('PUT', path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) => request<T>('DELETE', path, options),
  postBlob: (path: string, body?: unknown, options?: RequestOptions) =>
    requestBlob('POST', path, { ...options, body }),
}
