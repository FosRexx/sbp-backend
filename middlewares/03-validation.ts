import { HTTPBadRequestError } from '#common'
import type { Handler } from 'express'
import { ZodError, ZodObject } from 'zod'

export const validate =
  (schema: ZodObject): Handler =>
  (req, _res, next) => {
    try {
      const parsedData = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      })

      const locations = ['body', 'params', 'query']

      for (const location of locations) {
        const dataToAssign = parsedData[location]

        if (location === 'query') {
          Object.defineProperty(req, location, { value: dataToAssign })
        } else {
          ;(req as any)[location] = dataToAssign
        }
      }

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
