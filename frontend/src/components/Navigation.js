import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navigation({ userType, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav>
      <div>
        <h1>🌟 Brand Creator Platform</h1>
      </div>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        {userType === 'brand' && <Link to="/products">Products</Link>}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navigation;
