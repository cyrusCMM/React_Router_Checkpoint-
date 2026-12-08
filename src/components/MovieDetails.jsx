import { Link, useParams } from 'react-router';

function MovieDetails({ movies }) {
  // For /movie/2, useParams() gives { id: "2" }.
  const { id } = useParams();
  const movie = movies.find((item) => String(item.id) === id);

  if (!movie) {
    return (
      <section className="details-panel">
        <h2>Movie not found</h2>
        <p>That movie is not in your collection.</p>
        <Link className="primary-button back-link" to="/">← Back to Home</Link>
      </section>
    );
  }

  return (
    <section className="details-panel">
      <Link className="back-text" to="/">← Back to Home</Link>
      <div className="details-layout">
        <img className="details-poster" src={movie.posterURL} alt={`${movie.title} poster`} />
        <div>
          <span className="eyebrow">MOVIE DETAILS</span>
          <h2 className="details-title">{movie.title}</h2>
          <span className="rating">★ {movie.rating}/10</span>
          <h3 className="details-heading">Description</h3>
          <p className="details-description">{movie.description}</p>
        </div>
      </div>
      <h3 className="details-heading">Watch the trailer</h3>
      {movie.trailerURL ? (
        <div className="trailer-container">
          <iframe
            src={movie.trailerURL}
            title={`${movie.title} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="empty-message">No trailer link was provided for this movie.</p>
      )}
      <Link className="primary-button back-link" to="/">← Back to Home</Link>
    </section>
  );
}

export default MovieDetails;
