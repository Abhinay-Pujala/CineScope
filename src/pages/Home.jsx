import { useEffect, useState } from "react";

import NavBar from "../components/NavBar.jsx";
import MovieCard from "../components/MovieCard.jsx";
import SkeletonCard from "../components/SkeletonCard.jsx";
import { getTrendingMovies, searchMovies } from "../services/api.js";
import "../styles/Home.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTopBtn, setShowTopBtn] = useState(false);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedGenre, setSelectedGenre] = useState(null);
  const genres = [
    { id: 28, name: "Action" },
    { id: 35, name: "Comedy" },
    { id: 27, name: "Horror" },
    { id: 878, name: "Sci-Fi" },
    { id: 18, name: "Drama" },
  ];
  const filteredMovies =
    selectedGenre === null
      ? movies
      : movies.filter((movie) => movie.genre_ids.includes(selectedGenre));

  const [sortBy, setSortBy] = useState("popularity");
  const sortedMovies = [...filteredMovies];
  if (sortBy === "rating") {
    sortedMovies.sort((a, b) => b.vote_average - a.vote_average);
  }

  if (sortBy === "newest") {
    sortedMovies.sort(
      (a, b) => new Date(b.release_date) - new Date(a.release_date),
    );
  }

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(1);
    setMovies([]);
  }, [debouncedSearch]);

  useEffect(() => {
    async function loadMovies() {
      try {
        setLoading(true);
        setError("");
        let data;
        if (debouncedSearch.trim() === "") {
          data = await getTrendingMovies(page);
        } else {
          data = await searchMovies(debouncedSearch);
        }
        if (debouncedSearch.trim() !== "") {
          setMovies(data);
        } else if (page === 1) {
          setMovies(data);
        } else {
          setMovies((prevMovies) => {
            const map = new Map();

            [...prevMovies, ...data].forEach((movie) => {
              map.set(movie.id, movie);
            });
            return Array.from(map.values());
          });
        }
      } catch (e) {
        console.error(e);
        setError("Failed to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [debouncedSearch, page]);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollTop > 500 && !showTopBtn) {
        setShowTopBtn(true);
      }
      if (scrollTop <= 500 && showTopBtn) {
        setShowTopBtn(false);
      }

      if (
        !loading &&
        debouncedSearch.trim() === "" &&
        scrollTop + windowHeight >= documentHeight - 50
      ) {
        setPage((prev) => prev + 1);
      }
    }
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [loading, debouncedSearch, showTopBtn]);

  const toggleFavorite = (movie) => {
    const exists = favorites.some((fav) => fav.id === movie.id);

    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function retryFetch() {
    window.location.reload();
  }

  return (
    <div>
      <NavBar search={search} setSearch={setSearch} />
      <h2 className="genre-title">Browse by Genre</h2>
      <div className="genre-filter">
        <button
          className={selectedGenre === null ? "active" : ""}
          onClick={() => setSelectedGenre(null)}
        >
          All
        </button>
        {genres.map((genre) => (
          <button
            className={selectedGenre === genre.id ? "active" : ""}
            key={genre.id}
            onClick={() => setSelectedGenre(genre.id)}
          >
            {genre.name}
          </button>
        ))}
      </div>

      <div className="sort-filter">
        <span>Sort By: </span>

        <div className="select-wrapper">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="popularity">Popularity</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {error ? (
        <div className="error-container">
          <h2>⚠️ Something went wrong</h2>
          <p>{error}</p>
          <button className="retry-btn" onClick={retryFetch}>
            Try Again
          </button>
        </div>
      ) : loading ? (
        <div className="movies-container">
          {[...Array(12)].map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="empty-state">
          <h1>🎬</h1>
          <h2>No Movies Found</h2>
          <p>Try another search term</p>
        </div>
      ) : (
        <div className="movies-container">
          {sortedMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              toggleFavorite={toggleFavorite}
              isFavorite={favorites.some((fav) => fav.id === movie.id)}
            />
          ))}
        </div>
      )}
      {showTopBtn && (
        <button className="back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
}

export default Home;
