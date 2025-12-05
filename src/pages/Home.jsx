import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="home-container">
        <h1>Welcome to MovieHub</h1>
        <p>Discover and explore your favorite movies with our comprehensive movie database.</p>
        <div className="home-links">
          <Link to="/movies" className="home-link">Browse Movies</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
   





