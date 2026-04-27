import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import TheatreSelection from './pages/TheatreSelection';
import SeatSelection from './pages/SeatSelection';
import Checkout from './pages/Checkout';
import MyBookings from './pages/MyBookings';
import Profile from './pages/Profile';
import AdminPortal from './pages/AdminPortal';


function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [bookingDetails, setBookingDetails] = useState({
    movie: null,
    theatre: null,
    showtime: null,
    ticketCount: 1,
    selectedSeats: [],
    amount: 0
  });

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="App">
        <Navbar user={user} onLogout={handleLogout} />
        <main id="app-container">
          <Routes>
            <Route path="/" element={<Home setBookingDetails={setBookingDetails} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/theatres" element={<TheatreSelection bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} />} />
            <Route path="/seats" element={<SeatSelection bookingDetails={bookingDetails} setBookingDetails={setBookingDetails} />} />
            <Route path="/checkout" element={<Checkout bookingDetails={bookingDetails} user={user} />} />
            <Route path="/bookings" element={user ? <MyBookings user={user} /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/login" />} />
            <Route path="/admin" element={user && (user.role === 'SUPER ADMIN' || user.role === 'THEATRE ADMIN') ? <AdminPortal user={user} /> : <Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
