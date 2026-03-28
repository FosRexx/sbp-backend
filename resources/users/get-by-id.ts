import { Message } from '#common'
import { userRepo } from '#database'
import z from 'zod'
import { prismaErrorHandler } from '../../database/error-handler.ts'
import { defineResource } from '../lib/resource.ts'

const self = 'me'

export default defineResource({
  method: 'get',
  path: '/users/:id',
  auth: true,
  schema: z.object({
    params: z.object({
      id: z.cuid2({ error: Message.INVALID.CUID }).or(z.literal(self)),
    }),
  }),
  handler: async (req, res) => {
    let { id } = req.params

    if (id === self) id = req.user.sub

    const user = await userRepo
      .getByIdOT(id)
      .catch(prismaErrorHandler(Message.USER))

    res.success(user)
  },
})
