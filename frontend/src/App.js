import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from './components/Navigation';
import LoginPage from './pages/LoginPage';
import BrandDashboard from './pages/BrandDashboard';
import CreatorDashboard from './pages/CreatorDashboard';
import AdminPanel from './pages/AdminPanel';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [userType, setUserType] = useState(localStorage.getItem('userType') || null);

  const handleLogin = (token, type) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userType', type);
    setIsLoggedIn(true);
    setUserType(type);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userType');
    setIsLoggedIn(false);
    setUserType(null);
  };

  return (
    <Router>
      <div className="App">
        {isLoggedIn && <Navigation userType={userType} onLogout={handleLogout} />}
        <Routes>
          <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage onLogin={handleLogin} />} />
          <Route path="/dashboard" element={isLoggedIn ? (userType === 'brand' ? <BrandDashboard /> : <CreatorDashboard />) : <Navigate to="/" />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
