import type {
  FavouritedPropertyCreateArgs,
  FavouritedPropertyCreateInput,
  FavouritedPropertyDefaultArgs,
  FavouritedPropertyGetPayload,
  FavouritedPropertyUserIdPropertyIdCompoundUniqueInput,
} from '../prisma/generated/models.ts'
import { prisma } from '../prisma/index.ts'

class FavouritedPropertyRepository {
  private context = prisma.favouritedProperty

  async count() {
    return await this.context.count()
  }

  async create<I extends FavouritedPropertyDefaultArgs>(
    data: FavouritedPropertyCreateInput,
    input?: I,
  ) {
    const args: FavouritedPropertyCreateArgs = {
      data,
      ...(input && { ...input }),
    }

    return (await this.context.create(args)) as FavouritedPropertyGetPayload<I>
  }

  async deleteById(
    userId_propertyId: FavouritedPropertyUserIdPropertyIdCompoundUniqueInput,
  ) {
    return await this.context.delete({ where: { userId_propertyId } })
  }
}

export const favouritedPropertyRepo = new FavouritedPropertyRepository()
