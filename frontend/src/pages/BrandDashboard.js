import React, { useState, useEffect } from 'react';
import axios from 'axios';

function BrandDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    promotion: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', {
        ...formData,
        brandId: localStorage.getItem('userId'),
        image: 'https://via.placeholder.com/300'
      });
      setFormData({ name: '', description: '', price: '', category: '', promotion: '' });
      fetchProducts();
      alert('Product added successfully!');
    } catch (error) {
      alert('Error adding product: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="dashboard">
      <h1>👋 Welcome Brand Owner!</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>➕ Add New Product</h2>
        <form onSubmit={handleAddProduct}>
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe your product"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows="3"
            />
          </div>
          <div className="form-group">
            <label>Price (USD)</label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={formData.price}
              onChange={handleInputChange}
              step="0.01"
              required
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              placeholder="E.g., Electronics, Fashion, etc."
              value={formData.category}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Promotion Details</label>
            <input
              type="text"
              name="promotion"
              placeholder="E.g., 20% off or Free shipping"
              value={formData.promotion}
              onChange={handleInputChange}
            />
          </div>
          <button type="submit" className="btn-login">Add Product</button>
        </form>
      </div>

      <h2>📦 Your Products ({products.length})</h2>
      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <p style={{ color: '#666' }}>No products added yet. Create your first product above!</p>
      ) : (
        <div className="dashboard-grid">
          {products.map(product => (
            <div key={product._id} className="card">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p><strong>💰 Price:</strong> ${product.price}</p>
              <p><strong>🏷️ Category:</strong> {product.category}</p>
              {product.promotion && <p><strong>🎁 Promotion:</strong> {product.promotion}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BrandDashboard;
