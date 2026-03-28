import { Message } from '#common'
import { sessionRepo } from '#database'
import type { AuthPayload, UserRole } from '#models'
import z from 'zod'
import { prismaErrorHandler } from '../../database/error-handler.ts'
import { buildPayload, createToken, verifyToken } from '../lib/auth.ts'
import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'post',
  path: '/auth/refresh',
  auth: false,
  schema: z.object({
    body: z.object({
      refreshToken: z
        .jwt()
        .nonoptional({ error: Message.REQUIRED.REFRESH_TOKEN }),
    }),
  }),
  handler: async (req, res) => {
    const { jti, role, sub } = verifyToken<AuthPayload>(req.body.refreshToken)

    await sessionRepo
      .getByRTIDOT(jti)
      .catch(prismaErrorHandler(Message.SESSION))

    const accessPayload = buildPayload({
      role: <UserRole>role,
      sub,
      typ: 'access',
    })
    const accessToken = createToken(accessPayload)

    const refreshPayload = buildPayload({
      role: <UserRole>role,
      sub,
      typ: 'refresh',
    })
    const refreshToken = createToken(refreshPayload)

    await sessionRepo
      .updateByRTID(jti, {
        expiresAt: new Date(refreshPayload.exp * 1000),
        ip: req.ip ?? null,
        refreshTokenId: refreshPayload.jti,
      })
      .catch(prismaErrorHandler(Message.SESSION))

    res.success({ accessToken, refreshToken })
  },
})
