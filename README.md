# 🎬 CineScope

CineScope is a modern movie discovery web application built with React and the TMDB API. Users can explore trending movies, search for their favorite films, view detailed movie information, watch trailers, discover similar movies, and save favorites for later.

🔗 **Live Demo:** [View Application](https://cine-scope-tau-sage.vercel.app/)

📂 **Repository:** [GitHub](https://github.com/Abhinay-Pujala/CineScope)

## 🚀 Features

- 🔍 Search movies with debounced search
- 📈 Browse trending movies
- 🎬 Detailed movie information page
- 🎥 Watch official movie trailers
- 👥 View cast information
- 🎯 Discover similar movies
- ❤️ Add and remove favorites
- 💾 Favorites stored using Local Storage
- 🎭 Filter movies by genre
- 📊 Sort movies by popularity, rating, and release date
- ♾️ Infinite scrolling
- ⏳ Skeleton loading screens
- ⚠️ Error handling with retry option
- 📱 Fully responsive design

## 🛠️ Tech Stack

### Frontend

- React
- React Router
- Vite
- JavaScript (ES6+)

### API

- TMDB (The Movie Database) API

### Styling

- CSS3
- Responsive Design
- CSS Variables

## 📂 Project Structure

```text
src/
├── components/
│   ├── MovieCard.jsx
│   ├── NavBar.jsx
│   └── SkeletonCard.jsx
│
├── pages/
│   ├── Home.jsx
│   └── MovieDetails.jsx
│
├── services/
│   └── api.js
│
├── styles/
│   ├── Home.css
│   ├── MovieDetails.css
│   └── ...
│
├── App.jsx
├── main.jsx
└── index.css
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/CineScope.git
```

Navigate to the project:

```bash
cd CineScope
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Start the development server:

```bash
npm run dev
```

## 🌐 Deployment

The application can be deployed easily using Vercel.

## 📚 What I Learned

Through this project, I gained hands-on experience with:

- React Hooks (`useState`, `useEffect`)
- API Integration and Async/Await
- React Router
- Debouncing User Input
- Infinite Scrolling
- State Management
- Local Storage
- Responsive UI Design
- Error Handling
- Component-Based Architecture

## 🙌 Acknowledgements

Movie data provided by TMDB API.

## 📄 License

This project is open source and available under the MIT License.
