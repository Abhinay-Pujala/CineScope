import { useNavigate } from "react-router-dom";
import "../styles/MovieCard.css";

function MovieCard({ movie, toggleFavorite, isFavorite }) {
  const navigate = useNavigate();

  const handleMovieClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        onClick={handleMovieClick}
      />

      <h3>{movie.title}</h3>
      <div className="rating-badge">⭐ {movie.vote_average.toFixed(1)}</div>
      <button className="favorite-btn" onClick={() => toggleFavorite(movie)}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
}
export default MovieCard;
