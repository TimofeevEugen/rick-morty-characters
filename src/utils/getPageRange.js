export function getPageRange(current, total) {
  if (total <= 0) {
    return {
      current: 0,
      total: 0,
      isFirst: true,
      isLast: true,
    }
  }

  const page = Math.min(Math.max(current, 1), total)

  return {
    current: page,
    total,
    isFirst: page === 1,
    isLast: page === total,
  }
}