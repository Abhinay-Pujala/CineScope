import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getMovieDetails,
  getMovieTrailer,
  getSimilarMovies,
  getMovieCredits,
} from "../services/api.js";
import MovieCard from "../components/MovieCard.jsx";
import "../styles/MovieDetails.css";
import SkeletonCard from "../components/SkeletonCard.jsx";

function MovieDetails() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const [trailerKey, setTrailerKey] = useState("");

  const [similars, setSimilars] = useState([]);

  const [cast, setCast] = useState([]);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    async function fetchMovie() {
      const data = await getMovieDetails(id);
      setMovie(data);

      const videos = await getMovieTrailer(id);

      const trailer =
        videos.find(
          (video) =>
            video.site === "YouTube" &&
            video.name.toLowerCase().includes("official trailer"),
        ) ||
        videos.find(
          (video) => video.site === "YouTube" && video.type === "Trailer",
        );

      if (trailer) {
        setTrailerKey(trailer.key);
      }

      const sim = await getSimilarMovies(id);
      setSimilars(sim.slice(0, 10));

      const castData = await getMovieCredits(id);
      setCast(castData.slice(0, 10));
    }
    fetchMovie();
  }, [id]);

  const toggleFavorite = (movie) => {
    const exists = favorites.some((fav) => fav.id === movie.id);

    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <>
      {!movie ? (
        <SkeletonCard />
      ) : (
        <div
          className="movie-details"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          }}
        >
          <div className="movie-overlay">
            <button className="back-btn" onClick={() => navigate(-1)}>
              ← Back
            </button>

            <div className="movie-content">
              <div className="movie-poster">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
              </div>

              <div className="movie-info">
                <h1>{movie.title}</h1>

                <p>⭐ {movie.vote_average.toFixed(1)}</p>

                <p>📅 {new Date(movie.release_date).getFullYear()}</p>

                <p>⏱️ {movie.runtime} min</p>

                {trailerKey && (
                  <button
                    className="trailer-btn"
                    onClick={() =>
                      window.open(
                        `https://www.youtube.com/watch?v=${trailerKey}`,
                        "_blank",
                      )
                    }
                  >
                    ▶ Watch Trailer
                  </button>
                )}

                <div className="genres">
                  {movie.genres.map((genre) => (
                    <span key={genre.id} className="genre-tag">
                      {genre.name}
                    </span>
                  ))}
                </div>

                <h2>Overview</h2>

                <p className="overview">{movie.overview}</p>

                <div className="cast-section">
                  <h2>Top Cast</h2>
                  <div className="cast-list">
                    {cast.map((actor) => (
                      <div key={actor.id} className="cast-card">
                        <img
                          src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                          alt={actor.name}
                        />
                        <h4>{actor.name}</h4>
                        <p>{actor.character}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="similar-movies">
        <h2>You May also Like: </h2>
        <div className="similar-movies-list">
          {similars.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              toggleFavorite={toggleFavorite}
              isFavorite={favorites.some((fav) => fav.id === movie.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
}

export default MovieDetails;
