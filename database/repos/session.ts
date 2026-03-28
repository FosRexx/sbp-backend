import type {
  SessionCreateArgs,
  SessionCreateInput,
  SessionDefaultArgs,
  SessionFindUniqueOrThrowArgs,
  SessionGetPayload,
  SessionUpdateArgs,
  SessionUpdateInput,
} from '../prisma/generated/models.ts'
import { prisma } from '../prisma/index.ts'

class SessionRepository {
  private context = prisma.session

  async create<I extends SessionDefaultArgs>(
    data: SessionCreateInput,
    input?: I,
  ) {
    const args: SessionCreateArgs = {
      data,
      ...(input && { ...input }),
    }

    return (await this.context.create(args)) as SessionGetPayload<I>
  }

  async getByIdOT<I extends SessionDefaultArgs>(id: string, input?: I) {
    const args: SessionFindUniqueOrThrowArgs = {
      where: { id },
      ...(input && { ...input }),
    }

    return (await this.context.findUniqueOrThrow(args)) as SessionGetPayload<I>
  }

  async getByRTIDOT<I extends SessionDefaultArgs>(rtid: string, input?: I) {
    const args: SessionFindUniqueOrThrowArgs = {
      where: { refreshTokenId: rtid },
      ...(input && { ...input }),
    }

    return (await this.context.findUniqueOrThrow(args)) as SessionGetPayload<I>
  }

  async updateByRTID<I extends SessionDefaultArgs>(
    refreshTokenId: string,
    data: SessionUpdateInput,
    input?: I,
  ) {
    const args: SessionUpdateArgs = {
      where: { refreshTokenId },
      data,
      ...(input && { ...input }),
    }

    return (await this.context.update(args)) as SessionGetPayload<I>
  }
}

export const sessionRepo = new SessionRepository()
