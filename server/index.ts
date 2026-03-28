import { Config } from '#common'
import {
  registerErrorHandlers,
  registerTopLevelMiddlewares,
} from '#middlewares'
import registerRoutes from '#resources'
import type { Application } from 'express'
import express from 'express'
import http from 'http'

function setupMiddlewares(router: Application) {
  registerTopLevelMiddlewares(router)
  registerRoutes(router)
  registerErrorHandlers(router)
}

export function startServer() {
  const app = express()
  const server = http.createServer(app)

  setupMiddlewares(app)

  server.listen(Config.server.port, () => {
    console.info(`Server started on port ${Config.server.port}`)
  })
}
