import type { Config } from './types/Config.ts'

const buildConfig = (env: NodeJS.ProcessEnv = process.env): Config => {
  const requireEnv = (key: string): string => {
    if (env[key]) {
      return env[key]
    } else {
      throw new Error(`required env '${key}' is not provided`)
    }
  }

  const server: Config['server'] = {
    cors: env['CORS'] ?? '*',
    port: Number(env['PORT']) || 8080,
  }

  const databaseUrl: Config['databaseUrl'] = requireEnv('DATABASE_URL')

  const defaultAdmin: Config['defaultAdmin'] = {
    email: env['DEFAULT_ADMIN_EMAIL'],
    name: env['DEFAULT_ADMIN_NAME'],
    password: env['DEFAULT_ADMIN_PASSWORD'],
  }

  const auth: Config['auth'] = {
    accessTokenExpiryMinute: Number(env['ACCESS_TOKEN_EXPIRY_MINUTE']) || 60,
    refreshTokenExpiryMinute: Number(env['REFRESH_TOKEN_EXPIRY_MINUTE']) || 600,
    salt: Number(env['SALT']) || 10,
    secretKey: requireEnv('SECRET_KEY'),
  }

  return {
    auth,
    databaseUrl,
    defaultAdmin,
    server,
  }
}

export const config = buildConfig()
