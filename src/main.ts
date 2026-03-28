import { Config } from '#common'
import { startServer } from '#server'

process.on('uncaughtException', (e) => {
  console.error('uncaughtException ', e.message, e)
  process.exit(1)
})

process.on('unhandledRejection', (e) => {
  console.error('unhandledRejection ', e)
  process.exit(1)
})

const tearDown = async () => process.exit()

process.on('SIGINT', tearDown)
process.on('SIGUSR1', tearDown)
process.on('SIGUSR2', tearDown)
process.on('SIGTERM', tearDown)

function main() {
  console.info('starting with config')
  console.info(JSON.stringify(Config, null, 4))

  startServer()
}

main()
