import MovieCard from "../components/movieCard";
import { useState, useEffect } from "react";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log("Error fetching movie" + err);
        setError("Error fetching movies");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);
  // [
  //   { id: 1, title: "F1 The Movie", release_date: "2025" },
  //   { id: 2, title: "Ford Vs Ferrari", release_date: "2010" },
  //   { id: 3, title: "oppenheimer", release_date: "2024" },
  // ];

  const handleSearch = async (e) => {
    e.preventDefault();
    // movies.filter((movie) => movie.title.includes(this.searchQuery.toLowerCase()))
    if(!searchQuery.trim()) return
    if(loading) return
    setLoading(true)
    try {
        const searchResults = await searchMovies(searchQuery);
        setMovies(searchResults)
        setError(null)
      } catch (err) {
        console.log("Error fetching movie" + err);
        setError("Error fetching movies");
      } finally {
        setLoading(false);
      }
  };
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="search movie..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        ></input>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {error && <div className="error-message">{error}</div>}
      {loading ? (
        <div className="loading"> Loading ...</div>
      ) : (
        <div className="movies-grid">
          {movies?.map(
            (movie) =>
              (
                <MovieCard movie={movie} key={movie.id}></MovieCard>
              )
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
