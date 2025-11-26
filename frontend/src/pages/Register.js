import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [success, setSuccess] = useState(false);
  const inputRef = useRef();
  const navigate = useNavigate();

  useEffect(() => { inputRef.current?.focus(); }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (value && !validateEmail(value)) {
      setEmailError('Please enter a valid email address');
    } else {
      setEmailError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEmailError('');
    
    // Client-side validation
    if (!name.trim()) {
      setError('Name is required');
      return;
    }
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    
    try {
      await axios.post('http://localhost:5000/auth/register', { name, email, password });
      setSuccess(true);
      onRegister && onRegister();
      setTimeout(() => navigate('/login'), 1600);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };
  if (success) {
    return <div className="card" style={{maxWidth:380,margin:'3em auto',textAlign:'center',fontWeight:'bold',color:'#168652',fontSize:'1.13em'}}>Registration successful! Redirecting to login...</div>;
  }
  return (
    <div style={{maxWidth:420,margin:'2.5em auto'}}>
      <div className="card">
        <h2 className="card-title">Register</h2>
        <form onSubmit={handleSubmit} autoComplete="on">
          <div className="form-group">
            <label className="form-label">Name:</label>
            <input ref={inputRef} type="text" value={name} className="form-control" onChange={e => setName(e.target.value)} required autoComplete="name" />
          </div>
          <div className="form-group">
            <label className="form-label">Email:</label>
            <input type="email" value={email} className={`form-control ${emailError ? 'error' : ''}`} onChange={handleEmailChange} required autoComplete="username" />
            {emailError && <div style={{ color: '#d23a2b', fontSize: '0.9em', marginTop: '0.3em' }}>{emailError}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Password:</label>
            <input type="password" value={password} className="form-control" onChange={e => setPassword(e.target.value)} required autoComplete="new-password" />
            <div style={{ fontSize: '0.85em', color: '#666', marginTop: '0.3em' }}>Must be at least 6 characters</div>
          </div>
          {error && <div style={{ color: '#d23a2b', marginBottom: 12 }}>{error}</div>}
          <button type="submit" className="button" disabled={!!emailError}>Register</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
