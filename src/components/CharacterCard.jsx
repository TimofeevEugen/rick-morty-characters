
import { formatStatus } from '../utils/formatStatus'

function CharacterCard({ character }) {
  return (
    <article>
      <img
        src={character.image}
        alt={character.name}
      />

      <div>
        <h2>{character.name}</h2>
        <p>
          Статус: {formatStatus(character.status)}
        </p>
        <p>
          Вид: {character.species}
        </p>
      </div>
      <hr />
    </article>
  )
}

export default CharacterCard
