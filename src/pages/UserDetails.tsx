import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, Shield } from 'lucide-react';

export const UserDetails: React.FC = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="loading-state-container">
        <div className="spinner"></div>
        <span>Fetching user profile...</span>
      </div>
    );
  }

  return (
    <div className="user-details-wrapper">
      {/* Top Navigation Row */}
      <div className="details-nav-row">
        <Link to="/users" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to Directory</span>
        </Link>
        <span className="id-badge">ID: #{id || '1'}</span>
      </div>

      {/* Main Profile Card */}
      <div className="details-card">
        {/* Banner */}
        <div className="hero-banner"></div>

        {/* Profile Info Row with Overlapping Avatar */}
        <div className="profile-header-overlay">
          <div className="avatar-and-info">
            <div className="square-avatar-container">
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&fit=crop&crop=face"
                alt="Jhon"
                className="square-avatar-img"
              />
            </div>
            <div className="user-text-info">
              <h2>Jhon</h2>
              <p>jhon@mail.com</p>
            </div>
          </div>

          <span className="badge-active">Active Account</span>
        </div>

        {/* Gray Cards Field Grid */}
        <div className="details-grid-cards">
          <div className="detail-card-box">
            <User size={18} className="field-icon icon-purple" />
            <div>
              <div className="detail-item-label">FULL NAME</div>
              <div className="detail-item-value">Jhon</div>
            </div>
          </div>

          <div className="detail-card-box">
            <Mail size={18} className="field-icon icon-purple" />
            <div>
              <div className="detail-item-label">EMAIL ADDRESS</div>
              <div className="detail-item-value">jhon@mail.com</div>
            </div>
          </div>

          <div className="detail-card-box">
            <Phone size={18} className="field-icon icon-teal" />
            <div>
              <div className="detail-item-label">PHONE NUMBER</div>
              <div className="detail-item-value">+1 (555) 019-2834</div>
            </div>
          </div>

          <div className="detail-card-box">
            <Shield size={18} className="field-icon icon-orange" />
            <div>
              <div className="detail-item-label">ACCOUNT ROLE</div>
              <div className="detail-item-value">Customer</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;