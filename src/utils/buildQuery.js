
export function buildQuery({ name = '', status = '', page = 1 }) {
  const params = new URLSearchParams()

  if (name.trim()) params.set('name', name.trim())
  if (status) params.set('status', status)
  if (page > 1) params.set('page', page)

  return params.toString()
}
