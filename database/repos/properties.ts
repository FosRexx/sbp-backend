import type {
  PropertyCreateArgs,
  PropertyCreateInput,
  PropertyDefaultArgs,
  PropertyFindManyArgs,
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
  }) {
    const { pageNo, pageSize, where = {} } = opts
    const skip = (pageNo - 1) * pageSize
    const args: PropertyFindManyArgs = {
      where,
      skip,
      take: pageSize,
      orderBy: [{ updatedAt: 'desc' }, { id: 'asc' }],
    }

    return await this.context.findMany(args)
  }
}

export const propertyRepo = new PropertyRepository()
