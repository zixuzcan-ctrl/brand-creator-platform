import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AdminLogin from '../components/AdminLogin';

function LoginPage({ onLogin }) {
  const [loginType, setLoginType] = useState('brand');
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showAdmin, setShowAdmin] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const response = await axios.post(endpoint, {
        ...formData,
        userType: loginType
      });

      localStorage.setItem('userId', response.data.user.id);
      onLogin(response.data.token, loginType);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Error occurred');
    }
  };

  return (
    <div className="login-container">
      {showAdmin && <AdminLogin onClose={() => setShowAdmin(false)} onAdminLogin={onLogin} />}
      
      <div className="login-box">
        <h1>🌟 Brand Creator Platform</h1>
        <h2>{isRegister ? 'Create Account' : 'Login'}</h2>
        
        {error && <p style={{ color: '#ff6b6b', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        
        <div className="login-options">
          <button
            className={loginType === 'brand' ? 'active' : ''}
            onClick={() => setLoginType('brand')}
          >
            🏢 Brand
          </button>
          <button
            className={loginType === 'creator' ? 'active' : ''}
            onClick={() => setLoginType('creator')}
          >
            🎬 Creator
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-login">
            {isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p style={{ marginTop: '1rem', textAlign: 'center', color: '#666' }}>
          {isRegister ? 'Already have account?' : "Don't have account?"}
          <button
            onClick={() => { setIsRegister(!isRegister); setError(''); }}
            style={{ background: 'none', border: 'none', color: '#667eea', cursor: 'pointer', marginLeft: '0.5rem', textDecoration: 'underline', fontSize: '1rem', fontWeight: '600' }}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>

      <div className="admin-login">
        <button className="admin-btn" onClick={() => setShowAdmin(true)}>🔐 Admin</button>
      </div>
    </div>
  );
}

export default LoginPage;
