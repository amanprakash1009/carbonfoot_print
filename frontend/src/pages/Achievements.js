import React, { useState, useEffect } from 'react';
import axios from 'axios';

const achievementIcons = {
  'Low Carbon Champion': '🥉',
  'Eco Warrior': '🏆',
  'First 10 Activities': '⭐',
  'Dedicated Logger': '🎖️'
};

function Achievements() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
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
  if (!stats) return <div className="card">No data found.</div>;

  return (
    <div style={{maxWidth:620,margin:'0 auto'}}>
      <div className="card">
        <h2 className="card-title">Your Achievements</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:'1.2em'}}>
          {stats.achievements && stats.achievements.length > 0 ? stats.achievements.map((ach, idx) => (
            <div key={idx} style={{background:'linear-gradient(135deg, #d1f3e3 0%, #b8ecd4 100%)',padding:'1.2em',borderRadius:15,textAlign:'center',border:'2px solid #24a369'}}>
              <div style={{fontSize:'2.5em',marginBottom:'0.3em'}}>{achievementIcons[ach] || '🏅'}</div>
              <div style={{fontWeight:'bold',color:'#168652',fontSize:'1.05em'}}>{ach}</div>
            </div>
          )) : (
            <p style={{color:'#aaa',textAlign:'center',gridColumn:'1/-1'}}>No achievements yet. Log activities to earn badges!</p>
          )}
        </div>
      </div>
      <div className="card">
        <h3 className="card-title">Achievement Progress</h3>
        <div style={{display:'flex',flexDirection:'column',gap:'0.9em'}}>
          <div>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:'0.4em'}}>
              <span style={{fontWeight:600,color:'#168652'}}>🥉 Low Carbon Champion</span>
              <span style={{color:'#888'}}>{stats.totalCarbon < 100 ? `${(stats.totalCarbon || 0).toFixed(1)}/100 kg` : 'Unlocked!'}</span>
            </div>
            <div style={{background:'#e0e0e0',borderRadius:20,height:8,overflow:'hidden'}}>
              <div style={{background:'#24a369',height:'100%',width:`${Math.min((stats.totalCarbon / 100) * 100, 100)}%`,borderRadius:20,transition:'width 0.3s'}}></div>
            </div>
          </div>
          <div>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:'0.4em'}}>
              <span style={{fontWeight:600,color:'#168652'}}>⭐ First 10 Activities</span>
              <span style={{color:'#888'}}>{stats.activities?.length || 0}/10</span>
            </div>
            <div style={{background:'#e0e0e0',borderRadius:20,height:8,overflow:'hidden'}}>
              <div style={{background:'#24a369',height:'100%',width:`${Math.min(((stats.activities?.length || 0) / 10) * 100, 100)}%`,borderRadius:20,transition:'width 0.3s'}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Achievements;
