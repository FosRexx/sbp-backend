export interface Config {
  server: {
    cors: string
    port: number
  }
  databaseUrl: string
  defaultAdmin: {
    email: string | undefined
    name: string | undefined
    password: string | undefined
  }
  auth: {
    accessTokenExpiryMinute: number
    refreshTokenExpiryMinute: number
    salt: number
    secretKey: string
  }
}
