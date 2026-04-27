import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SeatSelection = ({ bookingDetails, setBookingDetails }) => {
  const [showGrid, setShowGrid] = useState(false);
  const [ticketCount, setTicketCount] = useState(2);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const navigate = useNavigate();

  if (!bookingDetails.theatre) {
    navigate('/');
    return null;
  }

  const handleConfirmCount = () => {
    setBookingDetails(prev => ({ ...prev, ticketCount }));
    setShowGrid(true);
  };

  const toggleSeat = (row, num) => {
    const seatId = `${row}${num}`;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= ticketCount) {
        alert(`You can only select ${ticketCount} seats.`);
        return;
      }
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateAmount = () => {
    let total = 0;
    selectedSeats.forEach(s => {
      total += ['A', 'B'].includes(s[0]) ? 250 : 150;
    });
    return total;
  };

  const handleProceed = () => {
    setBookingDetails(prev => ({ 
      ...prev, 
      selectedSeats, 
      amount: calculateAmount() 
    }));
    navigate('/checkout');
  };

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  return (
    <section className="view">
      <div className="page-header" style={{padding: '2rem 5%', textAlign: 'center'}}>
        <button className="btn-back" style={{position: 'absolute', left: '5%'}} onClick={() => navigate('/theatres')}>← Back</button>
        <h2>{bookingDetails.theatre.name}</h2>
        <p>{bookingDetails.movie.title} • {bookingDetails.showtime}</p>
      </div>

      {!showGrid ? (
        <div className="modal-inline">
          <h3>How many tickets?</h3>
          <div className="ticket-counter">
            <button onClick={() => setTicketCount(Math.max(1, ticketCount - 1))}>-</button>
            <span>{ticketCount}</span>
            <button onClick={() => setTicketCount(Math.min(10, ticketCount + 1))}>+</button>
          </div>
          <button className="btn-primary" onClick={handleConfirmCount} style={{marginTop: '1.5rem'}}>Select Seats</button>
        </div>
      ) : (
        <div style={{padding: '0 5% 5rem', maxWidth: '800px', margin: 'auto'}}>
          <div className="screen-indicator">SCREEN</div>
          <div className="seat-grid">
            {rows.map(row => (
              <div className="seat-row" key={row}>
                <div className="seat-row-label">{row}</div>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                  <React.Fragment key={num}>
                    {(num === 5 || num === 9) && <div style={{width: '20px'}}></div>}
                    <div 
                      className={`seat available ${selectedSeats.includes(`${row}${num}`) ? 'selected' : ''}`}
                      onClick={() => toggleSeat(row, num)}
                    >
                      {num}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>

          <div style={{marginTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-color)', padding: '1.5rem', borderRadius: '12px'}}>
            <div>
              <p>Total Amount</p>
              <h2 style={{color: 'var(--accent-cyan)'}}>₹{calculateAmount()}</h2>
            </div>
            <button 
              className="btn-primary" 
              onClick={handleProceed}
              disabled={selectedSeats.length !== ticketCount}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default SeatSelection;
