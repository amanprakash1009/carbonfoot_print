import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  Navigate
} from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import LogActivity from './pages/LogActivity';
import Suggestions from './pages/Suggestions';
import Achievements from './pages/Achievements';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';

function NavLink({ to, children, active }) {
  return (
    <Link
      to={to}
      className={active ? 'nav-link active' : 'nav-link'}
    >
      {children}
    </Link>
  );
}

function Navbar({ user, onLogout }) {
  const location = useLocation();
  const navItems = [
    { to: '/', label: 'Dashboard', protected: true },
    { to: '/log', label: 'Log Activity', protected: true },
    { to: '/suggestions', label: 'Suggestions' },
    { to: '/achievements', label: 'Achievements', protected: true },
    { to: '/leaderboard', label: 'Leaderboard' },
    { to: '/profile', label: 'Profile', protected: true },
  ];
  return (
    <nav className="navbar">
      <div className="navbar-logo"><span role="img" aria-label="globe">🌍</span> Carbon Tracker</div>
      <div className="navbar-links">
        {navItems.map(item => {
          if (item.protected && !user) return null;
          return (
            <NavLink key={item.to} to={item.to} active={location.pathname === item.to}>{item.label}</NavLink>
          );
        })}
        {user ? (
          <>
            <button className="logout-btn" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" active={location.pathname === '/login'}>Login</NavLink>
            <NavLink to="/register" active={location.pathname === '/register'}>Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

// Simple auth wrapper for protected routes
function RequireAuth({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  const [user, setUser] = useState(null);

  // On mount, restore user if token exists (optionally, fetch user info from backend/dashboard)
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && !user) {
      setUser({ name: '' }); // set dummy user so links show
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container">
        <Routes>
          <Route path="/" element={
            <RequireAuth user={user}>
              <Dashboard />
            </RequireAuth>
          } />
          <Route path="/log" element={
            <RequireAuth user={user}>
              <LogActivity />
            </RequireAuth>
          } />
          <Route path="/achievements" element={
            <RequireAuth user={user}>
              <Achievements />
            </RequireAuth>
          } />
          <Route path="/profile" element={
            <RequireAuth user={user}>
              <Profile />
            </RequireAuth>
          } />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register onRegister={() => {}} />} />
        </Routes>
      </div>
      <footer style={{textAlign:'center',color:'#287d53',background:'#e6f7ee',padding:'18px 0',fontSize:'1em',marginTop:'40px',borderTop:'1.5px solid #d6f3e2'}}>Proudly built for a Greener Tomorrow 🌱</footer>
    </Router>
  );
}

export default App;
