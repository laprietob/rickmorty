import { useEffect, useState } from "react";
import CharacterCard from "./components/CharacterCard";
import EpisodeCard from "./components/EpisodeCard";
import "./index.css";

const API_BASE = "https://rickandmortyapi.com/api";

function App() {
  const [mode, setMode] = useState("characters"); // "characters" | "episodes"
  const [characters, setCharacters] = useState([]);
  const [episodes, setEpisodes] = useState([]);
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState(null);

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ---- API CHARACTERS ----
  async function fetchCharacters({ page = 1, name = "", status = "" } = {}) {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams();
      params.set("page", page);
      if (name) params.set("name", name);
      if (status) params.set("status", status);

      const res = await fetch(`${API_BASE}/character?${params.toString()}`);

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`${res.status} ${res.statusText} - ${txt}`);
      }

      const data = await res.json();
      setCharacters(data.results || []);
      setInfo(data.info || null);
    } catch (err) {
      setCharacters([]);
      setInfo(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ---- API EPISODES ----
  async function fetchEpisodes({ page = 1, name = "" } = {}) {
    try {
      setLoading(true);
      setError(null);
      const params = new URLSearchParams();
      params.set("page", page);
      if (name) params.set("name", name);

      const res = await fetch(`${API_BASE}/episode?${params.toString()}`);

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`${res.status} ${res.statusText} - ${txt}`);
      }

      const data = await res.json();
      setEpisodes(data.results || []);
      setInfo(data.info || null);
    } catch (err) {
      setEpisodes([]);
      setInfo(null);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // cargar según modo
  useEffect(() => {
    if (mode === "characters") {
      fetchCharacters({ page, name: query, status: statusFilter });
    } else {
      fetchEpisodes({ page, name: query });
    }
    // eslint-disable-next-line
  }, [page, mode]);

  function handleSearch(e) {
    e.preventDefault();
    setPage(1);

    if (mode === "characters") {
      fetchCharacters({ page: 1, name: query, status: statusFilter });
    } else {
      fetchEpisodes({ page: 1, name: query });
    }
  }

  function clearFilters() {
    setQuery("");
    setStatusFilter("");
    setPage(1);

    if (mode === "characters") {
      fetchCharacters({ page: 1 });
    } else {
      fetchEpisodes({ page: 1 });
    }
  }

  return (
    <div className="app">
      <h1>Rick and Morty — {mode === "characters" ? "Characters" : "Episodes"}</h1>

      {/* Switch de modo */}
      <div style={{ marginBottom: 12 }}>
        <button onClick={() => setMode("characters")}>Personajes</button>
        <button onClick={() => setMode("episodes")}>Episodios</button>
      </div>

      {/* Controles */}
      <form className="controls" onSubmit={handleSearch}>
        <input
          placeholder={`Buscar por nombre de ${mode === "characters" ? "personaje" : "episodio"}...`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {mode === "characters" && (
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Todos los estatus</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
        )}

        <button type="submit">Buscar</button>
        <button type="button" onClick={clearFilters}>
          Limpiar
        </button>
      </form>

      {loading && <p>Cargando...</p>}
      {error && <p className="error">Error: {error}</p>}

      {/* GRID */}
      <div className="grid">
        {mode === "characters" &&
          characters.map((c) => <CharacterCard key={c.id} character={c} />)}

        {mode === "episodes" &&
          episodes.map((ep) => <EpisodeCard key={ep.id} episode={ep} />)}
      </div>

      {/* Paginación */}
      <div className="pagination">
        <button
          onClick={() => info?.prev && setPage((p) => Math.max(1, p - 1))}
          disabled={!info?.prev || loading}
        >
          Anterior
        </button>
        <span>
          Página {page}
          {info?.pages ? ` de ${info.pages}` : ""}
        </span>
        <button
          onClick={() => info?.next && setPage((p) => p + 1)}
          disabled={!info?.next || loading}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default App;
