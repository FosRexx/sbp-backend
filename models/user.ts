export enum UserRole {
  ADMIN = 'ADMIN',
  BUYER = 'BUYER',
}

export interface User {
  sub: string
  role: UserRole
}
