import {
  HTTPNotFoundError,
  HTTPUnprocessableContentError,
  Message,
} from '#common'
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/client'

interface CustomMessage {
  NOT_FOUND: string
  ALREADY_EXISTS?: string
}

export const prismaErrorHandler =
  (message: CustomMessage) =>
  (e: Error): never => {
    if (e instanceof PrismaClientKnownRequestError) {
      switch (e.code) {
        case 'P2025':
          if (e.meta && 'model' in e.meta) {
            switch (e.meta['model']) {
              case 'FavouritedProperty':
                throw new HTTPNotFoundError(Message.FAVOURITES.NOT_FOUND)
              case 'Property':
                throw new HTTPNotFoundError(Message.PROPERTY.NOT_FOUND)
              case 'Session':
                throw new HTTPNotFoundError(Message.SESSION.NOT_FOUND)
              case 'User':
                throw new HTTPNotFoundError(Message.USER.NOT_FOUND)
              default:
                console.warn('PrismaErrorHandler: Unknown Model ', e)
                throw new HTTPNotFoundError(Message.NOT_FOUND)
            }
          } else {
            throw new HTTPNotFoundError(message.NOT_FOUND)
          }
        case 'P2002':
          throw new HTTPUnprocessableContentError(message.ALREADY_EXISTS)
      }
    }
    throw e
  }
