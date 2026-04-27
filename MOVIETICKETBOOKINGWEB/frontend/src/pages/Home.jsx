import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Home = ({ setBookingDetails }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const resp = await axios.get('/api/movies');
        setMovies(resp.data);
      } catch (err) {
        console.error("Failed to fetch movies", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const handleBook = (movie) => {
    setBookingDetails(prev => ({ ...prev, movie }));
    navigate('/theatres');
  };

  return (
    <section id="view-home" className="view">
      <div className="hero">
        <h1>Experience Cinema<br />Like Never Before</h1>
        <p>Book tickets for the latest blockbusters in premium theatres with dynamic seat selection.</p>
      </div>

      <h2 className="section-title">Now Showing</h2>
      
      {loading ? (
        <div style={{textAlign:'center', padding: '5rem'}}>Loading movies...</div>
      ) : (
        <div className="movie-grid">
          {movies.map(movie => (
            <div className="movie-card" key={movie.id}>
              <div className="movie-poster">
                <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80" alt={movie.title} />
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <div className="tags">
                  <span className="tag">{movie.genre}</span>
                  <span className="tag">{movie.language}</span>
                </div>
                <button className="btn-primary full-width" onClick={() => handleBook(movie)}>Book Tickets</button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {!loading && movies.length === 0 && (
        <div id="no-search-results" style={{textAlign:'center', padding: '5rem', color: 'var(--text-muted)'}}>
          No movies found.
        </div>
      )}
    </section>
  );
};

export default Home;
