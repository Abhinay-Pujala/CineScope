import { Link } from "react-router-dom";
import "../styles/NavBar.css";

function NavBar({ search, setSearch }) {
  return (
    <nav>
      <div>
        <h2>🎬 CineScope</h2>
        <p>Discover Your next Favorite Movie</p>
      </div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </div>
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </nav>
  );
}

export default NavBar;
