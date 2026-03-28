import { HTTPBadRequestError } from '#common'
import type { Handler } from 'express'
import { ZodError, ZodObject } from 'zod'

export const validate =
  (schema: ZodObject): Handler =>
  (req, _res, next) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      })
      next()
    } catch (error) {
      switch (true) {
        case error instanceof ZodError:
          throw new HTTPBadRequestError(error.issues[0]?.message)
        default:
          throw error
      }
    }
  }
