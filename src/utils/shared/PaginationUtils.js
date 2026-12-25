export const PAGINATION_PAGE_SIZE = 10

export function getPaginationData(items, page, pageSize = PAGINATION_PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.max(1, Math.min(page, totalPages))
  const startIndex = (currentPage - 1) * pageSize

  return {
    totalPages,
    currentPage,
    paginatedItems: items.slice(startIndex, startIndex + pageSize),
  }
}
