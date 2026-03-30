import { propertyRepo } from '#database'
import type { PaginationRes } from '#models'
import z from 'zod'
import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'get',
  path: '/properties',
  auth: true,
  schema: z.object({
    query: z.object({
      page_no: z
        .string()
        .transform((val) => Number(val))
        .default(1),
      page_size: z
        .string()
        .transform((val) => (Number(val) > 50 ? 50 : Number(val)))
        .default(20),
    }),
  }),
  handler: async (req, res) => {
    const { page_no, page_size } = req.query

    const [count, properties] = await Promise.all([
      propertyRepo.count(),
      propertyRepo.paginate({
        pageNo: page_no,
        pageSize: page_size,
        currentUserId: req.user.sub,
      }),
    ])

    const items = properties.map((property) => {
      const { favouritedBy, ...rest } = property
      const isFav = favouritedBy.length > 0
      return { ...rest, isFav }
    })

    const totalPages = Math.ceil(count / page_size)
    const hasNextPage = page_no < totalPages
    const hasPrevPage = page_no > 1 && page_no <= totalPages + 1

    res.success<PaginationRes<typeof items>>({
      count: count,
      hasNextPage,
      hasPrevPage,
      items,
      pageNo: page_no,
      pageSize: page_size,
      totalPages,
    })
  },
})
