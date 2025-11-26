import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Suggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  useEffect(() => {
    axios.get(`${apiUrl}/suggestions`)
      .then(res => {
        setSuggestions(res.data.suggestions);
        setLoading(false);
      })
      .catch(err => {
        setError('Could not fetch suggestions');
        setLoading(false);
      });
  }, [apiUrl]);
  if (loading) return <div className="card" style={{textAlign:'center',padding:'2em'}}>Loading eco-friendly suggestions...</div>;
  if (error) return <div className="card" style={{textAlign:'center',color:'#d23a2b'}}>{error}</div>;
  return (
    <div style={{maxWidth:460,margin:'0 auto'}}>
      <div className="card" style={{textAlign:'center'}}>
        <div style={{fontSize:'2.5em', marginBottom:12}}>🌱</div>
        <h2 className="card-title">Eco-friendly Suggestions</h2>
        <ul style={{listStyle:'none',padding:0,marginTop:'1.2em'}}>
          {suggestions.map((s, idx) => (
            <li key={idx} style={{color:'#168652',margin:'0.9em 0',fontWeight:500,fontSize:'1.05em',textAlign:'left'}}>&#8226; {s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Suggestions;
