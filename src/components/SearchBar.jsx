
import { useState } from 'react'

function SearchBar({ onSearch }) {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    onSearch({ name, status })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Введіть ім'я персонажа"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <select
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        aria-label="Фільтр за статусом"
      >
        <option value="">Усі статуси</option>
        <option value="alive">Живі</option>
        <option value="dead">Мертві</option>
        <option value="unknown">Невідомо</option>
      </select>

      <button type="submit">Знайти</button>
    </form>
  )
}

export default SearchBar
