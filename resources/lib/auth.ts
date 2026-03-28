import { Config } from '#common'
import bcrypt from 'bcryptjs'

export const hashPassword = async (password: string) =>
  bcrypt.hashSync(password, Config.auth.salt)
