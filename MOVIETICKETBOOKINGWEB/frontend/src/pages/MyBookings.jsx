import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyBookings = ({ user }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      const resp = await axios.get(`/api/bookings/user/${user.userId}`);
      setBookings(resp.data);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user.userId]);

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await axios.put(`/api/bookings/cancel/${bookingId}`);
        fetchBookings();
      } catch (err) {
        alert("Cancel failed.");
      }
    }
  };

  return (
    <section className="view">
      <div style={{padding: '3rem 5%'}}>
        <button className="btn-back" style={{marginBottom: '2rem'}} onClick={() => navigate('/')}>← Back</button>
        <h2>My Bookings</h2>
        
        {loading ? (
          <p>Loading your bookings...</p>
        ) : (
          <div id="my-bookings-list" style={{marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
            {bookings.length === 0 ? (
              <p style={{color: 'var(--text-muted)'}}>You have no bookings yet.</p>
            ) : (
              bookings.map(b => (
                <div className="admin-card" key={b.bookingId} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end'}}>
                  <div>
                    <h3>Movie ID: {b.movieId}</h3> {/* In a real app, you'd fetch movie titles */}
                    <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Booking ID: {b.bookingId}</p>
                    <div style={{marginTop: '0.5rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem'}}>
                      <span>📍 Theatre ID: {b.theatreId}</span>
                      <span>🕒 {b.showtime}</span>
                      <span>💺 Seats: {b.seatLabels.join(', ')}</span>
                      <span>💰 Total: ₹{b.totalAmount}</span>
                      <span style={{color: b.status === 'CANCELLED' ? 'var(--accent-danger)' : 'var(--accent-cyan)'}}>
                        Status: {b.status}
                      </span>
                    </div>
                  </div>
                  {b.status !== 'CANCELLED' && (
                    <button className="btn-danger" onClick={() => handleCancel(b.bookingId)}>Cancel Ticket</button>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyBookings;
