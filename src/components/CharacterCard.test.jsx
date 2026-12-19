
import { render, screen } from '@testing-library/react'
import CharacterCard from './CharacterCard'

const character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://example.com/rick.png',
}

describe('CharacterCard', () => {
  it('відображає ім’я персонажа', () => {
    render(<CharacterCard character={character} />)

    expect(
      screen.getByRole('heading', { name: 'Rick Sanchez' })
    ).toBeInTheDocument()
  })

  it('відображає статус персонажа українською', () => {
    render(<CharacterCard character={character} />)

    expect(screen.getByText('Статус: Живий')).toBeInTheDocument()
  })

  it('відображає вид персонажа', () => {
    render(<CharacterCard character={character} />)

    expect(screen.getByText('Вид: Human')).toBeInTheDocument()
  })

  it('відображає зображення персонажа', () => {
    render(<CharacterCard character={character} />)

    expect(
      screen.getByRole('img', { name: 'Rick Sanchez' })
    ).toHaveAttribute('src', character.image)
  })
})
