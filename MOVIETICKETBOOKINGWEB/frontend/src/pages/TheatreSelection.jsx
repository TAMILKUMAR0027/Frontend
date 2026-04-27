import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const TheatreSelection = ({ bookingDetails, setBookingDetails }) => {
  const [theatres, setTheatres] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!bookingDetails.movie) {
      navigate('/');
      return;
    }

    const fetchTheatres = async () => {
      try {
        const resp = await axios.get('/api/theatres');
        // In a real app, you'd filter theatres by movie.theatreId
        // For now, we'll show all or filter if possible
        const movie = bookingDetails.movie;
        const playingTheatres = resp.data.filter(t => t.id === movie.theatreId);
        setTheatres(playingTheatres);
      } catch (err) {
        console.error("Failed to fetch theatres", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTheatres();
  }, [bookingDetails.movie, navigate]);

  const handleSelectShowtime = (theatre, time) => {
    setBookingDetails(prev => ({ ...prev, theatre, showtime: time }));
    navigate('/seats');
  };

  return (
    <section className="view">
      <div className="page-header" style={{padding: '2rem 5%'}}>
        <button className="btn-back" onClick={() => navigate('/')}>← Back</button>
        <h2 style={{marginTop: '1rem', fontSize: '2.5rem'}}>{bookingDetails.movie?.title}</h2>
      </div>
      
      <div style={{padding: '0 5% 5rem'}}>
        {loading ? (
          <p>Loading theatres...</p>
        ) : (
          <div className="theatre-list">
            {theatres.length === 0 ? (
              <p>No theatres currently playing this movie.</p>
            ) : (
              theatres.map(t => (
                <div className="theatre-card" key={t.id}>
                  <h3 style={{fontSize: '1.2rem'}}>{t.name} <span style={{color:'var(--text-muted)', fontSize:'0.9rem'}}>{t.city}</span></h3>
                  <div className="showtimes">
                    {['10:00 AM', '02:30 PM', '06:45 PM'].map(time => (
                      <button 
                        key={time} 
                        className="showtime-btn" 
                        onClick={() => handleSelectShowtime(t, time)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default TheatreSelection;
