import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '0000000000' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/register', formData);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data || 'Registration failed');
    }
  };

  return (
    <section className="view">
      <div className="auth-container">
        <button className="btn-back" style={{marginBottom: '2rem', position: 'absolute', left: '2rem', top: '2rem'}} onClick={() => navigate('/login')}>← Back to Login</button>
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          {error && <p style={{color: 'var(--accent-danger)', marginBottom: '1rem'}}>{error}</p>}
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              required 
              placeholder="John Doe" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required 
              placeholder="john@example.com" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••" 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button type="submit" className="btn-primary full-width">Sign Up</button>
          <p className="auth-switch" style={{marginTop: '1.5rem'}}>
            Already have an account? <Link to="/login"><span>Sign in</span></Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
