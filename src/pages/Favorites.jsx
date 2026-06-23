import { useState } from "react";
import NavBar from "../components/NavBar.jsx";
import MovieCard from "../components/MovieCard.jsx";

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    const movies = localStorage.getItem("favorites");
    return movies ? JSON.parse(movies) : [];
  });

  const toggleFavorite = (movie) => {
    const updatedFavMovies = favorites.filter((fav) => fav.id !== movie.id);
    setFavorites(updatedFavMovies);
    localStorage.setItem("favorites", JSON.stringify(updatedFavMovies));
  };

  return (
    <div>
      <NavBar />
      <h2>My Favorite Movies ❤️</h2>
      {favorites.length === 0 ? (
        <p>No Favorite Movies Yet.</p>
      ) : (
        <div className="movies-container">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
