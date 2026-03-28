export interface PaginationRes<T> {
  count: number
  hasNextPage: boolean
  hasPrevPage: boolean
  items: T
  pageNo: number
  pageSize: number
  totalPages: number
}
