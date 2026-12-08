import MovieCard from './MovieCard.jsx';

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p className="empty-message">No movies match your search. Try another title or rating.</p>;
  }
  return (
    <div className="movie-grid">
      {movies.map((movie) => <MovieCard key={movie.id} {...movie} />)}
    </div>
  );
}

export default MovieList;
