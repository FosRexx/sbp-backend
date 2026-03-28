import { authenticate, validate } from '#middlewares'
import type { Handler, Router } from 'express'
import { glob } from 'fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ResourceConfig } from './lib/resource.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const files = await new Promise<string[]>((resolve, reject) =>
  glob(
    '**/*.ts',
    { cwd: __dirname, exclude: ['index.ts', 'lib/**'] },
    (err, matches) => {
      if (err) reject(err)
      else resolve(matches)
    },
  ),
)

const modules = await Promise.all(files.map((file) => import(`./${file}`)))

const resources: ResourceConfig[] = modules
  .map((mod) => mod.default)
  .filter(Boolean)
  .flat()

export default function registerRoutes(router: Router) {
  resources.forEach((resource) => {
    const middlewares: Handler[] = []

    if (resource.auth) middlewares.push(authenticate)

    if (resource.schema) middlewares.push(validate(resource.schema))

    router[resource.method](resource.path, ...middlewares, resource.handler)

    console.log() // Spacing
    console.log('### Routes ###')
    console.log(`[${resource.method.toUpperCase()}] ${resource.path}`)
    console.log() // Spacing
  })
}
