export default function EpisodeCard({ episode }) {
  return (
    <article className="card">
      <div className="card-body">
        <h3>{episode.name}</h3>
        <p><strong>Episodio:</strong> {episode.episode}</p>
        <p><strong>Aire:</strong> {episode.air_date}</p>
        <a href={episode.url} target="_blank" rel="noreferrer">Ver en API</a>
      </div>
    </article>
  );
}
