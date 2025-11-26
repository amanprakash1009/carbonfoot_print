import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login to view dashboard');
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
      .catch(err => {
        setError(err.response?.data?.error || 'Failed to load dashboard');
        setLoading(false);
      });
  }, [apiUrl]);

  if (loading) return <div className="card" style={{textAlign:'center', padding:'2em'}}>Loading...</div>;
  if (error) return <div className="card" style={{textAlign:'center', color: '#d23a2b'}}>{error}</div>;
  if (!stats) return null;

  return (
    <div>
      <div className="card" style={{ display: "flex", alignItems: "center", gap: "1em", marginBottom: "1.4em" }}>
        <div className="user-avatar" style={{fontSize:'1.7em'}}>{stats.name?.slice(0,1).toUpperCase()}</div>
        <div>
          <h2 style={{margin:0}}>Welcome, {stats.name}</h2>
          <div style={{marginTop:4}}>
            <span className="card-title">Total Carbon Score:</span> <b>{stats.totalCarbon.toFixed(1)}</b> kg CO₂
          </div>
        </div>
      </div>
      <div className="card">
        <h3 className="card-title">Recent Activities</h3>
        {stats.activities.length ? (
          <ul style={{padding:0, listStyle:'none', margin:0}}>
            {stats.activities.map((a, idx) => (
              <li key={a._id || idx} style={{borderBottom:'1px solid #ececec', padding:'0.5em 0', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <span style={{background:'#d1f3e3', color:'#24a369', padding:'3px 13px', borderRadius:'15px', textTransform:'uppercase', fontWeight:600, marginRight:'8px', fontSize:'0.93em'}}>{a.type}</span>
                <span style={{ minWidth: 64, textAlign:'right'}}>{a.carbonAmount.toFixed(1)} kg</span>
                <span style={{color:'#888',fontSize:'0.95em', minWidth:100, textAlign:'right'}}>{new Date(a.date).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{color:'#aaa'}}>No activities logged yet.</p>
        )}
      </div>
      <div className="card">
        <h3 className="card-title">Achievements</h3>
        <ul style={{display:'flex',gap:'0.7em',flexWrap:'wrap',padding:0,listStyle:'none',margin:0}}>
          {stats.achievements.length ? stats.achievements.map((ach, idx) => (
            <li key={idx} style={{background:'#d1f3e3', color:'#168652', borderRadius:'16px', padding: '0.5em 1.1em', fontWeight:500, fontSize:'0.97em'}}>{ach}</li>
          )) : <li style={{color:'#aaa'}}>No achievements yet.</li>}
        </ul>
      </div>
      <div className="card">
        <h3 className="card-title">📊 Activity Trends (Last 7 Days)</h3>
        {stats.trends && Object.keys(stats.trends).length > 0 ? (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'1.2em'}}>
            <div style={{background:'linear-gradient(135deg, #d1f3e3 0%, #b8ecd4 100%)',padding:'1.2em',borderRadius:15,textAlign:'center'}}>
              <div style={{fontSize:'2em',marginBottom:'0.3em'}}>📈</div>
              <div style={{fontSize:'1.8em',fontWeight:'bold',color:'#168652',marginBottom:'0.2em'}}>{stats.trends.totalActivities || 0}</div>
              <div style={{color:'#666',fontSize:'0.9em'}}>Total Activities</div>
            </div>
            <div style={{background:'linear-gradient(135deg, #d1f3e3 0%, #b8ecd4 100%)',padding:'1.2em',borderRadius:15,textAlign:'center'}}>
              <div style={{fontSize:'2em',marginBottom:'0.3em'}}>🌍</div>
              <div style={{fontSize:'1.8em',fontWeight:'bold',color:'#168652',marginBottom:'0.2em'}}>{stats.trends.weekTotal || 0}kg</div>
              <div style={{color:'#666',fontSize:'0.9em'}}>Week Total CO₂</div>
            </div>
            <div style={{background:'linear-gradient(135deg, #d1f3e3 0%, #b8ecd4 100%)',padding:'1.2em',borderRadius:15,textAlign:'center'}}>
              <div style={{fontSize:'2em',marginBottom:'0.3em'}}>📅</div>
              <div style={{fontSize:'1.8em',fontWeight:'bold',color:'#168652',marginBottom:'0.2em'}}>{stats.trends.averageCarbonPerDay || 0}kg</div>
              <div style={{color:'#666',fontSize:'0.9em'}}>Daily Average</div>
            </div>
            <div style={{background:'linear-gradient(135deg, #d1f3e3 0%, #b8ecd4 100%)',padding:'1.2em',borderRadius:15,textAlign:'center'}}>
              <div style={{fontSize:'2em',marginBottom:'0.3em'}}>⭐</div>
              <div style={{fontSize:'1.1em',fontWeight:'bold',color:'#168652',marginBottom:'0.2em',textTransform:'capitalize'}}>{stats.trends.topActivityType || 'None'}</div>
              <div style={{color:'#666',fontSize:'0.9em'}}>Top Activity Type</div>
            </div>
          </div>
        ) : (
          <p style={{color:'#aaa',textAlign:'center'}}>No recent activity data available</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
