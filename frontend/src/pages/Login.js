import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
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
    
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    
    try {
      const res = await axios.post('http://localhost:5000/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      onLogin && onLogin(res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <div style={{maxWidth:420,margin:'2.5em auto'}}>
      <div className="card">
        <h2 className="card-title">Login</h2>
        <form onSubmit={handleSubmit} autoComplete="on">
          <div className="form-group">
            <label className="form-label">Email:</label>
            <input ref={inputRef} type="email" value={email} className={`form-control ${emailError ? 'error' : ''}`} onChange={handleEmailChange} required autoComplete="username" />
            {emailError && <div style={{ color: '#d23a2b', fontSize: '0.9em', marginTop: '0.3em' }}>{emailError}</div>}
          </div>
          <div className="form-group">
            <label className="form-label">Password:</label>
            <input type="password" value={password} className="form-control" onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
          </div>
          {error && <div style={{ color: '#d23a2b', marginBottom: 12 }}>{error}</div>}
          <button type="submit" className="button">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
