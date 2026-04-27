import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const resp = await axios.post('/api/auth/login', { email, password });
      onLogin(resp.data);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials or server error');
    }
  };

  return (
    <section className="view">
      <div className="auth-container">
        <h2>Welcome Back</h2>
        <p>Sign in to continue</p>
        <form onSubmit={handleSubmit}>
          {error && <p style={{color: 'var(--accent-danger)', marginBottom: '1rem'}}>{error}</p>}
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required 
              placeholder="user@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary full-width">Sign In</button>
          <p className="auth-switch" style={{marginTop: '1.5rem'}}>
            Don't have an account? <Link to="/register"><span>Sign up</span></Link>
          </p>
          
          <div className="demo-credentials" style={{marginTop: '1.5rem', textAlign: 'left', fontSize: '0.8rem', color: 'var(--text-muted)'}}>
            <p><strong>Demo Roles:</strong></p>
            <p style={{cursor:'pointer', color:'var(--accent-cyan)'}} onClick={() => {setEmail('super@admin.com'); setPassword('admin')}}>Super Admin: super@admin.com</p>
            <p style={{cursor:'pointer', color:'var(--accent-cyan)'}} onClick={() => {setEmail('theatre@admin.com'); setPassword('admin')}}>Theatre Admin: theatre@admin.com</p>
            <p style={{cursor:'pointer', color:'var(--accent-cyan)'}} onClick={() => {setEmail('user@docs.com'); setPassword('user')}}>Customer: user@docs.com</p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Login;
