import { HTTPUnauthorizedError, Message } from '#common'
import { sessionRepo, userRepo } from '#database'
import type { UserRole } from '#models'
import z from 'zod'
import { buildPayload, createToken, verifyPassword } from '../lib/auth.ts'
import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'post',
  path: '/auth/login',
  auth: false,
  schema: z.object({
    body: z.object({
      email: z.email({ error: Message.REQUIRED.EMAIL }).trim(),
      password: z.string({ error: Message.REQUIRED.PASSWORD }),
    }),
  }),
  handler: async (req, res) => {
    const { email, password } = req.body

    const user = await userRepo.getByEmail(email, {
      select: { id: true, password: true, role: true },
    })

    if (!user) throw new HTTPUnauthorizedError(Message.WRONG_CRED)

    const passwordVerified = await verifyPassword(password, user.password)

    if (!passwordVerified) throw new HTTPUnauthorizedError(Message.WRONG_CRED)

    const accessPayload = buildPayload({
      role: <UserRole>user.role,
      sub: user.id,
      typ: 'access',
    })
    const accessToken = createToken(accessPayload)

    const refreshPayload = buildPayload({
      role: <UserRole>user.role,
      sub: user.id,
      typ: 'refresh',
    })
    const refreshToken = createToken(refreshPayload)

    await sessionRepo.create({
      user: { connect: { id: user.id } },
      expiresAt: new Date(refreshPayload.exp * 1000),
      ip: req.ip ?? null,
      refreshTokenId: refreshPayload.jti,
    })

    res.success({ accessToken, refreshToken })
  },
})
