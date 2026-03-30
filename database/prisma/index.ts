import { Config } from '#common'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from './generated/client.ts'

const connectionString = Config.databaseUrl

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({
  adapter,
  omit: { user: { password: false } },
})

export { prisma }
