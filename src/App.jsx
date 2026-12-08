import { useState } from 'react';
import { Routes, Route, Link } from 'react-router';
import initialMovies from './movies.js';
import MovieList from './components/MovieList.jsx';
import MovieDetails from './components/MovieDetails.jsx';
import Filter from './components/Filter.jsx';
import AddMovie from './components/AddMovie.jsx';

function App() {
  // State lives in App so that navigating between pages keeps newly added movies.
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);

  function addMovie(movie) {
    setMovies((previousMovies) => [
      ...previousMovies,
      { ...movie, id: crypto.randomUUID() },
    ]);
  }

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(titleFilter.toLowerCase().trim()) &&
    movie.rating >= ratingFilter
  );

  return (
    <div className="app">
      <header className="hero">
        <div className="container">
          <span className="eyebrow">GOMYCODE · REACT ROUTER CHECKPOINT</span>
          <h1><Link className="home-title" to="/">My Movie Collection 🎬</Link></h1>
          <p>Discover movies, view trailers, filter by rating, and add your favourites.</p>
        </div>
      </header>

      <main className="container main-content">
        <Routes>
          <Route path="/" element={
            <>
              <AddMovie addMovie={addMovie} />
              <section className="collection">
                <div className="section-title">
                  <h2>Browse movies</h2>
                  <p>{filteredMovies.length} of {movies.length} movies shown</p>
                </div>
                <Filter
                  titleFilter={titleFilter}
                  setTitleFilter={setTitleFilter}
                  ratingFilter={ratingFilter}
                  setRatingFilter={setRatingFilter}
                />
                <MovieList movies={filteredMovies} />
              </section>
            </>
          } />
          <Route path="/movie/:id" element={<MovieDetails movies={movies} />} />
          <Route path="*" element={
            <section className="details-panel">
              <h2>Page not found</h2>
              <Link className="primary-button back-link" to="/">← Back to Home</Link>
            </section>
          } />
        </Routes>
      </main>
      <footer>Built with React Hooks + React Router · GOMYCODE Checkpoint</footer>
    </div>
  );
}

export default App;
