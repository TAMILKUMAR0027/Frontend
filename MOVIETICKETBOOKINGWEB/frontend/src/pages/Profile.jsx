import React from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = ({ user }) => {
  const navigate = useNavigate();

  return (
    <section className="view">
      <div style={{padding: '3rem 5%', maxWidth: '600px', margin: 'auto'}}>
        <button className="btn-back" style={{marginBottom: '2rem'}} onClick={() => navigate('/')}>← Back</button>
        <h2>My Profile</h2>
        <p style={{color: 'var(--text-muted)', marginBottom: '2rem'}}>Manage your personal information.</p>
        
        <div className="admin-card">
          <form onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <label>Role</label>
              <input type="text" value={user.role} className="admin-input" disabled style={{background: 'rgba(255,255,255,0.05)', cursor: 'not-allowed'}} />
            </div>
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" value={user.email} className="admin-input" disabled />
            </div>
            <div className="input-group">
              <label>Name</label>
              <input type="text" value={user.name || ''} className="admin-input" disabled />
            </div>
            <button className="btn-primary full-width" disabled>Update Profile (Coming Soon)</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Profile;
