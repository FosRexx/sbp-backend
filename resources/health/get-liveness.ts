import { defineResource } from '../lib/resource.ts'

export default defineResource({
  method: 'get',
  path: '/health',
  auth: false,
  handler: (_req, res) => {
    res.success({ status: 'UP' })
  },
})
