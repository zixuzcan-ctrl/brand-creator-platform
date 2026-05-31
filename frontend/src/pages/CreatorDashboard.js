import React, { useState, useEffect } from 'react';
import axios from 'axios';

function CreatorDashboard() {
  const [profile, setProfile] = useState({
    name: 'Your Name',
    bio: 'Update your bio',
    followers: 0,
    socialMedia: {
      instagram: '',
      youtube: '',
      tiktok: '',
      facebook: ''
    }
  });

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/brands');
      setBrands(response.data);
    } catch (error) {
      console.error('Error fetching brands:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h1>🎬 Welcome Creator!</h1>
      
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h2>👤 Your Profile</h2>
        <div>
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Bio:</strong> {profile.bio}</p>
          <p><strong>👥 Followers:</strong> {profile.followers.toLocaleString()}</p>
          {profile.socialMedia.instagram && <p><strong>📸 Instagram:</strong> @{profile.socialMedia.instagram}</p>}
          {profile.socialMedia.youtube && <p><strong>▶️ YouTube:</strong> {profile.socialMedia.youtube}</p>}
          {profile.socialMedia.tiktok && <p><strong>🎵 TikTok:</strong> @{profile.socialMedia.tiktok}</p>}
          {profile.socialMedia.facebook && <p><strong>👍 Facebook:</strong> {profile.socialMedia.facebook}</p>}
        </div>
      </div>

      <h2>🏢 Available Brands & Promotions</h2>
      {loading ? (
        <p>Loading brands...</p>
      ) : brands.length === 0 ? (
        <p style={{ color: '#666' }}>No brands available yet.</p>
      ) : (
        <div className="dashboard-grid">
          {brands.map(brand => (
            <div key={brand._id} className="card">
              <h3>{brand.name}</h3>
              <p>{brand.bio || 'Brand profile'}</p>
              <p><strong>Email:</strong> {brand.email}</p>
              {brand.socialMedia && Object.values(brand.socialMedia).some(v => v) && (
                <div>
                  <strong>Social Media:</strong>
                  <div style={{ marginTop: '0.5rem' }}>
                    {brand.socialMedia?.instagram && <p>📸 {brand.socialMedia.instagram}</p>}
                    {brand.socialMedia?.youtube && <p>▶️ {brand.socialMedia.youtube}</p>}
                  </div>
                </div>
              )}
              <button style={{
                background: '#667eea',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '5px',
                cursor: 'pointer',
                marginTop: '1rem',
                width: '100%',
                fontWeight: '600'
              }}>
                💬 Contact Brand
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CreatorDashboard;
