import "../css/Favorites.css"
import MovieCard from "../components/movieCard"
import { useMovieContext } from "../contexts/context"

function Favorites(){
    const {favorites} = useMovieContext();

    if(favorites.length > 0){
        return <div className="favorites">
            <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites?.map(
            (movie) =>
              (
                <MovieCard movie={movie} key={movie.id}></MovieCard>
              )
          )}
        </div>
        </div> 
    }

    return <div className="favorites-empty">
        <h2>No Favorites available to display</h2>
        <p>Click on add Favorites they will appear here</p>
    </div>
}

export default Favorites