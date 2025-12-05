import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import { fetchMovieDetails, IMAGE_BASE_URL } from '../services/api';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadMovieDetails();
  }, [id]);

  const loadMovieDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMovieDetails(id);
      setMovie(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={loadMovieDetails} />;
  if (!movie) return <div>Movie not found</div>;

  return (
    <div className="movie-detail">
      <div className="movie-detail-container">
        <button onClick={() => navigate(-1)} className="back-button">← Back</button>
        <div className="movie-detail-content">
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="movie-poster"
            onError={(e) => {
              e.target.src = '/placeholder-movie.jpg'; // Fallback image
            }}
          />
          <div className="movie-info">
            <h1>{movie.title}</h1>
            {movie.tagline && <p className="movie-tagline">{movie.tagline}</p>}
            <p className="movie-overview">{movie.overview}</p>
            <div className="movie-metadata">
              <p><strong>Release Date:</strong> {movie.release_date}</p>
              <p><strong>Rating:</strong> {movie.vote_average}/10 ({movie.vote_count} votes)</p>
              <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
              <p><strong>Genres:</strong> {movie.genres.map(g => g.name).join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
