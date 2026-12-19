
import { buildQuery } from '../utils/buildQuery'

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function getCharacters({ name, status, page }) {
  const response = await fetch(`${API_URL}?${buildQuery({ name, status, page })}`)

  if (response.status === 404) {
    return {
      results: [],
      info: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
    }
  }

  if (!response.ok) {
    throw new Error('Не вдалося знайти персонажів')
  }

  return response.json()
}
