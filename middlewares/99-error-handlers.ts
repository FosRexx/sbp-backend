import {
  HTTPClientError,
  HTTPNotFoundError,
  HTTPStatus,
  Message,
} from '#common'
import type { ErrorRequestHandler, Router } from 'express'

const handle404Error = () => {
  throw new HTTPNotFoundError(Message.NOT_FOUND)
}

const handleClientErrors: ErrorRequestHandler = (err, req, res, next) => {
  if (err instanceof HTTPClientError) {
    console.error(
      `${req.method.toUpperCase()}: ${req.path} client error ${err.message}`,
      err,
    )

    res.error(err.message, err.statusCode, err.errors)
  } else {
    next(err)
  }
}

const handleServerErrors: ErrorRequestHandler = (err, req, res, _next) => {
  console.error(
    `${req.method.toUpperCase()}: ${req.path} server error ${err.message}`,
    err,
  )
  res.error(
    Message.INTERNAL_SERVER_ERROR,
    HTTPStatus.INTERNAL_SERVER_ERROR,
    err,
  )
}

export const registerErrorHandlers = (router: Router) => {
  router.use(handle404Error)
  router.use(handleClientErrors)
  router.use(handleServerErrors)
}
