export type ValidationErrors = Record<string, string[]>

export class ApiError extends Error {
  readonly status: number
  readonly title: string
  readonly errors?: ValidationErrors

  constructor(status: number, title: string, detail?: string, errors?: ValidationErrors) {
    super(detail ?? title)
    this.name = 'ApiError'
    this.status = status
    this.title = title
    this.errors = errors
  }

  get isUnauthorized() {
    return this.status === 401
  }

  get isForbidden() {
    return this.status === 403
  }

  get isNotFound() {
    return this.status === 404
  }
}
