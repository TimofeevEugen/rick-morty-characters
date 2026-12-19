
import { describe, it, expect, vi, afterEach } from 'vitest'
import { getCharacters } from './characters'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('getCharacters', () => {
  it('отримує персонажів з API', async () => {
    const mockData = {
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
        },
      ],
      info: {
        pages: 1,
      },
    }

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      status: 200,
      ok: true,
      json: () => Promise.resolve(mockData),
    })

    const result = await getCharacters({
      name: '',
      status: '',
      page: 1,
    })

    expect(result).toEqual(mockData)
    expect(fetch).toHaveBeenCalledOnce()
  })

  it('повертає порожній список при помилці 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      status: 404,
      ok: false,
    })

    const result = await getCharacters({
      name: 'Unknown',
      status: '',
      page: 1,
    })

    expect(result.results).toEqual([])
    expect(result.info.pages).toBe(0)
    expect(result.info.next).toBeNull()
    expect(result.info.prev).toBeNull()
  })

  it('викидає помилку при помилці сервера', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      status: 500,
      ok: false,
    })

    await expect(
      getCharacters({
        name: '',
        status: '',
        page: 1,
      })
    ).rejects.toThrow('Не вдалося знайти персонажів')
  })
})
