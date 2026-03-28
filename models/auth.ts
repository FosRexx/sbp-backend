import type { User } from './user.ts'

export interface AuthPayload extends User {
  exp: number
  jti: string
  typ: 'access' | 'refresh'
}
