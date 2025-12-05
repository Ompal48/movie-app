import { Link } from 'react-router-dom';
import './Card.css';

const Card = ({ movie }) => {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="card">
      <img src={imageUrl} alt={movie.title} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{movie.title}</h3>
        <p className="card-overview">
          {movie.overview.length > 150
            ? `${movie.overview.substring(0, 150)}...`
            : movie.overview}
        </p>
        <div className="card-footer">
          <span className="card-rating">⭐ {movie.vote_average.toFixed(1)}</span>
          <Link to={`/movie/${movie.id}`} className="card-button">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
