import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPanel() {
  const [stats, setStats] = useState({ totalUsers: 0, brands: 0, creators: 0, totalProducts: 0 });
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, productsRes] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/admin/users'),
        axios.get('/api/admin/products')
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
      setProducts(productsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`/api/admin/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
        alert('User deleted successfully');
      } catch (error) {
        alert('Error deleting user');
      }
    }
  };

  if (loading) {
    return <div className="admin-panel"><p>Loading...</p></div>;
  }

  return (
    <div className="admin-panel">
      <h1>🔧 Admin Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.totalUsers}</h3>
          <p>Total Users</p>
        </div>
        <div className="stat-card">
          <h3>{stats.brands}</h3>
          <p>Brands</p>
        </div>
        <div className="stat-card">
          <h3>{stats.creators}</h3>
          <p>Creators</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalProducts}</h3>
          <p>Products</p>
        </div>
      </div>

      <h2>👥 Users Management</h2>
      <div style={{ overflowX: 'auto' }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Type</th>
              <th>Active</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', color: '#999' }}>No users found</td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.userType}</td>
                  <td>{user.isActive ? '✅ Yes' : '❌ No'}</td>
                  <td>
                    <button
                      onClick={() => deleteUser(user._id)}
                      style={{
                        background: '#ff6b6b',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '0.9rem'
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <h2 style={{ marginTop: '2rem' }}>📦 Products ({products.length})</h2>
      <div className="card">
        {products.length === 0 ? (
          <p style={{ color: '#999' }}>No products available</p>
        ) : (
          <div>
            {products.slice(0, 20).map(product => (
              <div key={product._id} style={{ borderBottom: '1px solid #eee', padding: '1rem 0' }}>
                <strong>{product.name}</strong>
                <p style={{ color: '#666', margin: '0.25rem 0' }}>
                  ${product.price} • {product.category} • Brand: {product.brandId?.name || 'Unknown'}
                </p>
              </div>
            ))}
            {products.length > 20 && <p style={{ color: '#999', marginTop: '1rem' }}>...and {products.length - 20} more products</p>}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
