import { useEffect, useState } from 'react'
import { getCharacters } from './api/characters'
import CharacterList from './components/CharacterList'
import SearchBar from './components/SearchBar'
import Pagination from './components/Pagination'

function App() {
  const [characters, setCharacters] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [searchParams, setSearchParams] = useState({
    name: '',
    status: '',
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadCharacters(params = searchParams, page = currentPage) {
    setLoading(true)
    setError('')

    try {
      const data = await getCharacters({
        ...params,
        page,
      })

      setCharacters(data.results)
      setTotalPages(data.info.pages)
    } catch {
      setError('Не вдалося завантажити персонажів')
      setCharacters([])
      setTotalPages(0)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCharacters()
  }, [])

  function handleSearch(params) {
    setSearchParams(params)
    setCurrentPage(1)
    loadCharacters(params, 1)
  }

  function handlePageChange(page) {
    setCurrentPage(page)
    loadCharacters(searchParams, page)
  }

  return (
    <div>
      <h1>Енциклопедія персонажів</h1>
      <p>Rick and Morty Universe</p>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Завантаження...</p>}

      {error && (
        <div role="alert">
          <p>{error}</p>
          <button onClick={() => loadCharacters()}>
            Повторити
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <CharacterList characters={characters} />

          {totalPages > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  )
}

export default App