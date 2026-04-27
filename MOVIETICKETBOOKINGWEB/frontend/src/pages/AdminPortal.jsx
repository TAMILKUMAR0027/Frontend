import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPortal = ({ user }) => {
  const [theatres, setTheatres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [activeTab, setActiveTab] = useState('manage');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tResp, mResp] = await Promise.all([
          axios.get('/api/theatres'),
          axios.get('/api/movies')
        ]);
        setTheatres(tResp.data);
        setMovies(mResp.data);
      } catch (err) {
        console.error("Admin fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="view">
      <div style={{padding: '2rem 5%'}}>
        <div className="admin-header">
          <h2>{user.role} Portal</h2>
        </div>
        
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            {user.role === 'SUPER ADMIN' ? 'Manage Theatres' : 'Manage Movies'}
          </button>
          {user.role === 'SUPER ADMIN' && (
            <button 
              className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
              onClick={() => setActiveTab('create')}
            >
              Create Theatre
            </button>
          )}
        </div>

        {activeTab === 'manage' && (
          <div className="tab-content active admin-card">
            <h3>Directory</h3>
            <div style={{overflowX: 'auto', marginTop: '1.5rem'}}>
              {user.role === 'SUPER ADMIN' ? (
                <table className="data-table">
                  <thead><tr><th>ID</th><th>Name</th><th>City</th><th>Admin ID</th></tr></thead>
                  <tbody>
                    {theatres.map(t => (
                      <tr key={t.id}><td>{t.id}</td><td>{t.name}</td><td>{t.city}</td><td>{t.adminId || 'None'}</td></tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="data-table">
                  <thead><tr><th>Title</th><th>Genre</th><th>Language</th></tr></thead>
                  <tbody>
                    {movies.filter(m => m.theatreId === user.theatreId).map(m => (
                      <tr key={m.id}><td>{m.title}</td><td>{m.genre}</td><td>{m.language}</td></tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {activeTab === 'create' && user.role === 'SUPER ADMIN' && (
          <div className="tab-content active admin-card">
            <h3>Register New Theatre</h3>
            <p style={{color: 'var(--text-muted)'}}>Add a new cinema location to the directory.</p>
            {/* Form simplified for brevity */}
            <button className="btn-primary" style={{marginTop: '2rem'}} disabled>Open Registration Form</button>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminPortal;
