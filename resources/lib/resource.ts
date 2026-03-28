import type { Request, Response } from 'express'
import type { ZodObject, ZodRawShape, z } from 'zod'

export interface ResourceConfig<
  T extends ZodObject<ZodRawShape> = ZodObject<ZodRawShape>,
> {
  path: string
  method: 'get' | 'post' | 'put' | 'delete' | 'patch'
  schema?: T
  auth?: boolean
  handler: (
    req: Request<
      z.infer<T>['params'],
      any,
      z.infer<T>['body'],
      z.infer<T>['query']
    >,
    res: Response,
  ) => Promise<void> | void
}

export const defineResource = <T extends ZodObject<ZodRawShape>>(
  config: ResourceConfig<T>,
) => config
