import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { userService } from '../services/api';
import { ArrowLeft, Mail, Phone, UserCheck } from 'lucide-react';

export const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();

 
  const stateUser = location.state?.user;

  const [user, setUser] = useState<any>(stateUser || null);
  const [loading, setLoading] = useState<boolean>(!stateUser);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  
    if (stateUser) {
      setUser(stateUser);
      setLoading(false);
      return;
    }


    const fetchUserDetail = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);

        let userData = null;

        
        if (userService.getUserById) {
          const res: any = await userService.getUserById(id);
          userData = res?.data?.data || res?.data || res;
        } 
        
      
        if (!userData || !userData.id) {
          const listRes: any = await userService.getUsers(1, 100, '');
          const list = listRes?.data?.data || listRes?.data || listRes?.users || listRes || [];
          userData = list.find((u: any) => String(u.id) === String(id));
        }

        if (userData) {
          setUser(userData);
        } else {
          setError('User profile not found.');
        }
      } catch (err: any) {
        console.error('Error fetching user detail:', err);
        setError('Failed to load user profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetail();
  }, [id, stateUser]);

  const getInitials = (name: string) => {
    if (!name) return 'U';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  if (loading) {
    return (
      <div className="loading-state-container" style={{ padding: '4rem', textAlign: 'center' }}>
        <div className="spinner"></div>
        <span>Fetching user profile...</span>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="user-directory-container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <p className="error-text">{error || 'User details unavailable.'}</p>
        <Link to="/users" className="btn-add-new-user" style={{ display: 'inline-flex', marginTop: '1rem' }}>
          <ArrowLeft size={16} /> Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="user-directory-container">
      {/* Navigation Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Link to="/users" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#64748b', fontWeight: 600, fontSize: '0.875rem' }}>
          <ArrowLeft size={16} /> Back to Directory
        </Link>
        <span style={{ color: '#94a3b8', fontSize: '0.875rem', fontWeight: 600 }}>
          ID: #{user.id || id}
        </span>
      </div>

      {/* Main Profile Card */}
      <div className="table-card" style={{ padding: '0 0 2rem 0', overflow: 'hidden' }}>
        <div style={{ height: '120px', background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #d946ef 100%)' }} />

        <div style={{ padding: '0 2rem', marginTop: '-3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ width: '6rem', height: '6rem', borderRadius: '1rem', border: '4px solid #fff', backgroundColor: '#e2e8f0', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            {user.avatar ? (
              <img src={user.avatar} alt={user.name || user.fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', fontWeight: 800, color: '#475569' }}>
                {getInitials(user.name || user.fullName)}
              </div>
            )}
          </div>

          <span style={{ background: '#f8c6c6', color: '#651616', padding: '0.35rem 0.85rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700 }}>
           Not Active 
          </span>
        </div>

        <div style={{ padding: '1rem 2rem 0 2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
            {user.name || user.fullName || 'User Profile'}
          </h2>
          <p style={{ color: '#64748b', margin: '0.25rem 0 0 0', fontSize: '0.875rem' }}>
            {user.email}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', padding: '1.5rem 2rem 0 2rem' }}>
          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              <UserCheck size={14} /> Full Name
            </div>
            <div style={{ color: '#0f172a', fontWeight: 600, fontSize: '0.9375rem' }}>
              {user.name || user.fullName || 'N/A'}
            </div>
          </div>

          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              <Mail size={14} /> Email Address
            </div>
            <div style={{ color: '#0f172a', fontWeight: 600, fontSize: '0.9375rem' }}>
              {user.email || 'N/A'}
            </div>
          </div>

          <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              <Phone size={14} /> Phone Number
            </div>
            <div style={{ color: '#0f172a', fontWeight: 600, fontSize: '0.9375rem' }}>
              {user.phone || '+1 (555) 019-2834'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;