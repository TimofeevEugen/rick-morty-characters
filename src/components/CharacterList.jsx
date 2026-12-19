
import CharacterCard from './CharacterCard'

function CharacterList({ characters }) {
  if (characters.length === 0) {
    return <p>Нічого не знайдено</p>
  }

  return (
    <div>
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
        />
      ))}
    </div>
  )
}

export default CharacterList
