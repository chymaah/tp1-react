import { useState, useEffect } from "react";
import CharacterList from "./components/CharacterList";
import "./App.css";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1); 
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://rickandmortyapi.com/api/character?page=${page}`
        );
        if (!response.ok) {
          throw new Error("La requête a échoué");
        }
        const data = await response.json();
        setCharacters(data.results);
        setTotalPages(data.info.pages);
        setError(null);
      } catch (err) {
        setError(err.message);
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page]); 

  return (
    <div className="App">
      <h1>Personnages de Rick and Morty</h1>

      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: "red" }}>Erreur : {error}</p>}

      {!loading && !error && <CharacterList characters={characters} />}

      <div className="pagination">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          ⬅ Précédent
        </button>

        <span>Page {page} / {totalPages}</span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Suivant ➡
        </button>
      </div>
    </div>
  );
}

export default App;
