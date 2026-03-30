import type {
  PropertyCreateArgs,
  PropertyCreateInput,
  PropertyDefaultArgs,
  PropertyFindUniqueOrThrowArgs,
  PropertyGetPayload,
  PropertyWhereInput,
} from '../prisma/generated/models.ts'
import { prisma } from '../prisma/index.ts'

class PropertyRepository {
  private context = prisma.property

  async count(where: PropertyWhereInput = {}) {
    return await this.context.count({ where })
  }

  async create<I extends PropertyDefaultArgs>(
    data: PropertyCreateInput,
    input?: I,
  ) {
    const args: PropertyCreateArgs = {
      data,
      ...(input && { ...input }),
    }

    return (await this.context.create(args)) as PropertyGetPayload<I>
  }

  async getByIdOT<I extends PropertyDefaultArgs>(id: string, input?: I) {
    const args: PropertyFindUniqueOrThrowArgs = {
      where: { id },
      ...(input && { ...input }),
    }

    return (await this.context.findUniqueOrThrow(args)) as PropertyGetPayload<I>
  }

  async paginate(opts: {
    pageNo: number
    pageSize: number
    where?: PropertyWhereInput
    currentUserId?: string
  }) {
    const { pageNo, pageSize, where = {}, currentUserId } = opts
    const skip = (pageNo - 1) * pageSize

    return await this.context.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: [{ updatedAt: 'desc' }, { id: 'asc' }],
      include: {
        favouritedBy: currentUserId
          ? { where: { userId: currentUserId } }
          : false,
      },
    })
  }
}

export const propertyRepo = new PropertyRepository()
