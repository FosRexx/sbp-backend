import { Message } from '#common'
import { favouritedPropertyRepo } from '#database'
import z from 'zod'
import { prismaErrorHandler } from '../../database/error-handler.ts'
import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'delete',
  path: '/favourites/:propertyId',
  auth: true,
  schema: z.object({ params: z.object({ propertyId: z.cuid2() }) }),
  handler: async (req, res) => {
    const { propertyId } = req.params

    await favouritedPropertyRepo
      .deleteById({ propertyId, userId: req.user.sub })
      .catch(prismaErrorHandler(Message.FAVOURITES))

    res.noContent()
  },
})
