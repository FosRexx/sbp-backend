import type {
  UserCreateArgs,
  UserCreateInput,
  UserDefaultArgs,
  UserFindUniqueArgs,
  UserFindUniqueOrThrowArgs,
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

  async getByEmail<I extends UserDefaultArgs>(email: string, input?: I) {
    const args: UserFindUniqueArgs = {
      where: { email },
      ...(input && { ...input }),
    }

    return (await this.context.findUnique(args)) as UserGetPayload<I> | null
  }

  async getByIdOT<I extends UserDefaultArgs>(id: string, input?: I) {
    const args: UserFindUniqueOrThrowArgs = {
      where: { id },
      ...(input && { ...input }),
    }

    return (await this.context.findUniqueOrThrow(args)) as UserGetPayload<I>
  }
}

export const userRepo = new UserRepository()
