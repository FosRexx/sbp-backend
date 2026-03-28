import type {
  UserCreateArgs,
  UserCreateInput,
  UserDefaultArgs,
  UserGetPayload,
} from '../prisma/generated/models.ts'
import { prisma } from '../prisma/index.ts'

class UserRepository {
  private context = prisma.user

  async create<I extends UserDefaultArgs>(data: UserCreateInput, input?: I) {
    const args: UserCreateArgs = {
      data,
      ...(input && { ...input }),
    }

    return (await this.context.create(args)) as UserGetPayload<I>
  }
}

export const userRepo = new UserRepository()
