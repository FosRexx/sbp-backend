import { Message } from '#common'
import { favouritedPropertyRepo } from '#database'
import z from 'zod'
import { prismaErrorHandler } from '../../database/error-handler.ts'
import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'post',
  path: '/favourites/:propertyId',
  auth: true,
  schema: z.object({ params: z.object({ propertyId: z.cuid2() }) }),
  handler: async (req, res) => {
    const { propertyId } = req.params

    const favouritedProperty = await favouritedPropertyRepo
      .create(
        {
          property: { connect: { id: propertyId } },
          user: { connect: { id: req.user.sub } },
        },
        { include: { property: true, user: true } },
      )
      .catch(prismaErrorHandler(Message.FAVOURITES))

    res.success(favouritedProperty)
  },
})
