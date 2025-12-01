export default function CharacterCard({ character }) {
  return (
    <article className="card">
      <img src={character.image} alt={character.name} />
      <div className="card-body">
        <h3>{character.name}</h3>
        <p><strong>Especie:</strong> {character.species}</p>
        <p><strong>Status:</strong> {character.status}</p>
        <p><strong>Origen:</strong> {character.origin?.name}</p>
        <a href={character.url} target="_blank" rel="noreferrer">Ver en API</a>
      </div>
    </article>
  );
}
