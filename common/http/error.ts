import { Message } from '../messages.ts'
import { HTTPStatus } from './status.ts'

export abstract class HTTPClientError extends Error {
  readonly statusCode: HTTPStatus = HTTPStatus.BAD_REQUEST

  errors: unknown | undefined

  protected constructor(message: object | string) {
    super(message.toString())
    Object.setPrototypeOf(this, HTTPClientError.prototype)
  }
}

export class HTTPBadRequestError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.BAD_REQUEST

  constructor(
    message: string | object = Message.BAD_REQUEST,
    errors: unknown | undefined = undefined,
  ) {
    super(message)
    this.errors = errors
  }
}

export class HTTPUnauthorizedError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.UNAUTHORIZED

  constructor(message: string | object = Message.UNAUTHORIZED) {
    super(message)
  }
}

export class HTTPForbiddenError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.FORBIDDEN

  constructor(message: string | object = Message.FORBIDDEN) {
    super(message)
  }
}

export class HTTPNotFoundError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.NOT_FOUND

  constructor(message: string | object = Message.NOT_FOUND) {
    super(message)
  }
}

export class HTTPConflictError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.CONFLICT

  constructor(message: string | object = Message.CONFLICT) {
    super(message)
  }
}

export class HTTPContentTooLargeError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.CONTENT_TOO_LARGE

  constructor(message: string | object = Message.CONTENT_TOO_LARGE) {
    super(message)
  }
}

export class HTTPUnprocessableContentError extends HTTPClientError {
  override readonly statusCode = HTTPStatus.UNPROCESSABLE_CONTENT

  constructor(
    message: string | object = Message.UNPROCESSABLE_CONTENT,
    errors: unknown | undefined = undefined,
  ) {
    super(message)
    this.errors = errors
  }
}
