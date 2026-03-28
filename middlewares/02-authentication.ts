import {
  Config,
  HTTPBadRequestError,
  HTTPUnauthorizedError,
  Message,
} from '#common'
import type { User } from '#models'
import type { Handler } from 'express'
import jwt from 'jsonwebtoken'

declare global {
  namespace Express {
    interface Request {
      readonly user: User
    }
  }
}

export const authenticate: Handler = (req, _res, next) => {
  const authorization = req.headers.authorization

  if (!authorization)
    throw new HTTPUnauthorizedError(Message.MISSING.AUTH_HEADER)

  const [scheme, token] = authorization.split(' ')

  if (scheme !== 'Bearer')
    throw new HTTPUnauthorizedError(Message.AUTH_TYPE_NOT_SUPPORTED)

  if (!token) throw new HTTPBadRequestError(Message.MISSING.AUTH_TOKEN)

  delete req.headers.authorization

  try {
    // @ts-expect-error: *
    req.user = jwt.verify(token, Config.auth.secretKey) as User
  } catch (error) {
    switch (true) {
      case error instanceof jwt.TokenExpiredError:
        throw new HTTPUnauthorizedError(Message.EXPIRED.TOKEN)
      case error instanceof jwt.JsonWebTokenError:
        throw new HTTPUnauthorizedError(Message.JWT_ERROR)
      default:
        throw new HTTPUnauthorizedError()
    }
  }

  next()
}
