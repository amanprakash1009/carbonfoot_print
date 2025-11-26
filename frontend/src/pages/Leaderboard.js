import React, { useState, useEffect } from 'react';
import axios from 'axios';

const medals = ['🥇','🥈','🥉'];

function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    axios.get(`${apiUrl}/leaderboard`)
      .then(res => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch leaderboard');
        setLoading(false);
      });
  }, [apiUrl]);
  if (loading) return <div className="card" style={{textAlign:'center',padding:'2em'}}>Loading leaderboard...</div>;
  if (error) return <div className="card" style={{textAlign:'center',color:'#d23a2b'}}>{error}</div>;
  return (
    <div style={{maxWidth:580,margin:'0 auto'}}>
      <div className="card">
        <h2 className="card-title">Leaderboard - Top Eco Warriors</h2>
        <p style={{color:'#666',marginBottom:'1.2em',fontSize:'0.95em'}}>Ranked by lowest carbon footprint</p>
        <ol style={{padding:0,margin:0}}> 
          {users.length > 0 ? users.map((user, idx) => (
            <li key={user._id || idx} style={{display:'flex',alignItems:'center',justifyContent:'space-between',background:idx < 3 ? 'linear-gradient(135deg, #f6fcf8 0%, #e8f8f0 100%)' : '#f6fcf8',padding:'0.85em 1.4em',borderRadius:15,marginBottom:'0.85em',boxShadow:idx < 3 ? '0 2px 6px #24a36915' : '0 1px 3px #24a36905',border:idx<3?'2px solid #24a369':'1px solid #d6f3e2',transition:'transform 0.2s',cursor:'pointer'}}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
              <div style={{display:'flex',alignItems:'center',gap:'1.1em',flex:'1'}}>
                <span style={{fontSize:'1.8em',minWidth:'40px'}}>{medals[idx] || idx+1}</span>
                <div>
                  <div style={{fontWeight:600,color:'#158652',fontSize:'1.1em'}}>{user.name}</div>
                  <div style={{fontSize:'0.85em',color:'#888'}}>{user.activityCount || 0} activities</div>
                </div>
              </div>
              <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',gap:'0.4em'}}>
                <span style={{color:'#24a369',fontSize:'1.1em',fontWeight:'bold'}}>{user.totalCarbon.toFixed(1)} kg CO₂</span>
                <div style={{display:'flex',gap:'0.5em',flexWrap:'wrap'}}>
                  {user.achievements && user.achievements.length > 0 && user.achievements.slice(0,3).map((a, i) => (
                    <span key={i} style={{padding:'2.5px 9px',background:'#d1f3e3',color:'#168652',borderRadius:'16px',fontSize:'0.85em',fontWeight:500}}>{a}</span>
                  ))}
                </div>
              </div>
            </li>
          )) : (
            <li style={{textAlign:'center',color:'#aaa',padding:'2em'}}>No users yet. Be the first to log activities!</li>
          )}
        </ol>
      </div>
    </div>
  );
}

export default Leaderboard;
