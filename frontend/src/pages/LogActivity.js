import React, { useState } from 'react';
import axios from 'axios';

const activityTypes = [
  { value: 'transport', label: 'Transport', field: 'distance', placeholder: 'Distance (km)', example: '15', unit: 'km' },
  { value: 'electricity', label: 'Electricity', field: 'kwh', placeholder: 'Usage (kWh)', example: '30', unit: 'kWh' },
  { value: 'food', label: 'Food', field: 'meals', placeholder: 'Number of meals', example: '3', unit: '' },
  { value: 'shopping', label: 'Shopping', field: 'amount', placeholder: 'Amount spent (₹)', example: '500', unit: '₹' },
  { value: 'waste', label: 'Waste', field: 'kg', placeholder: 'Amount of waste (kg)', example: '2', unit: 'kg' },
  { value: 'water', label: 'Water', field: 'litres', placeholder: 'Water used (liters)', example: '100', unit: 'L' },
];

function LogActivity() {
  const [type, setType] = useState(activityTypes[0].value);
  const [data, setData] = useState({});
  const [carbonAmount, setCarbonAmount] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const selectedType = activityTypes.find(at => at.value === type);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleTypeChange = (e) => {
    setType(e.target.value);
    setData({});
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please login first.');
      return;
    }
    try {
      // Simple carbon calculations; replace with real logic as needed
      let carbon = 0;
      if (type === 'transport') carbon = Number(data.distance || 0) * 0.2;
      else if (type === 'electricity') carbon = Number(data.kwh || 0) * 0.5;
      else if (type === 'food') carbon = Number(data.meals || 0) * 2;
      else if (type === 'shopping') carbon = Number(data.amount || 0) * 0.05;
      else if (type === 'waste') carbon = Number(data.kg || 0) * 1.2;
      else if (type === 'water') carbon = Number(data.litres || 0) * 0.003;
      setCarbonAmount(carbon);
      const response = await axios.post(`${apiUrl}/activity`, {
        type,
        data,
        carbonAmount: carbon
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.newAchievements && response.data.newAchievements.length > 0) {
        setMsg(`Activity logged! 🎉 New achievements unlocked: ${response.data.newAchievements.join(', ')}`);
      } else {
        setMsg('Activity logged successfully!');
      }
      setData({});
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to log activity');
    }
  };

  return (
    <div style={{maxWidth:520,margin:'0 auto'}}>
      <div className="card">
        <h2 className="card-title">Log Activity</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Type:</label>
            <select className="form-control" value={type} onChange={handleTypeChange}>
              {activityTypes.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>
          {selectedType && (
            <div className="form-group">
              <label className="form-label">{selectedType.placeholder}:</label>
              <input
                name={selectedType.field}
                type="number"
                className="form-control"
                placeholder={`Example: ${selectedType.example}`}
                value={data[selectedType.field] || ''}
                onChange={handleChange}
                min={0}
              />
              {selectedType.unit && <span style={{marginLeft:8, color:'#158652'}}>{selectedType.unit}</span>}
            </div>
          )}
          <button className="button" type="submit">Log Activity</button>
        </form>
        {carbonAmount && <p style={{color:'#1b7343',marginTop:14}}>Estimated Carbon: <b>{carbonAmount}</b> kg</p>}
        {msg && <div style={{color:'#168652',marginTop:14,fontWeight:'bold'}}>{msg}</div>}
        {error && <div style={{color:'#d23a2b',marginTop:14}}>{error}</div>}
      </div>
    </div>
  );
}

export default LogActivity;
