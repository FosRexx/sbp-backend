import compression from 'compression'
import cors from 'cors'
import { json, Router, urlencoded } from 'express'
import { dataResponse } from './00-data-response.ts'

export function registerTopLevelMiddlewares(router: Router) {
  router.use(cors())
  router.use(compression())
  router.use(urlencoded({ extended: true }))
  router.use(json())
  router.use(dataResponse())
}
