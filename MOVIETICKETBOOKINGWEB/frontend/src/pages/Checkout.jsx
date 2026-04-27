import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Checkout = ({ bookingDetails, user }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!bookingDetails.selectedSeats.length) {
    navigate('/');
    return null;
  }

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to complete booking");
      navigate('/login');
      return;
    }

    setLoading(true);
    const bookingData = {
      userId: user.userId,
      movieId: bookingDetails.movie.id,
      theatreId: bookingDetails.theatre.id,
      showtime: bookingDetails.showtime,
      seatLabels: bookingDetails.selectedSeats,
      totalAmount: bookingDetails.amount
    };

    try {
      const resp = await axios.post('/api/bookings', bookingData);
      alert(`Booking Successful!\nBooking ID: ${resp.data.bookingId}`);
      navigate('/bookings');
    } catch (err) {
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="view">
      <div style={{padding: '2rem 5%', maxWidth: '600px', margin: 'auto'}}>
        <button className="btn-back" style={{marginBottom: '2rem'}} onClick={() => navigate('/seats')}>← Back</button>
        <h2>Checkout securely</h2>
        <div className="admin-card" style={{marginTop: '2rem'}}>
          <div id="booking-summary" style={{marginBottom: '2rem'}}>
            <h3 style={{marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem'}}>Booking Summary</h3>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
              <span style={{color: 'var(--text-muted)'}}>Movie</span>
              <span><strong>{bookingDetails.movie.title}</strong></span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
              <span style={{color: 'var(--text-muted)'}}>Theatre</span>
              <span>{bookingDetails.theatre.name} - {bookingDetails.showtime}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
              <span style={{color: 'var(--text-muted)'}}>Seats</span>
              <span>{bookingDetails.selectedSeats.join(', ')}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)'}}>
              <span style={{color: 'var(--text-muted)'}}>Total Payable</span>
              <span style={{color: 'var(--accent-cyan)', fontWeight: 'bold', fontSize: '1.2rem'}}>₹{bookingDetails.amount}</span>
            </div>
          </div>
          <form onSubmit={handlePayment}>
            <button type="submit" className="btn-primary full-width" disabled={loading}>
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
