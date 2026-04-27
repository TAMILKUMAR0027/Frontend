import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, LogOut } from 'lucide-react';

const Navbar = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav>
      <div className="logo" onClick={() => navigate('/')}>CineTicket</div>
      
      {window.location.pathname === '/' && (
        <div className="search-bar">
          <input type="text" placeholder="Search for movies, genres..." />
        </div>
      )}

      <div className="nav-links">
        {user ? (
          <>
            {user.role === 'Customer' && (
              <Link to="/bookings"><button style={{color: 'var(--accent-cyan)'}}>My Bookings</button></Link>
            )}
            {(user.role === 'SUPER ADMIN' || user.role === 'THEATRE ADMIN') && (
              <Link to="/admin"><button style={{color: 'var(--accent-cyan)'}}>Admin Portal</button></Link>
            )}
            <Link to="/profile"><button>Profile</button></Link>
            <button className="btn-primary" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"><button>Sign In</button></Link>
            <Link to="/register"><button className="btn-primary">Sign Up</button></Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
