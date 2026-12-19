export function formatStatus(status) {
  const statuses = {
    Alive: 'Живий',
    Dead: 'Мертвий',
    unknown: 'Невідомо',
  }

  return statuses[status] || 'Невідомо'
}