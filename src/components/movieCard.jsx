import "../css/MovieCard.css"
import { FaHeart } from "react-icons/fa";
import  { useMovieContext } from "../contexts/context"

function MovieCard({movie}){

    const {isFavorite, addToFavorites, removeFromFavorites} = useMovieContext()
    const favorite = isFavorite(movie.id)

    const moviePoster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    
    function clickOnFavorite(e){
        e.preventDefault();
        if(favorite) removeFromFavorites(movie.id)
        else addToFavorites(movie)
    }

    return(
        <div className="movie-card">
            <div className="movie-poster">
                {movie.poster_path ? <img src={moviePoster} alt={movie.title}/> : <span>{movie.title}</span>}
                <div className="movie-overlay">
                    <button className={`favorite-btn ${favorite ? "active": ''}`} aria-label={favorite ? "Remove from favorites" : "Add to favorites"} aria-pressed={favorite} onClick={clickOnFavorite}>
                        <FaHeart />
                    </button>
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title.toUpperCase()}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}

export default MovieCard