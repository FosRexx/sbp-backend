import { Message } from '#common'
import { userRepo } from '#database'
import z from 'zod'
import { prismaErrorHandler } from '../../database/error-handler.ts'
import { hashPassword } from '../lib/auth.ts'
import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'post',
  path: '/auth/register',
  auth: false,
  schema: z.object({
    body: z.object({
      name: z.string({ error: Message.REQUIRED.NAME }).trim(),
      email: z.email({ error: Message.REQUIRED.EMAIL }).trim(),
      password: z.string({ error: Message.REQUIRED.PASSWORD }),
    }),
  }),
  handler: async (req, res) => {
    const { email, name, password } = req.body

    const passwordHash = await hashPassword(password)

    // Create a buyer
    const user = await userRepo
      .create({ email, name, password: passwordHash })
      .catch(prismaErrorHandler(Message.USER))

    res.location(`/users/${user.id}`)
    res.success(user)
  },
})
