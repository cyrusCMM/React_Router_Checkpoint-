import { Link } from 'react-router';

function MovieCard({ id, title, description, posterURL, rating }) {
  return (
    <Link className="movie-card-link" to={`/movie/${id}`} aria-label={`View details and trailer for ${title}`}>
      <article className="movie-card">
        <img className="poster" src={posterURL} alt={`${title} poster`}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://placehold.co/600x800/172235/ffffff?text=Movie+Poster';
          }}
        />
        <div className="card-body">
          <div className="card-heading">
            <h3>{title}</h3>
            <span className="rating">★ {rating}/10</span>
          </div>
          <p>{description}</p>
          <span className="view-trailer">View description & trailer →</span>
        </div>
      </article>
    </Link>
  );
}

export default MovieCard;
