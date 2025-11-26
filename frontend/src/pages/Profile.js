import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Profile() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    axios.get(`${apiUrl}/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        setStats(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [apiUrl]);

  if (loading) return <div className="card" style={{textAlign:'center',padding:'2em'}}>Loading...</div>;
  if (!stats) return <div className="card">No user data found.</div>;

  return (
    <div style={{maxWidth:580,margin:'0 auto'}}>
      <div className="card">
        <div style={{display:'flex',alignItems:'center',gap:'1em',marginBottom:'1.4em'}}>
          <div className="user-avatar" style={{fontSize:'1.7em',width:'70px',height:'70px'}}>{stats.name?.slice(0,1).toUpperCase()}</div>
          <div>
            <h2 style={{margin:0,color:'#168652',fontSize:'1.35em'}}>{stats.name}</h2>
            <p style={{margin:0,color:'#888',fontSize:'0.93em'}}>Member since {stats.registeredAt ? new Date(stats.registeredAt).toLocaleDateString() : 'recently'}</p>
          </div>
        </div>
      </div>
      <div className="card">
        <h3 className="card-title">Activity Summary</h3>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'1.3em'}}>
          <div style={{background:'#f7fdfb',padding:'1em',borderRadius:15}}>
            <div style={{fontWeight:'bold',color:'#168652'}}>Total Carbon</div>
            <div style={{fontSize:'1.4em',fontWeight:'bold'}}>{(stats.totalCarbon || 0).toFixed(1)} kg CO₂</div>
          </div>
          <div style={{background:'#f7fdfb',padding:'1em',borderRadius:15}}>
            <div style={{fontWeight:'bold',color:'#168652'}}>Activities</div>
            <div style={{fontSize:'1.4em',fontWeight:'bold'}}>{stats.activities?.length || 0}</div>
          </div>
          <div style={{background:'#f7fdfb',padding:'1em',borderRadius:15}}>
            <div style={{fontWeight:'bold',color:'#168652'}}>Achievements</div>
            <div style={{fontSize:'1.4em',fontWeight:'bold'}}>{stats.achievements?.length || 0}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

