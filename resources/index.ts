import { authenticate, validate } from '#middlewares'
import type { Handler, Router } from 'express'
import { glob } from 'fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { ResourceConfig } from './lib/resource.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const isTS = import.meta.url.endsWith('.ts')
const extension = isTS ? 'ts' : 'js'

const files = await new Promise<string[]>((resolve, reject) =>
  glob(
    `**/*.${extension}`,
    { cwd: __dirname, exclude: [`index.${extension}`, 'lib/**'] },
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
  console.log() // Spacing
  console.log('### Routes ###')
  resources.forEach((resource) => {
    const middlewares: Handler[] = []

    if (resource.auth) middlewares.push(authenticate)

    if (resource.schema) middlewares.push(validate(resource.schema))

    router[resource.method](resource.path, ...middlewares, resource.handler)

    console.log(`[${resource.method.toUpperCase()}] ${resource.path}`)
  })
  console.log() // Spacing
}
