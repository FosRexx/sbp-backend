import { Config, HTTPUnauthorizedError, Message } from '#common'
import type { AuthPayload } from '#models'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'
import jwt from 'jsonwebtoken'

export const hashPassword = async (password: string) =>
  await bcrypt.hash(password, Config.auth.salt)

export const verifyPassword = async (password: string, passwordHash: string) =>
  await bcrypt.compare(password, passwordHash)

export const buildPayload = (
  data: Omit<AuthPayload, 'exp' | 'jti'>,
): AuthPayload => {
  return {
    ...data,
    jti: randomUUID(),
    /* exp is in seconds */
    exp: Math.ceil(
      Date.now() / 1000 +
        (data.typ === 'access'
          ? Config.auth.accessTokenExpiryMinute
          : Config.auth.refreshTokenExpiryMinute) *
          60,
    ),
  }
}

export const createToken = (
  payload: AuthPayload,
  key: string = Config.auth.secretKey,
): string => jwt.sign(payload, key)

export const verifyToken = <T extends object | jwt.JwtPayload>(
  token: string,
  key: string = Config.auth.secretKey,
) => {
  try {
    return jwt.verify(token, key) as T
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
}
